import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { PALET, SUASANA, type NamaSuasana } from "./palet";

// ---------------------------------------------------------------------------
// Kit "gaya buku cerita" (hasil bedah video referensi).
// Aturan: garis tinta tipis & rata, isi warna datar, tekstur dari goresan tinta
// pendek (bukan gradasi), massa hitam dengan goresan putih, lalu cahaya
// sinematik di atasnya (sinar, suar, cahaya tepi, kabut).
// ---------------------------------------------------------------------------

/** Pseudo-random deterministik */
export const acak = (n: number) => {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

/** Props garis tinta standar untuk elemen svg. */
export const tinta = (lebar = 4.5) =>
  ({
    stroke: PALET.tinta,
    strokeWidth: lebar,
    strokeLinejoin: "round",
    strokeLinecap: "round",
  }) as const;

type Area = {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  readonly jumlah: number;
  readonly seed?: number;
  readonly warna?: string;
  readonly panjang?: number;
  readonly sudut?: number;
  readonly lebar?: number;
  readonly opacity?: number;
  /** id clipPath supaya goresan tidak keluar dari bentuk */
  readonly klip?: string;
};

/** Goresan tinta pendek acak: tekstur kain, jerami, kayu, kulit. */
export const Arsiran: React.FC<Area> = ({
  x, y, w, h, jumlah, seed = 1, warna = PALET.tinta, panjang = 18, sudut = 80, lebar = 3, opacity = 0.75, klip,
}) => (
  <g clipPath={klip ? `url(#${klip})` : undefined} opacity={opacity}>
    {new Array(jumlah).fill(0).map((_, i) => {
      const px = x + acak(i + seed * 101) * w;
      const py = y + acak(i + seed * 211) * h;
      const a = ((sudut + (acak(i + seed * 7) - 0.5) * 30) * Math.PI) / 180;
      const l = panjang * (0.5 + acak(i + seed * 13));
      return (
        <line
          key={i}
          x1={px}
          y1={py}
          x2={px + Math.cos(a) * l}
          y2={py + Math.sin(a) * l}
          stroke={warna}
          strokeWidth={lebar}
          strokeLinecap="round"
        />
      );
    })}
  </g>
);

/** Goresan putih melengkung di atas massa hitam (rambut, jenggot, topi). */
export const Goresan: React.FC<Area> = ({
  x, y, w, h, jumlah, seed = 3, warna = PALET.goresanPutih, panjang = 30, lebar = 2.2, opacity = 0.7, klip,
}) => (
  <g clipPath={klip ? `url(#${klip})` : undefined} opacity={opacity}>
    {new Array(jumlah).fill(0).map((_, i) => {
      const px = x + acak(i + seed * 31) * w;
      const py = y + acak(i + seed * 57) * h;
      const l = panjang * (0.4 + acak(i + seed * 3));
      const lengkung = (acak(i + seed * 9) - 0.5) * l * 0.8;
      return (
        <path
          key={i}
          d={`M${px} ${py} q ${lengkung} ${l / 2} ${(acak(i) - 0.5) * 8} ${l}`}
          stroke={warna}
          strokeWidth={lebar}
          fill="none"
          strokeLinecap="round"
        />
      );
    })}
  </g>
);

/** Bintik-bintik: bintik pipi, debu, pori kain. */
export const Bintik: React.FC<Area> = ({ x, y, w, h, jumlah, seed = 5, warna = PALET.kulitBayang, opacity = 0.6, klip }) => (
  <g clipPath={klip ? `url(#${klip})` : undefined} opacity={opacity}>
    {new Array(jumlah).fill(0).map((_, i) => (
      <circle key={i} cx={x + acak(i + seed * 17) * w} cy={y + acak(i + seed * 29) * h} r={1.5 + acak(i + seed) * 2.5} fill={warna} />
    ))}
  </g>
);

// ---------------------------------------------------------------------------
// Cahaya sinematik
// ---------------------------------------------------------------------------

/** Sinar cahaya (god rays) dari satu titik, bergerak pelan. */
export const SinarCahaya: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly warna?: string;
  readonly kuat?: number;
  readonly jumlah?: number;
  readonly arah?: number; // derajat, 90 = ke bawah
  readonly sebar?: number;
}> = ({ x, y, warna = "#FFF4DC", kuat = 0.35, jumlah = 7, arah = 100, sebar = 70 }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ mixBlendMode: "screen", pointerEvents: "none" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id={`sinar-${x}-${y}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={warna} stopOpacity={1} />
            <stop offset="1" stopColor={warna} stopOpacity={0} />
          </linearGradient>
          <filter id="sinar-blur">
            <feGaussianBlur stdDeviation={14} />
          </filter>
        </defs>
        <g filter="url(#sinar-blur)">
          {new Array(jumlah).fill(0).map((_, i) => {
            const sudut = arah - sebar / 2 + (sebar * (i + 0.5)) / jumlah + Math.sin(frame * 0.02 + i) * 2;
            const lebar = 3 + acak(i) * 5;
            const op = kuat * (0.4 + 0.6 * Math.abs(Math.sin(frame * 0.03 + i * 1.7)));
            return (
              <path
                key={i}
                d={`M0 0 L2400 ${-lebar * 20} L2400 ${lebar * 20} Z`}
                fill={`url(#sinar-${x}-${y})`}
                opacity={op}
                transform={`translate(${x} ${y}) rotate(${sudut})`}
              />
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Suar matahari: bulatan terang + bloom + "hantu lensa". */
export const SuarMatahari: React.FC<{ readonly x: number; readonly y: number; readonly besar?: number }> = ({ x, y, besar = 1 }) => {
  const frame = useCurrentFrame();
  const denyut = 1 + Math.sin(frame * 0.05) * 0.03;
  const r = 90 * besar * denyut;
  const hantu = [0.35, 0.6, 1.25].map((t) => ({ t, x: x + (540 - x) * t * 2, y: y + (960 - y) * t * 2 }));
  return (
    <AbsoluteFill style={{ mixBlendMode: "screen", pointerEvents: "none" }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${x}px ${y}px, rgba(255,252,235,1) 0px, rgba(255,240,200,0.95) ${r}px, rgba(255,210,150,0.45) ${r * 2.6}px, rgba(255,180,120,0.1) ${r * 4.5}px, rgba(0,0,0,0) ${r * 7}px)`,
        }}
      />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        {hantu.map((h, i) => (
          <circle key={i} cx={h.x} cy={h.y} r={[26, 60, 18][i] * besar} fill="#FFE9C2" opacity={[0.18, 0.08, 0.22][i]} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

/** Cahaya tepi: bungkus karakter supaya pinggirnya bercahaya (backlight). */
export const CahayaTepi: React.FC<{ readonly warna?: string; readonly kuat?: number; readonly children: React.ReactNode }> = ({
  warna = "#FFE4B0",
  kuat = 1,
  children,
}) => (
  <AbsoluteFill style={{ filter: `drop-shadow(0 0 ${3 * kuat}px ${warna}) drop-shadow(0 0 ${12 * kuat}px ${warna}88)` }}>
    {children}
  </AbsoluteFill>
);

/** Kabut atmosfer dari cakrawala: bikin latar terasa jauh & sinematik. */
export const Kabut: React.FC<{ readonly cakrawala: number; readonly warna?: string; readonly kuat?: number }> = ({
  cakrawala,
  warna = "#FFE7D1",
  kuat = 0.45,
}) => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      opacity: kuat,
      background: `linear-gradient(rgba(0,0,0,0) ${cakrawala - 420}px, ${warna} ${cakrawala}px, rgba(0,0,0,0) ${cakrawala + 380}px)`,
    }}
  />
);

/**
 * Grading "film" per suasana, dikalibrasi dari pengukuran referensi:
 * - siang: terang (tengah ±75), hitam agak terangkat, saturasi rendah, nyaris tanpa vignette
 * - bawah air / gelap: tengah ±20, hitam pekat, saturasi tinggi, vignette
 * Semua: bloom di area terang, sorotan tertahan (tidak putih penuh) & hangat,
 * bayangan bernada navy. Pasang <FilterFilm /> sekali, lalu
 * style={{ filter: filterFilm("senja") }} di wadah gambar (bukan di caption).
 */
type Grade = { readonly r: string; readonly g: string; readonly b: string; readonly sat: number; readonly bloom: number };

// Kurva: nilai output untuk input 0, .25, .5, .75, 1
export const GRADE: Record<NamaSuasana, Grade> = {
  siang: { r: "0.06 0.31 0.6 0.79 0.88", g: "0.06 0.3 0.58 0.77 0.86", b: "0.08 0.32 0.58 0.76 0.85", sat: 1.3, bloom: 0.3 },
  senja: { r: "0.01 0.13 0.34 0.66 0.92", g: "0.01 0.11 0.3 0.6 0.87", b: "0.03 0.13 0.3 0.56 0.83", sat: 1.45, bloom: 0.45 },
  malam: { r: "0 0.08 0.26 0.5 0.75", g: "0.005 0.09 0.27 0.5 0.74", b: "0.02 0.13 0.32 0.54 0.76", sat: 1.15, bloom: 0.5 },
  bawahTanah: { r: "0 0.08 0.26 0.5 0.76", g: "0.005 0.08 0.25 0.48 0.72", b: "0.02 0.12 0.3 0.5 0.72", sat: 1.15, bloom: 0.55 },
  bawahAir: { r: "0 0.07 0.26 0.56 0.86", g: "0 0.08 0.27 0.57 0.86", b: "0.01 0.09 0.28 0.57 0.85", sat: 0.85, bloom: 0.5 },
};

export const filterFilm = (s: NamaSuasana) => `url(#grade-${s})`;

export const FilterFilm: React.FC = () => (
  <svg width={0} height={0} style={{ position: "absolute" }}>
    {(Object.keys(GRADE) as NamaSuasana[]).map((nama) => {
      const g = GRADE[nama];
      return (
        <filter key={nama} id={`grade-${nama}`} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          {/* Bloom: ambil area terang, kaburkan, tumpuk dengan mode screen */}
          <feComponentTransfer in="SourceGraphic" result="terang">
            <feFuncR type="table" tableValues="0 0 0 0 0 0.05 0.35 0.75 1" />
            <feFuncG type="table" tableValues="0 0 0 0 0 0.05 0.3 0.65 0.95" />
            <feFuncB type="table" tableValues="0 0 0 0 0 0.04 0.25 0.55 0.85" />
          </feComponentTransfer>
          <feGaussianBlur in="terang" stdDeviation={24} result="pendar" />
          <feComponentTransfer in="pendar" result="pendar2">
            <feFuncR type="linear" slope={g.bloom} />
            <feFuncG type="linear" slope={g.bloom} />
            <feFuncB type="linear" slope={g.bloom} />
          </feComponentTransfer>
          <feBlend in="SourceGraphic" in2="pendar2" mode="screen" result="berpendar" />
          <feColorMatrix in="berpendar" type="saturate" values={String(g.sat)} result="sat" />
          <feComponentTransfer in="sat">
            <feFuncR type="table" tableValues={g.r} />
            <feFuncG type="table" tableValues={g.g} />
            <feFuncB type="table" tableValues={g.b} />
          </feComponentTransfer>
        </filter>
      );
    })}
  </svg>
);

const VIGNETTE: Record<NamaSuasana, number> = { siang: 0.04, senja: 0.18, malam: 0.3, bawahTanah: 0.32, bawahAir: 0.28 };

/**
 * Lapisan akhir gaya: celup warna suasana + bloom lembut + tekstur kertas +
 * grain + vignette. Taruh paling atas di adegan (di bawah caption).
 */
export const LapisanGaya: React.FC<{ readonly suasana: NamaSuasana }> = ({ suasana }) => {
  const frame = useCurrentFrame();
  const s = SUASANA[suasana];
  const seed = frame % 6;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: s.celup, mixBlendMode: s.celupMode, opacity: s.celupKuat }} />
      <svg width="100%" height="100%" style={{ position: "absolute", mixBlendMode: "multiply", opacity: 0.06 }}>
        <filter id="kertas">
          <feTurbulence type="fractalNoise" baseFrequency={0.12} numOctaves={3} seed={7} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#kertas)" />
      </svg>
      <svg width="100%" height="100%" style={{ position: "absolute", mixBlendMode: "overlay", opacity: 0.1 }}>
        <filter id={`butir-${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency={0.9} numOctaves={2} seed={seed} />
        </filter>
        <rect width="100%" height="100%" filter={`url(#butir-${seed})`} />
      </svg>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 50%, rgba(10,14,24,${VIGNETTE[suasana]}) 100%)` }} />
    </AbsoluteFill>
  );
};
