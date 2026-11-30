import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { rand } from "../../MonsterShort";
import type { Episode, VisualProps } from "../tipe";

// ---------------------------------------------------------------------------
// Episode "What If: Bisakah MU Menang Lawan Prabowo?"
// Naskah: naskah/what-if-mu-vs-prabowo.md
// Satire bola ringan: yang diledek performa MU, Pak Prabowo digambar sebagai
// karakter kartun yang ramah (peci, kemeja biru muda, joget gemoy, kucing Bobby).
// Logo klub asli sengaja tidak dipakai.
// ---------------------------------------------------------------------------

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const GARIS = "#1E1A18";
const FONT = '"Jost", "Futura", sans-serif';
const MERAH = "#DA291C";
const BIRU_KEMEJA = "#9CCBEA";

const pop = (f: number, mulai: number, lama = 10) =>
  interpolate(f, [mulai, mulai + lama], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2.2)) });

const Layar: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      {children}
    </svg>
  </AbsoluteFill>
);

// ---------------------------------------------------------------------------
// Lengan dua ruas (bahu -> siku -> tangan). a = sudut lengan atas (0 = lurus ke
// bawah, 90 = ke samping, 180 = ke atas), b = tekukan siku.
// sisi -1 = lengan di kiri layar, 1 = di kanan layar.
// ---------------------------------------------------------------------------

type Sudut = readonly [number, number];

const Lengan: React.FC<{
  readonly sx: number;
  readonly sy: number;
  readonly sisi: -1 | 1;
  readonly sudut: Sudut;
  readonly L1: number;
  readonly L2: number;
  readonly tebal: number;
  readonly warna: string;
  readonly kulit: string;
  readonly lengan?: string; // warna lengan baju pendek (opsional)
  readonly sarung?: string; // warna sarung tangan
}> = ({ sx, sy, sisi, sudut, L1, L2, tebal, warna, kulit, lengan, sarung }) => {
  const r1 = (sudut[0] * Math.PI) / 180;
  const ex = sx + sisi * Math.sin(r1) * L1;
  const ey = sy + Math.cos(r1) * L1;
  const r2 = ((sudut[0] + sudut[1]) * Math.PI) / 180;
  const hx = ex + sisi * Math.sin(r2) * L2;
  const hy = ey + Math.cos(r2) * L2;
  const d = `M${sx} ${sy} L${ex} ${ey} L${hx} ${hy}`;
  const mx = sx + (ex - sx) * 0.55;
  const my = sy + (ey - sy) * 0.55;
  return (
    <g>
      <path d={d} stroke={GARIS} strokeWidth={tebal + 12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke={warna} strokeWidth={tebal} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {lengan ? (
        <>
          <path d={`M${sx} ${sy} L${mx} ${my}`} stroke={GARIS} strokeWidth={tebal + 20} strokeLinecap="round" />
          <path d={`M${sx} ${sy} L${mx} ${my}`} stroke={lengan} strokeWidth={tebal + 8} strokeLinecap="round" />
        </>
      ) : null}
      <circle cx={hx} cy={hy} r={tebal * (sarung ? 0.85 : 0.62)} fill={sarung ?? kulit} stroke={GARIS} strokeWidth={5} />
    </g>
  );
};

// ---------------------------------------------------------------------------
// Pemain MU (kotak lokal 300 x 560, telapak kaki di tengah bawah)
// ---------------------------------------------------------------------------

type PemainP = {
  readonly x: number;
  readonly kakiY: number;
  readonly skala: number;
  readonly kiri?: Sudut;
  readonly kanan?: Sudut;
  readonly kaki?: number;
  readonly mulut?: number;
  readonly nomor?: number;
  readonly bingung?: boolean;
  /** frame sejak mulai joget; undefined = tidak joget */
  readonly joget?: number;
  readonly kulit?: string;
  readonly rambut?: string;
  readonly lompat?: number;
  readonly sombong?: boolean;
  readonly seed?: number;
};

const KULIT = ["#F1C27D", "#C68642", "#8D5524", "#FFDBAC", "#E0AC69", "#A0662F"];
const RAMBUT = ["#2B1B10", "#111111", "#4E342E", "#C89B3C", "#1B1B1B"];

const Pemain: React.FC<PemainP> = (p) => {
  const frame = useCurrentFrame();
  const seed = p.seed ?? p.nomor ?? 0;
  const kulit = p.kulit ?? KULIT[seed % KULIT.length];
  const rambut = p.rambut ?? RAMBUT[seed % RAMBUT.length];
  const kedip = (frame + seed * 17) % 90 < 4 ? 0.1 : 1;
  let kiri: Sudut = p.kiri ?? [12, 0];
  let kanan: Sudut = p.kanan ?? [12, 0];
  let kaki = p.kaki ?? 0;
  let goyang = 0;
  let naik = p.lompat ?? 0;
  if (p.joget !== undefined) {
    const s = Math.sin(p.joget * 0.42);
    kiri = [40 + 28 * s, -110];
    kanan = [40 - 28 * s, -110];
    kaki = s * 7;
    goyang = s * 8;
    naik += Math.abs(s) * 14;
  }
  const mulut = p.joget !== undefined ? 0.5 : p.mulut ?? 0;
  return (
    <g transform={`translate(${p.x} ${p.kakiY}) scale(${p.skala})`}>
      <ellipse cx={0} cy={-8} rx={85} ry={13} fill="rgba(0,0,0,0.25)" />
      <g transform={`translate(-150 ${-560 - naik}) rotate(${goyang} 150 560)`}>
        {/* Kaki */}
        {[
          [128, kaki],
          [172, -kaki],
        ].map(([hx, r], i) => (
          <g key={i} transform={`rotate(${r} ${hx} 370)`}>
            <rect x={hx - 17} y={370} width={34} height={150} rx={15} fill={kulit} stroke={GARIS} strokeWidth={6} />
            <rect x={hx - 18} y={445} width={36} height={80} rx={10} fill="#151515" stroke={GARIS} strokeWidth={6} />
            <ellipse cx={hx + (i ? 6 : -6)} cy={532} rx={30} ry={15} fill="#F5F5F5" stroke={GARIS} strokeWidth={6} />
          </g>
        ))}
        {/* Celana */}
        <path d="M90 318 H210 L216 392 H158 L150 372 L142 392 H84 Z" fill="#FAFAFA" stroke={GARIS} strokeWidth={6} strokeLinejoin="round" />
        {/* Badan (jersey) */}
        <rect x={90} y={172} width={120} height={160} rx={34} fill={MERAH} stroke={GARIS} strokeWidth={6} />
        <path d="M124 176 L150 206 L176 176" stroke="white" strokeWidth={7} fill="none" strokeLinejoin="round" />
        {p.nomor !== undefined ? (
          <text x={150} y={290} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={58} fill="white">
            {p.nomor}
          </text>
        ) : null}
        {/* Leher + kepala */}
        <rect x={136} y={148} width={28} height={34} fill={kulit} stroke={GARIS} strokeWidth={5} />
        <circle cx={90} cy={118} r={14} fill={kulit} stroke={GARIS} strokeWidth={5} />
        <circle cx={210} cy={118} r={14} fill={kulit} stroke={GARIS} strokeWidth={5} />
        <circle cx={150} cy={112} r={60} fill={kulit} stroke={GARIS} strokeWidth={6} />
        <path d="M92 104 Q 92 46 150 46 Q 208 46 208 104 Q 190 72 150 74 Q 110 72 92 104 Z" fill={rambut} stroke={GARIS} strokeWidth={5} />
        {/* Mata + alis */}
        <ellipse cx={128} cy={116} rx={7} ry={9 * kedip} fill={GARIS} />
        <ellipse cx={172} cy={116} rx={7} ry={9 * kedip} fill={GARIS} />
        {p.bingung ? (
          <>
            <path d="M114 92 L140 84" stroke={GARIS} strokeWidth={6} strokeLinecap="round" />
            <path d="M160 96 L186 96" stroke={GARIS} strokeWidth={6} strokeLinecap="round" />
          </>
        ) : p.sombong ? (
          <>
            <path d="M114 96 L140 102" stroke={GARIS} strokeWidth={6} strokeLinecap="round" />
            <path d="M160 102 L186 96" stroke={GARIS} strokeWidth={6} strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d="M116 96 Q 128 90 140 96" stroke={GARIS} strokeWidth={5} fill="none" strokeLinecap="round" />
            <path d="M160 96 Q 172 90 184 96" stroke={GARIS} strokeWidth={5} fill="none" strokeLinecap="round" />
          </>
        )}
        {/* Mulut */}
        {p.bingung ? (
          <path d="M130 150 q 10 -7 20 0 q 10 7 20 0" stroke={GARIS} strokeWidth={5} fill="none" strokeLinecap="round" />
        ) : mulut > 0 ? (
          <ellipse cx={150} cy={148} rx={17} ry={6 + mulut * 16} fill="#5A1A1A" stroke={GARIS} strokeWidth={4} />
        ) : p.sombong ? (
          <path d="M132 146 Q 158 158 172 140" stroke={GARIS} strokeWidth={5} fill="none" strokeLinecap="round" />
        ) : (
          <path d="M130 144 Q 150 162 170 144" stroke={GARIS} strokeWidth={5} fill="none" strokeLinecap="round" />
        )}
        {/* Lengan di depan badan */}
        <Lengan sx={100} sy={194} sisi={-1} sudut={kiri} L1={70} L2={70} tebal={28} warna={kulit} kulit={kulit} lengan={MERAH} />
        <Lengan sx={200} sy={194} sisi={1} sudut={kanan} L1={70} L2={70} tebal={28} warna={kulit} kulit={kulit} lengan={MERAH} />
        {p.bingung ? (
          <text
            x={150}
            y={30 + Math.sin(frame * 0.25 + seed) * 6}
            textAnchor="middle"
            fontFamily={FONT}
            fontWeight={800}
            fontSize={90}
            fill="#F2C51F"
            stroke={GARIS}
            strokeWidth={8}
            paintOrder="stroke"
          >
            ?
          </text>
        ) : null}
      </g>
    </g>
  );
};

// ---------------------------------------------------------------------------
// Pak Prabowo versi kartun (kotak lokal 340 x 600)
// ---------------------------------------------------------------------------

type PrabowoP = {
  readonly x: number;
  readonly kakiY: number;
  readonly skala: number;
  readonly kiri?: Sudut;
  readonly kanan?: Sudut;
  readonly joget?: number;
  readonly hormat?: boolean;
  readonly mulut?: number;
  readonly mata?: "senyum" | "buka";
  readonly balik?: boolean;
};

const KULIT_P = "#E8B48C";

const Prabowo: React.FC<PrabowoP> = (p) => {
  let kiri: Sudut = p.kiri ?? [10, 0];
  let kanan: Sudut = p.kanan ?? [10, 0];
  let goyang = 0;
  let naik = 0;
  let kaki = 0;
  let mulut = p.mulut ?? 0;
  if (p.joget !== undefined) {
    const s = Math.sin(p.joget * 0.4);
    kiri = [32 + 22 * s, -118];
    kanan = [32 - 22 * s, -118];
    goyang = s * 7;
    naik = Math.abs(s) * 12;
    kaki = s * 5;
    mulut = 0.55;
  }
  if (p.hormat) kanan = [150, 61];
  const mata = p.mata ?? "senyum";
  return (
    <g transform={`translate(${p.x} ${p.kakiY}) scale(${p.balik ? -p.skala : p.skala} ${p.skala})`}>
      <ellipse cx={0} cy={-8} rx={110} ry={15} fill="rgba(0,0,0,0.25)" />
      <g transform={`translate(-170 ${-600 - naik}) rotate(${goyang} 170 600)`}>
        {/* Kaki (celana gelap) */}
        {[
          [137, kaki],
          [203, -kaki],
        ].map(([hx, r], i) => (
          <g key={i} transform={`rotate(${r} ${hx} 430)`}>
            <rect x={hx - 27} y={418} width={54} height={162} rx={18} fill="#2B3445" stroke={GARIS} strokeWidth={6} />
            <ellipse cx={hx + (i ? 8 : -8)} cy={586} rx={38} ry={16} fill="#121212" stroke={GARIS} strokeWidth={5} />
          </g>
        ))}
        {/* Badan: kemeja biru muda */}
        <path
          d="M72 235 Q 50 400 100 448 H240 Q 290 400 268 235 Q 245 182 170 182 Q 95 182 72 235 Z"
          fill={BIRU_KEMEJA}
          stroke={GARIS}
          strokeWidth={6}
        />
        <rect x={98} y={424} width={144} height={22} rx={6} fill="#20242C" stroke={GARIS} strokeWidth={4} />
        <rect x={158} y={427} width={24} height={16} rx={3} fill="#D4A82A" />
        {[232, 282, 332, 382].map((y) => (
          <circle key={y} cx={170} cy={y} r={5} fill="#EAF5FC" stroke="#5B89A6" strokeWidth={2} />
        ))}
        <rect x={196} y={256} width={44} height={40} rx={6} fill="none" stroke="#5B89A6" strokeWidth={4} />
        {/* Pin bendera merah putih */}
        <rect x={204} y={236} width={24} height={8} fill="#E53935" stroke={GARIS} strokeWidth={1.5} />
        <rect x={204} y={244} width={24} height={8} fill="#FFFFFF" stroke={GARIS} strokeWidth={1.5} />
        {/* Leher + kerah */}
        <rect x={148} y={160} width={44} height={36} fill={KULIT_P} stroke={GARIS} strokeWidth={5} />
        <path d="M132 186 L170 224 L152 182 Z" fill="#CFE7F6" stroke={GARIS} strokeWidth={5} strokeLinejoin="round" />
        <path d="M208 186 L170 224 L188 182 Z" fill="#CFE7F6" stroke={GARIS} strokeWidth={5} strokeLinejoin="round" />
        {/* Kepala */}
        <ellipse cx={90} cy={116} rx={15} ry={20} fill={KULIT_P} stroke={GARIS} strokeWidth={5} />
        <ellipse cx={250} cy={116} rx={15} ry={20} fill={KULIT_P} stroke={GARIS} strokeWidth={5} />
        <ellipse cx={170} cy={112} rx={82} ry={80} fill={KULIT_P} stroke={GARIS} strokeWidth={6} />
        {/* Rambut putih di samping */}
        <ellipse cx={99} cy={84} rx={15} ry={22} fill="#EFEFEF" stroke={GARIS} strokeWidth={4} />
        <ellipse cx={241} cy={84} rx={15} ry={22} fill="#EFEFEF" stroke={GARIS} strokeWidth={4} />
        {/* Peci */}
        <path d="M94 72 L102 14 Q 170 0 238 14 L246 72 Q 170 58 94 72 Z" fill="#141414" stroke="#000" strokeWidth={5} strokeLinejoin="round" />
        <path d="M112 24 Q 170 13 228 24" stroke="#3B3B3B" strokeWidth={4} fill="none" />
        {/* Alis tebal */}
        <path d="M118 94 Q 136 82 156 91" stroke="#5E5E5E" strokeWidth={10} fill="none" strokeLinecap="round" />
        <path d="M184 91 Q 204 82 222 94" stroke="#5E5E5E" strokeWidth={10} fill="none" strokeLinecap="round" />
        {/* Mata */}
        {mata === "senyum" ? (
          <>
            <path d="M124 116 Q 137 104 150 116" stroke={GARIS} strokeWidth={6} fill="none" strokeLinecap="round" />
            <path d="M190 116 Q 203 104 216 116" stroke={GARIS} strokeWidth={6} fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx={137} cy={114} rx={8} ry={10} fill={GARIS} />
            <ellipse cx={203} cy={114} rx={8} ry={10} fill={GARIS} />
          </>
        )}
        {/* Pipi + hidung */}
        <circle cx={116} cy={142} r={15} fill="#F28B82" opacity={0.45} />
        <circle cx={224} cy={142} r={15} fill="#F28B82" opacity={0.45} />
        <path d="M163 120 Q 156 140 170 142 Q 184 140 177 120" stroke="#B9835C" strokeWidth={4} fill="none" strokeLinecap="round" />
        {/* Mulut */}
        {mulut > 0 ? (
          <g>
            <path
              d={`M136 156 Q 170 ${172 + mulut * 26} 204 156 Q 170 162 136 156 Z`}
              fill="#6B1F1F"
              stroke={GARIS}
              strokeWidth={5}
              strokeLinejoin="round"
            />
            <path d="M144 159 Q 170 164 196 159 L 194 166 Q 170 170 146 166 Z" fill="white" />
          </g>
        ) : (
          <path d="M138 156 Q 170 182 202 156" stroke={GARIS} strokeWidth={6} fill="none" strokeLinecap="round" />
        )}
        {/* Lengan (lengan panjang kemeja) */}
        <Lengan sx={82} sy={240} sisi={-1} sudut={kiri} L1={82} L2={p.hormat ? 95 : 80} tebal={40} warna={BIRU_KEMEJA} kulit={KULIT_P} />
        <Lengan sx={258} sy={240} sisi={1} sudut={kanan} L1={82} L2={p.hormat ? 95 : 80} tebal={40} warna={BIRU_KEMEJA} kulit={KULIT_P} />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------------------
// Bobby, si kucing (kotak lokal 260 x 260)
// ---------------------------------------------------------------------------

const ORANYE = "#F0A04B";

const Bobby: React.FC<{
  readonly x: number;
  readonly kakiY: number;
  readonly skala: number;
  readonly siaga?: boolean;
  readonly menguap?: number;
  readonly goyang?: number;
}> = ({ x, kakiY, skala, siaga, menguap = 0, goyang = 0 }) => {
  const frame = useCurrentFrame();
  const kibas = Math.sin(frame * 0.2) * 10;
  return (
    <g transform={`translate(${x} ${kakiY}) scale(${skala}) rotate(${goyang}) translate(-130 -260)`}>
      <ellipse cx={130} cy={258} rx={95} ry={12} fill="rgba(0,0,0,0.25)" />
      <g transform={`rotate(${kibas} 200 230)`}>
        <path d="M195 232 Q 275 205 245 135" stroke={GARIS} strokeWidth={34} fill="none" strokeLinecap="round" />
        <path d="M195 232 Q 275 205 245 135" stroke={ORANYE} strokeWidth={22} fill="none" strokeLinecap="round" />
      </g>
      <ellipse cx={130} cy={190} rx={78} ry={70} fill="white" stroke={GARIS} strokeWidth={6} />
      <path d="M150 128 Q 205 140 205 190 Q 180 170 150 175 Z" fill={ORANYE} />
      <ellipse cx={95} cy={252} rx={26} ry={13} fill="white" stroke={GARIS} strokeWidth={5} />
      <ellipse cx={165} cy={252} rx={26} ry={13} fill="white" stroke={GARIS} strokeWidth={5} />
      {/* Lengan + sarung tangan kiper */}
      {siaga ? (
        <>
          <path d="M80 170 L45 110" stroke={GARIS} strokeWidth={30} strokeLinecap="round" />
          <path d="M80 170 L45 110" stroke="white" strokeWidth={20} strokeLinecap="round" />
          <path d="M180 170 L215 110" stroke={GARIS} strokeWidth={30} strokeLinecap="round" />
          <path d="M180 170 L215 110" stroke="white" strokeWidth={20} strokeLinecap="round" />
          <circle cx={42} cy={104} r={27} fill="#43A047" stroke={GARIS} strokeWidth={5} />
          <circle cx={218} cy={104} r={27} fill="#43A047" stroke={GARIS} strokeWidth={5} />
        </>
      ) : (
        <>
          <circle cx={100} cy={226} r={22} fill="#43A047" stroke={GARIS} strokeWidth={5} />
          <circle cx={160} cy={226} r={22} fill="#43A047" stroke={GARIS} strokeWidth={5} />
        </>
      )}
      {/* Kepala */}
      <path d="M74 66 L86 8 L124 42 Z" fill={ORANYE} stroke={GARIS} strokeWidth={6} strokeLinejoin="round" />
      <path d="M186 66 L174 8 L136 42 Z" fill={ORANYE} stroke={GARIS} strokeWidth={6} strokeLinejoin="round" />
      <path d="M88 52 L92 24 L110 42 Z" fill="#F7B6C2" />
      <path d="M172 52 L168 24 L150 42 Z" fill="#F7B6C2" />
      <circle cx={130} cy={90} r={62} fill={ORANYE} stroke={GARIS} strokeWidth={6} />
      <ellipse cx={130} cy={118} rx={40} ry={28} fill="white" />
      <path d="M112 38 L116 56 M130 34 L130 54 M148 38 L144 56" stroke="#C46F1C" strokeWidth={6} strokeLinecap="round" />
      {menguap > 0.3 ? (
        <>
          <path d="M98 88 Q 108 96 118 88" stroke={GARIS} strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M142 88 Q 152 96 162 88" stroke={GARIS} strokeWidth={5} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse cx={108} cy={86} rx={10} ry={13} fill="#9CCC65" stroke={GARIS} strokeWidth={4} />
          <ellipse cx={152} cy={86} rx={10} ry={13} fill="#9CCC65" stroke={GARIS} strokeWidth={4} />
          <ellipse cx={108} cy={87} rx={3.5} ry={10} fill={GARIS} />
          <ellipse cx={152} cy={87} rx={3.5} ry={10} fill={GARIS} />
        </>
      )}
      <path d="M124 104 L136 104 L130 112 Z" fill="#E57373" stroke={GARIS} strokeWidth={3} strokeLinejoin="round" />
      {menguap > 0 ? (
        <ellipse cx={130} cy={128} rx={12 + menguap * 6} ry={4 + menguap * 16} fill="#8B2E3C" stroke={GARIS} strokeWidth={4} />
      ) : (
        <path d="M116 118 Q 123 126 130 116 Q 137 126 144 118" stroke={GARIS} strokeWidth={4} fill="none" strokeLinecap="round" />
      )}
      <path d="M90 114 L50 108 M90 122 L52 128 M170 114 L210 108 M170 122 L208 128" stroke={GARIS} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
};

// ---------------------------------------------------------------------------
// Properti: kuda, bola, gawang, papan skor, label
// ---------------------------------------------------------------------------

const Kuda: React.FC<{ readonly x: number; readonly kakiY: number; readonly skala: number; readonly angguk: number }> = ({
  x,
  kakiY,
  skala,
  angguk,
}) => (
  <g transform={`translate(${x} ${kakiY}) scale(${skala}) translate(-260 -400)`}>
    <ellipse cx={250} cy={398} rx={200} ry={16} fill="rgba(0,0,0,0.25)" />
    <path d="M82 190 Q 20 230 50 330 Q 70 280 95 230 Z" fill="#3B2414" stroke={GARIS} strokeWidth={6} strokeLinejoin="round" />
    {[118, 170, 318, 370].map((lx) => (
      <g key={lx}>
        <rect x={lx} y={250} width={32} height={142} rx={12} fill="#7A4A1E" stroke={GARIS} strokeWidth={6} />
        <rect x={lx - 2} y={372} width={36} height={22} rx={5} fill="#2A1A10" stroke={GARIS} strokeWidth={5} />
      </g>
    ))}
    <ellipse cx={250} cy={225} rx={178} ry={88} fill="#8D5524" stroke={GARIS} strokeWidth={6} />
    {/* Pelana merah putih */}
    <path d="M200 145 Q 250 130 300 145 L 305 210 Q 250 225 195 210 Z" fill="#E53935" stroke={GARIS} strokeWidth={5} />
    <path d="M198 180 Q 250 192 302 180 L 305 210 Q 250 225 195 210 Z" fill="#FAFAFA" stroke={GARIS} strokeWidth={5} />
    <g transform={`rotate(${angguk} 380 190)`}>
      <path d="M350 200 L 400 50 L 470 70 L 430 230 Z" fill="#8D5524" stroke={GARIS} strokeWidth={6} strokeLinejoin="round" />
      <path d="M398 52 Q 360 100 352 196 L 372 196 Q 380 110 420 58 Z" fill="#3B2414" />
      <ellipse cx={470} cy={84} rx={74} ry={38} transform="rotate(28 470 84)" fill="#8D5524" stroke={GARIS} strokeWidth={6} />
      <path d="M418 36 L 426 0 L 446 36 Z" fill="#8D5524" stroke={GARIS} strokeWidth={5} strokeLinejoin="round" />
      <circle cx={452} cy={66} r={8} fill={GARIS} />
      <circle cx={520} cy={112} r={6} fill={GARIS} />
    </g>
  </g>
);

const Bola: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly rot?: number }> = ({
  x,
  y,
  r,
  rot = 0,
}) => {
  const titik = new Array(5).fill(0).map((_, i) => {
    const a = (i * 72 - 90) * (Math.PI / 180);
    return [Math.cos(a) * 17, Math.sin(a) * 17];
  });
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${r / 50})`}>
      <circle r={50} fill="white" stroke={GARIS} strokeWidth={6} />
      <path d={`M${titik.map((t) => t.join(" ")).join(" L")} Z`} fill={GARIS} />
      {titik.map((t, i) => (
        <path key={i} d={`M${t[0]} ${t[1]} L${t[0] * 2.6} ${t[1] * 2.6}`} stroke={GARIS} strokeWidth={5} />
      ))}
      {titik.map((t, i) => (
        <circle key={`c${i}`} cx={t[0] * 2.8} cy={t[1] * 2.8} r={9} fill={GARIS} />
      ))}
    </g>
  );
};

const Gawang: React.FC<{ readonly x0: number; readonly x1: number; readonly bawah: number; readonly tinggi: number; readonly getar?: number }> = ({
  x0,
  x1,
  bawah,
  tinggi,
  getar = 0,
}) => {
  const atas = bawah - tinggi;
  const garis: React.ReactNode[] = [];
  for (let x = x0 + 24; x < x1; x += 30) {
    garis.push(<line key={`v${x}`} x1={x + getar} y1={atas} x2={x - getar} y2={bawah} stroke="rgba(255,255,255,0.45)" strokeWidth={2} />);
  }
  for (let y = atas + 24; y < bawah; y += 30) {
    garis.push(<line key={`h${y}`} x1={x0} y1={y + getar} x2={x1} y2={y + getar} stroke="rgba(255,255,255,0.45)" strokeWidth={2} />);
  }
  return (
    <g>
      <rect x={x0} y={atas} width={x1 - x0} height={tinggi} fill="rgba(10,30,20,0.35)" />
      {garis}
      <path
        d={`M${x0} ${bawah} V${atas} H${x1} V${bawah}`}
        stroke={GARIS}
        strokeWidth={Math.max(16, tinggi * 0.07)}
        fill="none"
        strokeLinejoin="round"
      />
      <path
        d={`M${x0} ${bawah} V${atas} H${x1} V${bawah}`}
        stroke="white"
        strokeWidth={Math.max(10, tinggi * 0.05)}
        fill="none"
        strokeLinejoin="round"
      />
    </g>
  );
};

const PapanSkor: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s: number;
  readonly skor: string;
  readonly cap?: number; // 0..1 cap "WO"
}> = ({ x, y, s, skor, cap = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-400} y={-85} width={800} height={170} rx={26} fill="#111" stroke="#F2C51F" strokeWidth={8} />
    <text x={-300} y={26} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={76} fill="#FF5A4E">
      MU
    </text>
    <text x={-100} y={30} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={88} fill="white">
      {skor}
    </text>
    <text x={225} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={52} fill="#8FD3FF">
      PRABOWO
    </text>
    {cap > 0 ? (
      <g transform={`translate(260 120) rotate(-12) scale(${cap})`}>
        <rect x={-120} y={-58} width={240} height={116} rx={14} fill="rgba(255,255,255,0.92)" stroke="#D32F2F" strokeWidth={10} />
        <text x={0} y={30} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={88} fill="#D32F2F">
          WO
        </text>
      </g>
    ) : null}
  </g>
);

const Label: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly teks: string;
  readonly s: number;
  readonly ukuran?: number;
  readonly rot?: number;
  readonly bg?: string;
  readonly warna?: string;
}> = ({ x, y, teks, s, ukuran = 70, rot = 0, bg = "#F2C51F", warna = GARIS }) => {
  if (s <= 0) return null;
  const w = teks.length * ukuran * 0.62 + ukuran * 0.9;
  const h = ukuran * 1.45;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <rect x={-w / 2} y={-h / 2 + 8} width={w} height={h} rx={h * 0.28} fill={GARIS} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.28} fill={bg} stroke={GARIS} strokeWidth={6} />
      <text x={0} y={ukuran * 0.36} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={ukuran} fill={warna}>
        {teks}
      </text>
    </g>
  );
};

const Bintang: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) => {
  const d = new Array(10)
    .fill(0)
    .map((_, i) => {
      const a = (i * 36 - 90) * (Math.PI / 180);
      const r = i % 2 ? 24 : 58;
      return `${Math.cos(a) * r} ${Math.sin(a) * r}`;
    })
    .join(" L");
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M${d} Z`} fill="#FFD54F" stroke={GARIS} strokeWidth={6} strokeLinejoin="round" />
    </g>
  );
};

const NotMusik: React.FC<{ readonly x: number; readonly y: number; readonly mulai: number }> = ({ x, y, mulai }) => {
  const f = useCurrentFrame() - mulai;
  if (f < 0) return null;
  return (
    <>
      {[0, 1, 2, 3].map((i) => {
        const t = (f + i * 11) % 44;
        const o = interpolate(t, [0, 8, 34, 44], [0, 1, 1, 0], clamp);
        return (
          <text
            key={i}
            x={x + (i % 2 ? 1 : -1) * (70 + t * 2.5)}
            y={y - t * 6}
            fontSize={70}
            fontFamily="serif"
            fill={["#FFE082", "#FFFFFF", "#80DEEA", "#FFAB91"][i]}
            stroke={GARIS}
            strokeWidth={4}
            paintOrder="stroke"
            opacity={o}
          >
            {i % 2 ? "♫" : "♪"}
          </text>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------------------
// Latar: stadion malam
// ---------------------------------------------------------------------------

const WARNA_PENONTON = ["#E53935", "#FAFAFA", "#E53935", "#FFD54F", "#C62828", "#90CAF9", "#212121"];

const Stadion: React.FC<{ readonly garis?: "tengah" | "kotak" | "lebar"; readonly heboh?: number; readonly kosong?: boolean }> = ({
  garis = "tengah",
  heboh = 0.3,
  kosong = false,
}) => {
  const frame = useCurrentFrame();
  const stripes = [];
  let y = 820;
  let h = 50;
  let i = 0;
  while (y < 1920) {
    stripes.push(<rect key={i} x={0} y={y} width={1080} height={h} fill={i % 2 ? "#3A9440" : "#43A649"} />);
    y += h;
    h *= 1.18;
    i++;
  }
  return (
    <>
      <rect width={1080} height={1920} fill="url(#langit)" />
      <defs>
        <linearGradient id="langit" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#070C22" />
          <stop offset="0.4" stopColor="#18244E" />
          <stop offset="1" stopColor="#18244E" />
        </linearGradient>
        <radialGradient id="sorot">
          <stop offset="0" stopColor="rgba(255,255,230,0.95)" />
          <stop offset="0.25" stopColor="rgba(255,255,210,0.35)" />
          <stop offset="1" stopColor="rgba(255,255,200,0)" />
        </radialGradient>
      </defs>
      {/* Tribun */}
      <path d="M0 300 Q 540 250 1080 300 V 800 H0 Z" fill="#1C2033" />
      {kosong
        ? null
        : new Array(330).fill(0).map((_, k) => {
            const baris = Math.floor(k / 30);
            const kolom = k % 30;
            const cx = kolom * 37 + 12 + (baris % 2) * 18 + rand(k) * 8;
            const cy = 330 + baris * 42 + rand(k + 9) * 6;
            const lompat = Math.max(0, Math.sin(frame * 0.35 + rand(k + 3) * 6.28)) * 10 * heboh;
            return (
              <g key={k} transform={`translate(${cx} ${cy - lompat})`}>
                <rect x={-12} y={8} width={24} height={26} rx={8} fill={WARNA_PENONTON[Math.floor(rand(k + 1) * 7)]} />
                <circle r={11} fill={KULIT[Math.floor(rand(k + 2) * 6)]} />
              </g>
            );
          })}
      {/* Lampu stadion */}
      {[110, 970].map((lx) => (
        <g key={lx}>
          <rect x={lx - 6} y={140} width={12} height={170} fill="#2E3550" />
          <rect x={lx - 70} y={100} width={140} height={60} rx={8} fill="#3A4466" stroke="#0A0E1F" strokeWidth={4} />
          {[0, 1, 2, 3].map((j) => (
            <circle key={j} cx={lx - 48 + j * 32} cy={130} r={12} fill="#FFFDE7" />
          ))}
          <circle cx={lx} cy={130} r={260} fill="url(#sorot)" />
        </g>
      ))}
      {/* Papan iklan LED */}
      <rect x={0} y={770} width={1080} height={56} fill="#B71C1C" />
      <text
        x={540 - ((frame * 3) % 540)}
        y={810}
        fontFamily={FONT}
        fontWeight={800}
        fontSize={34}
        fill="#FFF59D"
        letterSpacing={3}
      >
        WHAT IF? • MU vs PRABOWO • WHAT IF? • MU vs PRABOWO • WHAT IF? • MU vs PRABOWO •
      </text>
      {/* Rumput */}
      {stripes}
      {garis === "tengah" ? (
        <>
          <line x1={0} y1={1180} x2={1080} y2={1180} stroke="rgba(255,255,255,0.85)" strokeWidth={10} />
          <ellipse cx={540} cy={1180} rx={330} ry={110} stroke="rgba(255,255,255,0.85)" strokeWidth={10} fill="none" />
          <ellipse cx={540} cy={1180} rx={14} ry={6} fill="white" />
        </>
      ) : garis === "kotak" ? (
        <>
          <path d="M60 1180 L 0 1560 M1020 1180 L 1080 1560" stroke="rgba(255,255,255,0.85)" strokeWidth={10} />
          <line x1={0} y1={1180} x2={1080} y2={1180} stroke="rgba(255,255,255,0.85)" strokeWidth={10} />
          <path d="M260 1180 L 200 1300 H 880 L 820 1180" stroke="rgba(255,255,255,0.85)" strokeWidth={10} fill="none" />
        </>
      ) : (
        <>
          <line x1={0} y1={1240} x2={1080} y2={1240} stroke="rgba(255,255,255,0.85)" strokeWidth={8} />
          <line x1={540} y1={880} x2={540} y2={1920} stroke="rgba(255,255,255,0.85)" strokeWidth={8} />
          <ellipse cx={540} cy={1240} rx={170} ry={80} stroke="rgba(255,255,255,0.85)" strokeWidth={8} fill="none" />
        </>
      )}
    </>
  );
};

// ---------------------------------------------------------------------------
// Adegan 1 — HOOK: 11 lawan 1
// ---------------------------------------------------------------------------

const BARIS_BELAKANG = [150, 280, 410, 540, 670, 800, 930];
const BARIS_DEPAN = [215, 410, 670, 865];
const NOMOR = [1, 2, 4, 5, 6, 7, 8, 10, 11, 17, 18];

const A1Hook: React.FC<VisualProps> = ({ kataFrame }) => {
  const f = useCurrentFrame();
  const k = kataFrame;
  const tiap = (k[3] - k[0]) / 11;
  const masuk = interpolate(f, [k[3], k[3] + 16], [0, 1], { ...clamp, easing: ease });
  const pemain = [
    ...BARIS_BELAKANG.map((x) => ({ x, kakiY: 1010, skala: 0.36 })),
    ...BARIS_DEPAN.map((x) => ({ x, kakiY: 1110, skala: 0.44 })),
  ];
  return (
    <Layar>
      <Stadion heboh={0.4} />
      {pemain.map((p, i) => {
        const s = pop(f, k[0] + i * tiap, 8);
        return s > 0 ? (
          <Pemain key={i} {...p} skala={p.skala * s} nomor={NOMOR[i]} seed={i} kiri={[15, -120]} kanan={[15, -120]} sombong />
        ) : null;
      })}
      <Prabowo x={interpolate(masuk, [0, 1], [1350, 560])} kakiY={1440} skala={1.02} kiri={[10, 0]} kanan={[14, 0]} mata="senyum" />
      <Label x={840} y={880} teks="75 TAHUN" s={pop(f, k[8])} rot={-8} />
      <Label x={250} y={620} teks="11 PEMAIN" s={pop(f, k[1])} rot={6} bg="#FF5A4E" warna="white" />
    </Layar>
  );
};

// ---------------------------------------------------------------------------
// Adegan 2 — Taruhan: harga skuad
// ---------------------------------------------------------------------------

const A2Harga: React.FC<VisualProps> = ({ kataFrame }) => {
  const f = useCurrentFrame();
  const k = kataFrame;
  const jatuh = interpolate(f, [k[6] - 4, k[6] + 10], [-300, 560], { ...clamp, easing: Easing.out(Easing.bounce) });
  return (
    <Layar>
      <Stadion heboh={0.2} />
      {new Array(22).fill(0).map((_, i) => {
        const t = f - k[6] - i * 2;
        if (t < 0) return null;
        const y = -80 + t * (22 + rand(i) * 10);
        if (y > 1500) return null;
        return (
          <g key={i} transform={`translate(${60 + rand(i + 4) * 960} ${y}) scale(${Math.cos(t * 0.3 + i)} 1)`}>
            <circle r={34} fill="#FFC928" stroke={GARIS} strokeWidth={5} />
            <text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={38} fill="#B8860B">
              Rp
            </text>
          </g>
        );
      })}
      <Pemain x={250} kakiY={1480} skala={0.98} nomor={7} seed={1} kiri={[15, -120]} kanan={[15, -120]} sombong />
      <Pemain x={830} kakiY={1480} skala={0.98} nomor={8} seed={4} kiri={[15, -120]} kanan={[15, -120]} sombong />
      <Pemain x={540} kakiY={1520} skala={1.08} nomor={10} seed={2} kiri={[15, -120]} kanan={[150, 10]} sombong />
      <g transform={`translate(540 ${jatuh}) rotate(${Math.sin(f * 0.15) * 4})`}>
        <line x1={0} y1={-260} x2={0} y2={-110} stroke={GARIS} strokeWidth={6} />
        <path d="M-300 -110 H 260 L 330 0 L 260 110 H -300 Z" fill="#FFF3C4" stroke={GARIS} strokeWidth={8} strokeLinejoin="round" />
        <circle cx={250} cy={0} r={16} fill={GARIS} />
        <text x={-20} y={-30} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={46} fill="#6D4C41">
          HARGA SKUAD
        </text>
        <text x={-20} y={60} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={78} fill="#C62828">
          Rp 13 TRILIUN
        </text>
      </g>
    </Layar>
  );
};

// ---------------------------------------------------------------------------
// Adegan 3 — Belokan: mantan jenderal, hobi naik kuda
// ---------------------------------------------------------------------------

const A3Jenderal: React.FC<VisualProps> = ({ kataFrame }) => {
  const f = useCurrentFrame();
  const k = kataFrame;
  const hormat = f >= k[5];
  const angguk = f >= k[9] ? Math.sin((f - k[9]) * 0.5) * 14 * Math.exp(-(f - k[9]) / 30) : Math.sin(f * 0.08) * 2;
  return (
    <Layar>
      <Stadion heboh={0.2} />
      <Kuda x={330} kakiY={1300} skala={1.15} angguk={angguk} />
      <Prabowo x={640} kakiY={1470} skala={1.05} hormat={hormat} mata={hormat ? "buka" : "senyum"} />
      {[0, 1, 2, 3].map((i) => (
        <Bintang key={i} x={420 + i * 145} y={700} s={pop(f, k[6] + i * 3, 9) * 0.95} />
      ))}
      <Label x={250} y={880} teks="HIEEE!" s={pop(f, k[9])} rot={-10} bg="white" />
    </Layar>
  );
};

// ---------------------------------------------------------------------------
// Adegan 4 — Peluit bunyi, Prabowo joget
// ---------------------------------------------------------------------------

const A4Joget: React.FC<VisualProps> = ({ kataFrame }) => {
  const f = useCurrentFrame();
  const k = kataFrame;
  const joget = f >= k[6] ? f - k[6] : undefined;
  return (
    <Layar>
      <Stadion heboh={joget !== undefined ? 1 : 0.3} />
      <Pemain x={180} kakiY={1050} skala={0.4} nomor={9} seed={3} kiri={[10, 0]} kanan={[10, 0]} bingung={f >= k[3]} />
      <Pemain x={900} kakiY={1050} skala={0.4} nomor={11} seed={5} kiri={[10, 0]} kanan={[10, 0]} bingung={f >= k[3]} />
      <Prabowo x={540} kakiY={1380} skala={0.95} joget={joget} mata="senyum" />
      <Bola x={700} y={1350} r={42} />
      {joget !== undefined ? <NotMusik x={540} y={780} mulai={k[6]} /> : null}
      <Label x={540} y={560} teks="PRIIIT!" s={f < k[2] + 10 ? pop(f, k[0]) : interpolate(f, [k[2] + 10, k[2] + 16], [1, 0], clamp)} ukuran={90} bg="white" />
      <Label x={540} y={560} teks="JOGET GEMOY" s={pop(f, k[6])} rot={-5} />
    </Layar>
  );
};

// ---------------------------------------------------------------------------
// Adegan 5 — Bek MU ikut joget satu per satu
// ---------------------------------------------------------------------------

const A5IkutJoget: React.FC<VisualProps> = ({ kataFrame }) => {
  const f = useCurrentFrame();
  const k = kataFrame;
  const pemain = [
    ...BARIS_BELAKANG.map((x, i) => ({ x, kakiY: 1000, skala: 0.36, mulai: k[9] + i * 2 })),
    { x: 150, kakiY: 1250, skala: 0.55, mulai: k[3] },
    { x: 340, kakiY: 1170, skala: 0.48, mulai: k[9] + 3 },
    { x: 740, kakiY: 1170, skala: 0.48, mulai: k[9] + 1 },
    { x: 930, kakiY: 1250, skala: 0.55, mulai: k[7] },
  ];
  return (
    <Layar>
      <Stadion heboh={1} />
      {pemain.map((p, i) => {
        const j = f >= p.mulai ? f - p.mulai + i * 3 : undefined;
        return <Pemain key={i} x={p.x} kakiY={p.kakiY} skala={p.skala} nomor={NOMOR[i]} seed={i} joget={j} bingung={j === undefined} />;
      })}
      <Prabowo x={540} kakiY={1420} skala={0.78} joget={f} />
      <NotMusik x={540} y={860} mulai={0} />
      <Label x={540} y={600} teks={f >= k[9] ? "11 IKUT JOGET!" : f >= k[7] ? "2" : f >= k[3] ? "1" : ""} s={f >= k[3] ? 1 : 0} rot={-4} ukuran={80} />
    </Layar>
  );
};

// ---------------------------------------------------------------------------
// Adegan 6 — Penalti, kipernya Bobby
// ---------------------------------------------------------------------------

const A6Penalti: React.FC<VisualProps> = ({ kataFrame }) => {
  const f = useCurrentFrame();
  const k = kataFrame;
  const sb = pop(f, k[4], 12);
  return (
    <Layar>
      <Stadion garis="kotak" heboh={0.6} />
      <Gawang x0={150} x1={930} bawah={1185} tinggi={330} />
      {sb > 0 ? <Bobby x={540} kakiY={1180} skala={1.05 * sb} siaga goyang={Math.sin(f * 0.3) * 6} /> : null}
      <Bola x={540} y={1430} r={48} />
      <Label x={540} y={560} teks="PENALTI!" s={pop(f, k[0])} ukuran={88} bg="#FF5A4E" warna="white" rot={-3} />
      <Label x={540} y={1290} teks="KIPER: BOBBY" s={pop(f, k[4] + 4)} ukuran={56} bg="white" rot={3} />
    </Layar>
  );
};

// ---------------------------------------------------------------------------
// Adegan 7 — Tendangan melambung ke tribun
// ---------------------------------------------------------------------------

const A7Melambung: React.FC<VisualProps> = ({ kataFrame }) => {
  const f = useCurrentFrame();
  const k = kataFrame;
  const tendang = k[1] + 4;
  const lari = interpolate(f, [0, tendang], [-60, 330], clamp);
  const ayun = interpolate(f, [tendang - 6, tendang, tendang + 8], [25, -55, -20], clamp);
  const t = interpolate(f, [tendang, tendang + 26], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const bx = 540 + t * 260;
  const by = 1430 - t * 1650 + t * t * 200;
  const br = 48 * (1 - t * 0.7);
  const uap = f > k[5] ? interpolate(f, [k[5], k[5] + 10, k[5] + 30, k[5] + 40], [0, 1, 1, 0], clamp) : 0;
  return (
    <Layar>
      <Stadion garis="kotak" heboh={0.6} />
      <Gawang x0={150} x1={930} bawah={1185} tinggi={330} />
      <Bobby x={540} kakiY={1180} skala={1.05} siaga={f < tendang + 20} menguap={uap} />
      {by > -100 ? <Bola x={bx} y={by} r={br} rot={f * 25} /> : null}
      <Pemain
        x={lari}
        kakiY={1530}
        skala={0.95}
        nomor={7}
        seed={1}
        kaki={f < tendang - 6 ? Math.sin(f * 0.6) * 22 : ayun}
        kiri={[60, -20]}
        kanan={[45, -30]}
        mulut={f > tendang + 10 ? 0.8 : 0}
      />
      <Label x={540} y={520} teks="MELAMBUNG!" s={pop(f, k[4])} ukuran={84} rot={-6} />
    </Layar>
  );
};

// ---------------------------------------------------------------------------
// Adegan 8 — Bobby tendang, gawang MU kosong, GOL
// ---------------------------------------------------------------------------

const A8Gol: React.FC<VisualProps> = ({ kataFrame }) => {
  const f = useCurrentFrame();
  const k = kataFrame;
  const t = interpolate(f, [k[1], k[7]], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const bx = 190 + t * 760;
  const by = 1250 - Math.sin(t * Math.PI) * 520 - t * 90;
  const gol = f >= k[7];
  const getar = gol ? Math.sin((f - k[7]) * 1.4) * 10 * Math.exp(-(f - k[7]) / 12) : 0;
  return (
    <Layar>
      <Stadion garis="lebar" heboh={gol ? 1 : 0.4} />
      <Gawang x0={20} x1={250} bawah={1240} tinggi={150} />
      <Gawang x0={830} x1={1060} bawah={1240} tinggi={150} getar={getar} />
      <Bobby x={150} kakiY={1300} skala={0.55} goyang={f >= k[1] && f < k[1] + 8 ? -12 : 0} />
      {[340, 440, 640, 740].map((x, i) => (
        <Pemain key={i} x={x} kakiY={1170 + (i % 2) * 40} skala={0.34} nomor={NOMOR[i + 3]} seed={i + 3} joget={f + i * 7} />
      ))}
      <Prabowo x={540} kakiY={1500} skala={0.72} joget={f} />
      {!gol || f < k[7] + 6 ? <Bola x={bx} y={by} r={34} rot={f * 18} /> : <Bola x={950} y={1190} r={30} />}
      <Label x={250} y={980} teks="KOSONG!" s={pop(f, k[6])} ukuran={60} rot={-6} bg="white" />
      {gol ? (
        <>
          <PapanSkor x={540} y={interpolate(f, [k[7], k[7] + 10], [-100, 470], { ...clamp, easing: Easing.out(Easing.back(1.6)) })} s={1} skor="0 - 1" />
          <Label x={540} y={760} teks="GOOOL!" s={pop(f, k[7])} ukuran={120} rot={-5} />
        </>
      ) : null}
    </Layar>
  );
};

// ---------------------------------------------------------------------------
// Adegan 9 — PUNCHLINE: menang WO
// ---------------------------------------------------------------------------

const A9WO: React.FC<VisualProps> = ({ kataFrame }) => {
  const f = useCurrentFrame();
  const k = kataFrame;
  const potong = k[8];
  if (f < potong) {
    return (
      <Layar>
        <Stadion heboh={0.3} />
        <Pemain x={300} kakiY={1470} skala={0.98} nomor={10} seed={2} kiri={[15, -120]} kanan={[15, -120]} bingung={f >= k[7]} />
        <Prabowo x={790} kakiY={1490} skala={0.98} mata="senyum" kiri={[10, 0]} kanan={[10, 0]} />
        <text
          x={545}
          y={1000 + Math.sin(f * 0.2) * 10}
          textAnchor="middle"
          fontFamily={FONT}
          fontWeight={800}
          fontSize={220}
          fill="#F2C51F"
          stroke={GARIS}
          strokeWidth={14}
          paintOrder="stroke"
        >
          ?
        </text>
      </Layar>
    );
  }
  const g = f - potong;
  const gulung = interpolate(g, [0, 90], [1200, -150], clamp);
  return (
    <Layar>
      <Stadion heboh={0.15} kosong />
      {[260, 540, 820].map((x, i) => (
        <Pemain
          key={i}
          x={x}
          kakiY={1330}
          skala={0.62}
          nomor={[7, 10, 8][i]}
          seed={i + 1}
          kiri={[155 + Math.sin(g * 0.5 + i) * 15, 10]}
          kanan={[155 - Math.sin(g * 0.5 + i) * 15, 10]}
          lompat={Math.abs(Math.sin(g * 0.35 + i)) * 50}
          mulut={0.9}
        />
      ))}
      {/* Rumput kering menggelinding: lawannya nggak datang */}
      <g transform={`translate(${gulung} 1420) rotate(${-g * 9})`}>
        <circle r={60} fill="none" stroke="#A1887F" strokeWidth={8} strokeDasharray="20 14" />
        <circle r={38} fill="none" stroke="#8D6E63" strokeWidth={7} strokeDasharray="16 12" />
        <circle r={16} fill="none" stroke="#A1887F" strokeWidth={6} />
      </g>
      <PapanSkor x={540} y={interpolate(g, [0, 10], [-100, 560], { ...clamp, easing: Easing.out(Easing.back(1.6)) })} s={1} skor="3 - 0" cap={pop(f, k[12])} />
    </Layar>
  );
};

// ---------------------------------------------------------------------------
// Data episode
// ---------------------------------------------------------------------------

export const muVsPrabowo: Episode = {
  judul: "What If: Bisakah MU Menang Lawan Prabowo?",
  musik: { src: "musik/latar-ceria.mp3", volume: 0.55 },
  tempoBaca: 1.2,
  adegan: [
    {
      id: "1-hook",
      naskah: "Sebelas pemain MU. Lawannya cuma satu: Pak Prabowo, 75 tahun.",
      visual: A1Hook,
      gerak: "dorong",
      suasana: "dingin",
      sfx: [{ src: "sfx/dum.mp3", kata: 3, volume: 0.6 }],
    },
    {
      id: "2-harga",
      naskah: "Di atas kertas, MU pasti menang. Harga skuadnya belasan triliun rupiah!",
      visual: A2Harga,
      gerak: "geser-kanan",
      suasana: "hangat",
      sfx: [{ src: "sfx/ketuk.mp3", kata: 6, volume: 0.9 }],
    },
    {
      id: "3-jenderal",
      naskah: "Tapi ingat. Pak Prabowo itu mantan jenderal. Hobinya naik kuda!",
      visual: A3Jenderal,
      gerak: "dorong",
      suasana: "hangat",
    },
    {
      id: "4-joget",
      naskah: "Peluit bunyi. Prabowo nggak lari... dia joget!",
      visual: A4Joget,
      gerak: "tarik",
      suasana: "netral",
      sfx: [
        { src: "sfx/peluit.mp3", kata: 0, volume: 0.6 },
        { src: "sfx/sorak.mp3", kata: 6, volume: 0.7 },
      ],
    },
    {
      id: "5-ikut-joget",
      naskah: "Bek MU bingung. Satu ikut joget. Lalu dua. Lalu... sebelas.",
      visual: A5IkutJoget,
      gerak: "geser-kiri",
      suasana: "hangat",
      sfx: [{ src: "sfx/sorak.mp3", kata: 9, volume: 0.6 }],
    },
    {
      id: "6-penalti",
      naskah: "Penalti buat MU! Kipernya? Bobby, kucing Pak Prabowo.",
      visual: A6Penalti,
      gerak: "dorong",
      suasana: "dingin",
      sfx: [{ src: "sfx/peluit.mp3", kata: 0, volume: 0.5 }],
    },
    {
      id: "7-melambung",
      naskah: "MU nendang... dan bolanya terbang ke tribun.",
      visual: A7Melambung,
      gerak: "naik",
      suasana: "dingin",
      sfx: [{ src: "sfx/boing.mp3", kata: 4, volume: 0.8 }],
    },
    {
      id: "8-gol",
      naskah: "Bobby tendang bolanya sekali. Gawang MU kosong. Gol!",
      visual: A8Gol,
      gerak: "tarik",
      suasana: "hangat",
      sfx: [
        { src: "sfx/ketuk.mp3", kata: 1, volume: 0.9 },
        { src: "sfx/sorak.mp3", kata: 7, volume: 0.9 },
      ],
    },
    {
      id: "9-wo",
      naskah: "Jadi, bisa nggak MU menang lawan Prabowo? Bisa... asal Pak Prabowo nggak datang.",
      visual: A9WO,
      gerak: "dorong",
      suasana: "netral",
      durasi: 6.2,
      sfx: [{ src: "sfx/peluit.mp3", kata: 8, volume: 0.5 }],
    },
  ],
};
