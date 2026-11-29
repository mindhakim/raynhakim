import React from "react";
import { Audio } from "@remotion/media";
import { loadFont } from "@remotion/fonts";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { hitungEpisode, type JadwalAdegan, type Potongan } from "./jadwal";
import type { Episode, Gerak, Suasana } from "./tipe";
import { LapisanGaya } from "../gaya/Gaya";

// ---------------------------------------------------------------------------
// Template "CeritaShort" — kemasan hasil bedah video referensi:
// caption 1-3 kata kuning bergaris hitam di ~79% tinggi layar, kamera selalu
// bergerak pelan, potongan adegan tiap kalimat, warna dingin vs hangat,
// grain + vignette, musik latar terus jalan di bawah narasi.
// ---------------------------------------------------------------------------

loadFont({
  family: "Jost",
  url: staticFile("fonts/Jost-ExtraBold.woff2"),
  weight: "800",
});

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const GAYA_CAPTION = {
  font: '"Jost", "Futura", "Century Gothic", sans-serif',
  ukuran: 78,
  warna: "#F2C51F",
  garis: "#0E0B08",
  tengahY: 0.79, // posisi tengah caption, persen tinggi layar
};

// ---------------------------------------------------------------------------
// Caption
// ---------------------------------------------------------------------------

const PotonganCaption: React.FC<{ readonly teks: string }> = ({ teks }) => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();
  const masuk = interpolate(frame, [0, 4], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Interactive.Div
        name="Caption"
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: height * GAYA_CAPTION.tengahY - GAYA_CAPTION.ukuran * 0.65,
          textAlign: "center",
          fontFamily: GAYA_CAPTION.font,
          fontWeight: 800,
          fontSize: GAYA_CAPTION.ukuran,
          lineHeight: 1.1,
          letterSpacing: -0.5,
          color: GAYA_CAPTION.warna,
          WebkitTextStroke: `14px ${GAYA_CAPTION.garis}`,
          paintOrder: "stroke fill",
          textShadow: "0 7px 0 rgba(0,0,0,0.9), 0 12px 24px rgba(0,0,0,0.45)",
          opacity: masuk,
          translate: `0 ${(1 - masuk) * 10}px`,
        }}
      >
        {teks}
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const Caption: React.FC<{ readonly potongan: readonly Potongan[] }> = ({ potongan }) => (
  <>
    {potongan.map((p, i) => (
      <Sequence key={i} name={`Caption: ${p.teks}`} from={p.dari} durationInFrames={Math.max(1, p.sampai - p.dari)}>
        <PotonganCaption teks={p.teks} />
      </Sequence>
    ))}
  </>
);

// ---------------------------------------------------------------------------
// Kamera
// ---------------------------------------------------------------------------

const Kamera: React.FC<{
  readonly gerak: Gerak;
  readonly durasi: number;
  readonly children: React.ReactNode;
}> = ({ gerak, durasi, children }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, durasi], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.33, 0, 0.67, 1),
  });
  const lerp = (a: number, b: number) => a + (b - a) * p;
  const t = {
    dorong: { s: lerp(1.0, 1.13), x: 0, y: 0 },
    tarik: { s: lerp(1.15, 1.0), x: 0, y: 0 },
    "geser-kiri": { s: 1.12, x: lerp(45, -45), y: 0 },
    "geser-kanan": { s: 1.12, x: lerp(-45, 45), y: 0 },
    naik: { s: 1.12, x: 0, y: lerp(60, -60) },
    diam: { s: lerp(1.03, 1.05), x: 0, y: 0 },
  }[gerak];
  return (
    <AbsoluteFill style={{ scale: String(t.s), translate: `${t.x}px ${t.y}px` }}>
      {children}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Efek: warna suasana, vignette, grain
// ---------------------------------------------------------------------------

const TINT: Record<Suasana, React.CSSProperties> = {
  dingin: { background: "#6FA6C4", mixBlendMode: "multiply", opacity: 0.38 },
  gelap: { background: "#24465E", mixBlendMode: "multiply", opacity: 0.55 },
  hangat: { background: "#FFB067", mixBlendMode: "soft-light", opacity: 0.55 },
  netral: { opacity: 0 },
};

const Efek: React.FC<{ readonly suasana: Suasana }> = ({ suasana }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={TINT[suasana]} />
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.55) 100%)",
        }}
      />
      <svg width="100%" height="100%" style={{ position: "absolute", opacity: 0.09, mixBlendMode: "overlay" }}>
        <filter id={`grain-${frame % 6}`}>
          <feTurbulence type="fractalNoise" baseFrequency={0.85} numOctaves={2} seed={frame % 6} />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-${frame % 6})`} />
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Adegan + Episode
// ---------------------------------------------------------------------------

const SatuAdegan: React.FC<{ readonly j: JadwalAdegan }> = ({ j }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { adegan: a } = j;
  const Visual = a.visual;
  const pudar = a.transisi === "pudar" ? interpolate(frame, [0, 6], [1, 0], clamp) : 0;
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "black" }}>
      <Kamera gerak={a.gerak ?? "dorong"} durasi={j.durasi}>
        <Visual kataFrame={j.kataFrame} durasi={j.durasi} />
      </Kamera>
      {a.gaya ? <LapisanGaya suasana={a.gaya} /> : <Efek suasana={a.suasana ?? "netral"} />}
      {a.vo ? (
        <Sequence name="VO" from={Math.round(0.15 * fps)}>
          <Audio src={staticFile(a.vo)} />
        </Sequence>
      ) : null}
      {(a.sfx ?? []).map((s, i) => {
        const dari = s.kata !== undefined ? j.kataFrame[s.kata] - 2 : Math.round((s.detik ?? 0) * fps);
        return (
          <Sequence key={i} name={`SFX ${s.src}`} from={Math.max(0, dari)}>
            <Audio src={staticFile(s.src)} volume={s.volume ?? 0.8} />
          </Sequence>
        );
      })}
      <Caption potongan={j.potongan} />
      {pudar > 0 ? <AbsoluteFill style={{ backgroundColor: "black", opacity: pudar }} /> : null}
    </AbsoluteFill>
  );
};

export const durasiEpisode = (ep: Episode, fps: number) => hitungEpisode(ep, fps).total;

export const CeritaShort: React.FC<{ readonly episode: Episode }> = ({ episode }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const jadwal = hitungEpisode(episode, fps);
  const adaVO = episode.adegan.some((a) => a.vo);
  const volMusik = episode.musik?.volume ?? (adaVO ? 0.22 : 0.85);
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {jadwal.adegan.map((j) => (
        <Sequence key={j.adegan.id} name={`Adegan: ${j.adegan.id}`} from={j.dari} durationInFrames={j.durasi}>
          <SatuAdegan j={j} />
        </Sequence>
      ))}
      {episode.musik ? (
        <Audio
          src={staticFile(episode.musik.src)}
          volume={(f) =>
            volMusik * interpolate(f, [0, 10, durationInFrames - fps, durationInFrames], [0, 1, 1, 0], clamp)
          }
        />
      ) : null}
    </AbsoluteFill>
  );
};
