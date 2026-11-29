import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";

// ---------------------------------------------------------------------------
// Kamera 2.5D — dikalibrasi dari pengukuran video referensi:
// - hampir tiap shot dolly maju/mundur (+20..60%), shot dramatis sampai 2-3x
// - shot mulai dengan momentum lalu melambat (ease-out)
// - parallax: lapisan depan bergerak lebih jauh dari latar
// - roll/miring kecil yang organik, motion blur saat gerak cepat
// Visual bisa membungkus bagian gambarnya dengan <Lapis dalam={...}> supaya
// dapat parallax; tanpa Lapis, seluruh gambar ikut kamera (dalam = 1).
// ---------------------------------------------------------------------------

export type TitikKamera = { readonly zoom: number; readonly x: number; readonly y: number; readonly putar?: number };

export type GerakKamera = {
  readonly dari: TitikKamera;
  readonly ke: TitikKamera;
  /** keluar = mulai cepat lalu pelan (default referensi), masuk = makin cepat, halus = pelan-cepat-pelan */
  readonly kurva?: "keluar" | "masuk" | "halus";
};

export type Gerak =
  | "dorong"
  | "dorong-kuat"
  | "tarik"
  | "geser-kiri"
  | "geser-kanan"
  | "naik"
  | "turun"
  | "terbang"
  | "diam";

// Batas aman: geser maksimum = (zoom - 1) x setengah lebar/tinggi frame, supaya
// gambar tanpa Lapis tidak pernah memperlihatkan tepi hitam.
export const PRESET: Record<Gerak, GerakKamera> = {
  dorong: { dari: { zoom: 1.04, x: 0, y: 0 }, ke: { zoom: 1.32, x: 0, y: -20 }, kurva: "keluar" },
  "dorong-kuat": { dari: { zoom: 1.04, x: 0, y: 20 }, ke: { zoom: 2.1, x: 0, y: -40 }, kurva: "halus" },
  tarik: { dari: { zoom: 1.45, x: 0, y: -30 }, ke: { zoom: 1.05, x: 0, y: 0 }, kurva: "keluar" },
  "geser-kiri": { dari: { zoom: 1.3, x: 130, y: 0, putar: 1 }, ke: { zoom: 1.36, x: -130, y: 0, putar: -1 }, kurva: "keluar" },
  "geser-kanan": { dari: { zoom: 1.3, x: -130, y: 0, putar: -1 }, ke: { zoom: 1.36, x: 130, y: 0, putar: 1 }, kurva: "keluar" },
  naik: { dari: { zoom: 1.3, x: 0, y: 220 }, ke: { zoom: 1.38, x: 0, y: -220 }, kurva: "halus" },
  turun: { dari: { zoom: 1.3, x: 0, y: -220 }, ke: { zoom: 1.38, x: 0, y: 220 }, kurva: "halus" },
  terbang: { dari: { zoom: 1.05, x: 0, y: 0 }, ke: { zoom: 2.8, x: 0, y: 0 }, kurva: "masuk" },
  diam: { dari: { zoom: 1.05, x: 0, y: 0 }, ke: { zoom: 1.12, x: 0, y: 0 }, kurva: "keluar" },
};

const KURVA = {
  keluar: Easing.out(Easing.cubic),
  masuk: Easing.in(Easing.cubic),
  halus: Easing.bezier(0.45, 0, 0.35, 1),
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Posisi kamera di frame tertentu. Titik zoom/x/y relatif ke titik fokus. */
export const posisiKamera = (g: GerakKamera, frame: number, durasi: number) => {
  const p = interpolate(frame, [0, Math.max(1, durasi - 1)], [0, 1], { ...clamp, easing: KURVA[g.kurva ?? "keluar"] });
  const l = (a: number, b: number) => a + (b - a) * p;
  // Gerak organik kecil (kamera "dipegang"), seperti AI video
  const drift = {
    x: Math.sin(frame * 0.031) * 6 + Math.sin(frame * 0.077) * 3,
    y: Math.cos(frame * 0.027) * 5,
    r: Math.sin(frame * 0.021) * 0.5,
  };
  return {
    zoom: Math.exp(l(Math.log(g.dari.zoom), Math.log(g.ke.zoom))),
    x: l(g.dari.x, g.ke.x) + drift.x,
    y: l(g.dari.y, g.ke.y) + drift.y,
    putar: l(g.dari.putar ?? 0, g.ke.putar ?? 0) + drift.r,
  };
};

type Konteks = { readonly zoom: number; readonly x: number; readonly y: number; readonly fokus: readonly [number, number] };
const KameraKonteks = createContext<Konteks>({ zoom: 1, x: 0, y: 0, fokus: [540, 960] });

/**
 * Lapisan dengan kedalaman. dalam: 0 = langit jauh (hampir diam), 1 = bidang
 * subjek, >1 = latar depan (bergerak lebih jauh). kabur = depth of field.
 */
export const Lapis: React.FC<{ readonly dalam: number; readonly kabur?: number; readonly children: React.ReactNode }> = ({
  dalam,
  kabur = 0,
  children,
}) => {
  const k = useContext(KameraKonteks);
  // Kamera luar sudah menerapkan zoom k.zoom & geser k.x; lapisan ini mengoreksi relatif.
  const zLapis = 1 + (k.zoom - 1) * dalam;
  const s = zLapis / k.zoom;
  const dx = (k.x * (dalam - 1)) / k.zoom;
  const dy = (k.y * (dalam - 1)) / k.zoom;
  return (
    <AbsoluteFill
      style={{
        transformOrigin: `${k.fokus[0]}px ${k.fokus[1]}px`,
        scale: String(s),
        translate: `${dx}px ${dy}px`,
        filter: kabur > 0 ? `blur(${kabur}px)` : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const Kamera: React.FC<{
  readonly gerak: Gerak | GerakKamera;
  readonly durasi: number;
  /** Titik fokus zoom (px di frame 1080x1920), default tengah agak atas */
  readonly fokus?: readonly [number, number];
  readonly children: React.ReactNode;
}> = ({ gerak, durasi, fokus = [540, 860], children }) => {
  const frame = useCurrentFrame();
  const g = typeof gerak === "string" ? PRESET[gerak] : gerak;
  const c = posisiKamera(g, frame, durasi);
  const n = posisiKamera(g, frame + 1, durasi);
  // Motion blur sederhana: kecepatan dalam px/frame
  const v = Math.abs(Math.log(n.zoom / c.zoom)) * 900 + Math.hypot(n.x - c.x, n.y - c.y);
  const blur = Math.min(7, Math.max(0, (v - 7) * 0.35));
  return (
    <AbsoluteFill
      style={{
        transformOrigin: `${fokus[0]}px ${fokus[1]}px`,
        transform: `translate(${-c.x}px, ${-c.y}px) rotate(${c.putar}deg) scale(${c.zoom})`,
        filter: blur > 0.3 ? `blur(${blur}px)` : undefined,
      }}
    >
      <KameraKonteks.Provider value={{ zoom: c.zoom, x: -c.x, y: -c.y, fokus }}>{children}</KameraKonteks.Provider>
    </AbsoluteFill>
  );
};

/**
 * Latar belakang yang lebih besar dari frame (untuk lapisan jauh yang mengecil
 * saat parallax). Posisi warna dalam px frame 1080x1920.
 */
export const Latar: React.FC<{ readonly warna: readonly (readonly [string, number])[] }> = ({ warna }) => {
  const LUBER = 900;
  const stops = warna.map(([c, px]) => `${c} ${px + LUBER}px`).join(", ");
  return <div style={{ position: "absolute", inset: -LUBER, background: `linear-gradient(${stops})` }} />;
};
