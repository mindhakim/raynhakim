import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Character } from "../../Character";
import { rand } from "../../MonsterShort";
import type { Episode, VisualProps } from "../tipe";
import timingVO from "./MuVsPrabowo.timing.json";

// ---------------------------------------------------------------------------
// Episode "What If: Bisakah MU Menang Lawan Prabowo?"
// Naskah: naskah/what-if-mu-vs-prabowo.md
//
// Gaya mengikuti CeritaShort/GuaMonster: karakter kepala bulat bermata besar
// (pemain MU = komponen Character yang sama dengan anak kecil, beda baju),
// langit malam ungu-oranye, selang-seling shot lebar dan close-up, tanpa
// tempelan teks (cuma caption kuning dari template).
// Satire bola ringan: yang diledek performa MU. Logo klub asli tidak dipakai.
// ---------------------------------------------------------------------------

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const GARIS = "#2B2B2B";
const FONT = '"Jost", "Futura", sans-serif';
const MERAH = "#D93A2B";
const BIRU_KEMEJA = "#9CCBEA";

export const pop = (f: number, mulai: number, lama = 10) =>
  interpolate(f, [mulai, mulai + lama], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2.2)) });

export const Layar: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
      {children}
    </svg>
  </AbsoluteFill>
);

/** Tempatkan karakter 420x620 (telapak kaki di y=600) pada titik x, kakiY. */
export const Tempat: React.FC<{
  readonly x: number;
  readonly kakiY: number;
  readonly skala: number;
  readonly rot?: number;
  readonly children: React.ReactNode;
}> = ({ x, kakiY, skala, rot = 0, children }) => (
  <g transform={`translate(${x} ${kakiY}) rotate(${rot}) scale(${skala}) translate(-210 -600)`}>
    <ellipse cx={210} cy={598} rx={120} ry={18} fill="rgba(0,0,0,0.25)" />
    {children}
  </g>
);

export const Tanya: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly seed?: number }> = ({ x, y, s = 1, seed = 0 }) => {
  const f = useCurrentFrame();
  return (
    <text
      x={x}
      y={y + Math.sin(f * 0.22 + seed) * 8}
      textAnchor="middle"
      fontFamily={FONT}
      fontWeight={800}
      fontSize={130 * s}
      fill="#F2C51F"
      stroke={GARIS}
      strokeWidth={12 * s}
      paintOrder="stroke"
    >
      ?
    </text>
  );
};

// ---------------------------------------------------------------------------
// Pemain MU: karakter anak yang sama (Character), baju merah bernomor
// ---------------------------------------------------------------------------

const KULIT = ["#FFD3A5", "#C68642", "#8D5524", "#F1C27D", "#E0AC69", "#A0662F"];
const RAMBUT = ["#4E342E", "#1B1B1B", "#2B1B10", "#C89B3C", "#111111"];

type PemainP = {
  readonly x: number;
  readonly kakiY: number;
  readonly skala: number;
  readonly nomor?: number;
  readonly seed?: number;
  readonly kanan?: number; // sudut lengan kanan (negatif = ke luar)
  readonly kiri?: number; // sudut lengan kiri (positif = ke luar)
  readonly kaki?: number;
  readonly mulut?: number;
  readonly joget?: number; // frame sejak mulai joget
  readonly bingung?: boolean;
  readonly lompat?: number;
  readonly baju?: string; // warna baju (default merah MU)
};

export const PemainMU: React.FC<PemainP> = (p) => {
  const f = useCurrentFrame();
  const seed = p.seed ?? p.nomor ?? 0;
  let kanan = p.kanan ?? -18;
  let kiri = p.kiri ?? 18;
  let kaki = p.kaki ?? 0;
  let rot = 0;
  let naik = p.lompat ?? 0;
  let mulut = p.mulut ?? 0;
  if (p.joget !== undefined) {
    const s = Math.sin(p.joget * 0.42);
    kiri = -40 + 35 * s;
    kanan = 40 + 35 * s;
    kaki = s * 8;
    rot = s * 7;
    naik += Math.abs(s) * 16;
    mulut = 0.6;
  }
  return (
    <g transform={`translate(0 ${-naik * p.skala})`}>
      <Tempat x={p.x} kakiY={p.kakiY} skala={p.skala} rot={rot}>
        <Character
          armAngle={kanan}
          armLeft={kiri}
          legSwing={kaki}
          mouthOpen={mulut}
          blink={(f + seed * 19) % 88 < 4 ? 1 : 0}
          shirt={p.baju ?? MERAH}
          pants="#F5F5F5"
          skin={KULIT[seed % KULIT.length]}
          hair={RAMBUT[seed % RAMBUT.length]}
          number={p.nomor}
        />
        {p.bingung ? <Tanya x={210} y={10} seed={seed} /> : null}
      </Tempat>
    </g>
  );
};

// ---------------------------------------------------------------------------
// Pak Prabowo, digambar dengan proporsi dan gaya yang sama (kotak 420x620)
// ---------------------------------------------------------------------------

const KULIT_P = "#F2C29B";

type PrabowoP = {
  readonly x: number;
  readonly kakiY: number;
  readonly skala: number;
  readonly kanan?: number;
  readonly kiri?: number;
  readonly joget?: number;
  readonly hormat?: boolean;
  readonly mulut?: number;
  readonly senyumMata?: boolean;
  readonly lirik?: number; // -1 kiri, 1 kanan
};

const Prabowo: React.FC<PrabowoP> = (p) => {
  const f = useCurrentFrame();
  let kanan = p.kanan ?? -16;
  let kiri = p.kiri ?? 16;
  let rot = 0;
  let naik = 0;
  let kaki = 0;
  let mulut = p.mulut ?? 0;
  let senyumMata = p.senyumMata ?? false;
  if (p.joget !== undefined) {
    const s = Math.sin(p.joget * 0.38);
    kiri = -45 + 30 * s;
    kanan = 45 + 30 * s;
    rot = s * 6;
    naik = Math.abs(s) * 14;
    kaki = s * 6;
    mulut = 0.55;
    senyumMata = true;
  }
  const kedip = !senyumMata && (f + 7) % 96 < 4 ? 0.1 : 1;
  const lx = (p.lirik ?? 0) * 6;
  const lenganKanan = (
    <g transform={`rotate(${p.hormat ? 192 : kanan} 305 310)`}>
      <rect x={283} y={296} width={46} height={150} rx={23} fill={BIRU_KEMEJA} stroke={GARIS} strokeWidth={6} />
      <circle cx={306} cy={452} r={28} fill={KULIT_P} stroke={GARIS} strokeWidth={6} />
    </g>
  );
  return (
    <g transform={`translate(0 ${-naik * p.skala})`}>
      <Tempat x={p.x} kakiY={p.kakiY} skala={p.skala} rot={rot}>
        {/* Kaki: celana gelap */}
        <g transform={`rotate(${kaki} 175 450)`}>
          <rect x={140} y={430} width={60} height={145} rx={24} fill="#2B3445" stroke={GARIS} strokeWidth={6} />
          <ellipse cx={164} cy={582} rx={46} ry={20} fill={GARIS} />
        </g>
        <g transform={`rotate(${-kaki} 245 450)`}>
          <rect x={220} y={430} width={60} height={145} rx={24} fill="#2B3445" stroke={GARIS} strokeWidth={6} />
          <ellipse cx={256} cy={582} rx={46} ry={20} fill={GARIS} />
        </g>
        {/* Lengan kiri */}
        <g transform={`rotate(${kiri} 115 310)`}>
          <rect x={91} y={296} width={46} height={150} rx={23} fill={BIRU_KEMEJA} stroke={GARIS} strokeWidth={6} />
          <circle cx={114} cy={452} r={28} fill={KULIT_P} stroke={GARIS} strokeWidth={6} />
        </g>
        {/* Badan gempal, kemeja biru muda */}
        <rect x={96} y={268} width={228} height={205} rx={95} fill={BIRU_KEMEJA} stroke={GARIS} strokeWidth={6} />
        <path d="M150 300 Q 160 420 200 455" stroke="white" strokeWidth={10} opacity={0.35} fill="none" strokeLinecap="round" />
        {[318, 358, 398, 438].map((y) => (
          <circle key={y} cx={210} cy={y} r={7} fill="#EAF5FC" stroke="#5B89A6" strokeWidth={3} />
        ))}
        <path d="M172 276 L210 316 L196 270 Z" fill="#D8EDF9" stroke={GARIS} strokeWidth={5} strokeLinejoin="round" />
        <path d="M248 276 L210 316 L224 270 Z" fill="#D8EDF9" stroke={GARIS} strokeWidth={5} strokeLinejoin="round" />
        {/* Pin merah putih */}
        <rect x={252} y={318} width={30} height={10} fill="#E53935" stroke={GARIS} strokeWidth={2} />
        <rect x={252} y={328} width={30} height={10} fill="#FFFFFF" stroke={GARIS} strokeWidth={2} />
        {p.hormat ? null : lenganKanan}
        {/* Kepala */}
        <circle cx={80} cy={185} r={26} fill={KULIT_P} stroke={GARIS} strokeWidth={6} />
        <circle cx={340} cy={185} r={26} fill={KULIT_P} stroke={GARIS} strokeWidth={6} />
        <circle cx={210} cy={170} r={132} fill={KULIT_P} stroke={GARIS} strokeWidth={6} />
        {/* Rambut putih di samping */}
        <ellipse cx={92} cy={128} rx={22} ry={36} fill="#F1F1F1" stroke={GARIS} strokeWidth={5} />
        <ellipse cx={328} cy={128} rx={22} ry={36} fill="#F1F1F1" stroke={GARIS} strokeWidth={5} />
        {/* Peci */}
        <path d="M90 100 L102 18 Q 210 -4 318 18 L330 100 Q 210 80 90 100 Z" fill="#161616" stroke={GARIS} strokeWidth={6} strokeLinejoin="round" />
        <path d="M118 30 Q 210 14 302 30" stroke="#3C3C3C" strokeWidth={6} fill="none" />
        {/* Alis tebal */}
        <path d="M130 122 Q 162 102 196 116" stroke="#6E6E6E" strokeWidth={15} fill="none" strokeLinecap="round" />
        <path d="M224 116 Q 258 102 290 122" stroke="#6E6E6E" strokeWidth={15} fill="none" strokeLinecap="round" />
        {/* Mata (gaya Character) */}
        {senyumMata ? (
          <>
            <path d="M143 170 Q 165 146 187 170" stroke={GARIS} strokeWidth={8} fill="none" strokeLinecap="round" />
            <path d="M233 170 Q 255 146 277 170" stroke={GARIS} strokeWidth={8} fill="none" strokeLinecap="round" />
          </>
        ) : (
          <g transform={`translate(0 165) scale(1 ${kedip}) translate(0 -165)`}>
            <ellipse cx={165} cy={165} rx={20} ry={25} fill="white" stroke={GARIS} strokeWidth={5} />
            <ellipse cx={255} cy={165} rx={20} ry={25} fill="white" stroke={GARIS} strokeWidth={5} />
            <circle cx={168 + lx} cy={170} r={11} fill={GARIS} />
            <circle cx={258 + lx} cy={170} r={11} fill={GARIS} />
            <circle cx={172 + lx} cy={165} r={4} fill="white" />
            <circle cx={262 + lx} cy={165} r={4} fill="white" />
          </g>
        )}
        {/* Pipi, hidung, mulut */}
        <ellipse cx={128} cy={218} rx={24} ry={14} fill="#FF8A80" opacity={0.7} />
        <ellipse cx={292} cy={218} rx={24} ry={14} fill="#FF8A80" opacity={0.7} />
        <path d="M200 192 Q 210 206 220 192" stroke="#C08A63" strokeWidth={5} fill="none" strokeLinecap="round" />
        {mulut > 0 ? (
          <>
            <path
              d={`M168 230 Q 210 ${250 + mulut * 50} 252 230 Z`}
              fill="#8B1E1E"
              stroke={GARIS}
              strokeWidth={5}
              strokeLinejoin="round"
            />
            <ellipse cx={210} cy={240 + mulut * 18} rx={16} ry={6 + mulut * 6} fill="#FF6F91" />
          </>
        ) : (
          <path d="M172 232 Q 210 266 248 232" stroke={GARIS} strokeWidth={7} fill="none" strokeLinecap="round" />
        )}
        {p.hormat ? lenganKanan : null}
      </Tempat>
    </g>
  );
};

// ---------------------------------------------------------------------------
// Bobby, si kucing (kotak lokal 260x260, mata gaya Character)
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
  const kedip = menguap > 0.3 ? 0 : (frame + 31) % 80 < 4 ? 0.1 : 1;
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
      <path d="M74 66 L86 8 L124 42 Z" fill={ORANYE} stroke={GARIS} strokeWidth={6} strokeLinejoin="round" />
      <path d="M186 66 L174 8 L136 42 Z" fill={ORANYE} stroke={GARIS} strokeWidth={6} strokeLinejoin="round" />
      <path d="M88 52 L92 24 L110 42 Z" fill="#F7B6C2" />
      <path d="M172 52 L168 24 L150 42 Z" fill="#F7B6C2" />
      <circle cx={130} cy={90} r={62} fill={ORANYE} stroke={GARIS} strokeWidth={6} />
      <ellipse cx={130} cy={120} rx={40} ry={26} fill="white" />
      <path d="M112 36 L116 52 M130 32 L130 50 M148 36 L144 52" stroke="#C46F1C" strokeWidth={6} strokeLinecap="round" />
      {kedip === 0 ? (
        <>
          <path d="M96 86 Q 108 96 120 86" stroke={GARIS} strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M140 86 Q 152 96 164 86" stroke={GARIS} strokeWidth={5} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <g transform={`translate(0 84) scale(1 ${kedip}) translate(0 -84)`}>
          <ellipse cx={108} cy={84} rx={14} ry={17} fill="white" stroke={GARIS} strokeWidth={4} />
          <ellipse cx={152} cy={84} rx={14} ry={17} fill="white" stroke={GARIS} strokeWidth={4} />
          <circle cx={110} cy={88} r={8} fill={GARIS} />
          <circle cx={154} cy={88} r={8} fill={GARIS} />
          <circle cx={113} cy={84} r={3} fill="white" />
          <circle cx={157} cy={84} r={3} fill="white" />
        </g>
      )}
      <ellipse cx={100} cy={106} rx={10} ry={6} fill="#FF8A80" opacity={0.7} />
      <ellipse cx={160} cy={106} rx={10} ry={6} fill="#FF8A80" opacity={0.7} />
      <path d="M124 104 L136 104 L130 112 Z" fill="#E57373" stroke={GARIS} strokeWidth={3} strokeLinejoin="round" />
      {menguap > 0 ? (
        <ellipse cx={130} cy={128} rx={12 + menguap * 6} ry={4 + menguap * 16} fill="#8B1E1E" stroke={GARIS} strokeWidth={4} />
      ) : (
        <path d="M116 118 Q 123 126 130 116 Q 137 126 144 118" stroke={GARIS} strokeWidth={4} fill="none" strokeLinecap="round" />
      )}
      <path d="M90 114 L50 108 M90 122 L52 128 M170 114 L210 108 M170 122 L208 128" stroke={GARIS} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
};

// ---------------------------------------------------------------------------
// Properti: kuda, bola, gawang, papan skor, bintang, not musik, koin
// ---------------------------------------------------------------------------

const Kuda: React.FC<{ readonly x: number; readonly kakiY: number; readonly skala: number; readonly angguk: number }> = ({
  x,
  kakiY,
  skala,
  angguk,
}) => {
  const f = useCurrentFrame();
  const kedip = (f + 13) % 70 < 4 ? 0.1 : 1;
  return (
    <g transform={`translate(${x} ${kakiY}) scale(${skala}) translate(-260 -400)`}>
      <ellipse cx={250} cy={398} rx={200} ry={16} fill="rgba(0,0,0,0.25)" />
      <path d="M82 190 Q 20 230 50 330 Q 70 280 95 230 Z" fill="#3B2414" stroke={GARIS} strokeWidth={6} strokeLinejoin="round" />
      {[118, 170, 318, 370].map((lx) => (
        <g key={lx}>
          <rect x={lx} y={250} width={34} height={142} rx={14} fill="#7A4A1E" stroke={GARIS} strokeWidth={6} />
          <rect x={lx - 2} y={372} width={38} height={22} rx={6} fill="#2A1A10" stroke={GARIS} strokeWidth={5} />
        </g>
      ))}
      <ellipse cx={250} cy={225} rx={178} ry={90} fill="#9A5E2C" stroke={GARIS} strokeWidth={6} />
      <path d="M200 145 Q 250 130 300 145 L 305 210 Q 250 225 195 210 Z" fill="#E53935" stroke={GARIS} strokeWidth={5} />
      <path d="M198 180 Q 250 192 302 180 L 305 210 Q 250 225 195 210 Z" fill="#FAFAFA" stroke={GARIS} strokeWidth={5} />
      <g transform={`rotate(${angguk} 380 190)`}>
        <path d="M350 200 L 400 50 L 470 70 L 430 230 Z" fill="#9A5E2C" stroke={GARIS} strokeWidth={6} strokeLinejoin="round" />
        <path d="M398 52 Q 360 100 352 196 L 372 196 Q 380 110 420 58 Z" fill="#3B2414" />
        <ellipse cx={470} cy={84} rx={76} ry={42} transform="rotate(28 470 84)" fill="#9A5E2C" stroke={GARIS} strokeWidth={6} />
        <path d="M418 36 L 426 0 L 446 36 Z" fill="#9A5E2C" stroke={GARIS} strokeWidth={5} strokeLinejoin="round" />
        <g transform={`translate(0 64) scale(1 ${kedip}) translate(0 -64)`}>
          <ellipse cx={452} cy={64} rx={13} ry={16} fill="white" stroke={GARIS} strokeWidth={4} />
          <circle cx={455} cy={67} r={7} fill={GARIS} />
        </g>
        <circle cx={522} cy={114} r={6} fill={GARIS} />
      </g>
    </g>
  );
};

export const Bola: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly rot?: number }> = ({ x, y, r, rot = 0 }) => {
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

export const Gawang: React.FC<{ readonly x0: number; readonly x1: number; readonly bawah: number; readonly tinggi: number; readonly getar?: number }> = ({
  x0,
  x1,
  bawah,
  tinggi,
  getar = 0,
}) => {
  const atas = bawah - tinggi;
  const jarak = Math.max(18, tinggi / 11);
  const garis: React.ReactNode[] = [];
  for (let x = x0 + jarak; x < x1; x += jarak) {
    garis.push(<line key={`v${x}`} x1={x + getar} y1={atas} x2={x - getar} y2={bawah} stroke="rgba(255,255,255,0.35)" strokeWidth={2} />);
  }
  for (let y = atas + jarak; y < bawah; y += jarak) {
    garis.push(<line key={`h${y}`} x1={x0} y1={y + getar} x2={x1} y2={y + getar} stroke="rgba(255,255,255,0.35)" strokeWidth={2} />);
  }
  const t = Math.max(10, tinggi * 0.05);
  return (
    <g>
      <rect x={x0} y={atas} width={x1 - x0} height={tinggi} fill="rgba(20,10,30,0.45)" />
      {garis}
      <path d={`M${x0} ${bawah} V${atas} H${x1} V${bawah}`} stroke={GARIS} strokeWidth={t + 8} fill="none" strokeLinejoin="round" />
      <path d={`M${x0} ${bawah} V${atas} H${x1} V${bawah}`} stroke="#F4F1EA" strokeWidth={t} fill="none" strokeLinejoin="round" />
    </g>
  );
};

/** Papan skor stadion (benda di dalam adegan, bukan tempelan teks). */
export const PapanSkor: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s: number;
  readonly skor: string;
  readonly cap?: number;
  readonly lawan?: string;
}> = ({ x, y, s, skor, cap = 0, lawan = "PRABOWO" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-30} y={70} width={20} height={200} fill="#2A2238" />
    <rect x={10} y={70} width={20} height={200} fill="#2A2238" />
    <rect x={-400} y={-90} width={800} height={180} rx={20} fill="#15101F" stroke={GARIS} strokeWidth={8} />
    <rect x={-384} y={-74} width={768} height={148} rx={12} fill="#0B0814" />
    <text x={-300} y={26} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={76} fill="#FF6B5E">
      MU
    </text>
    <text x={-100} y={30} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={88} fill="#FFE9A8">
      {skor}
    </text>
    <text x={225} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={Math.min(64, 340 / (lawan.length * 0.66))} fill="#8FD3FF">
      {lawan}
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

const Bintang: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) => {
  const f = useCurrentFrame();
  if (s <= 0) return null;
  const d = new Array(10)
    .fill(0)
    .map((_, i) => {
      const a = (i * 36 - 90) * (Math.PI / 180);
      const r = i % 2 ? 24 : 58;
      return `${Math.cos(a) * r} ${Math.sin(a) * r}`;
    })
    .join(" L");
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(f * 0.1 + x) * 6})`}>
      <circle r={90} fill="rgba(255,213,79,0.25)" />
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
            x={x + (i % 2 ? 1 : -1) * (90 + t * 2.5)}
            y={y - t * 6}
            fontSize={74}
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

const Koin: React.FC<{ readonly mulai: number }> = ({ mulai }) => {
  const f = useCurrentFrame();
  return (
    <>
      {new Array(22).fill(0).map((_, i) => {
        const t = f - mulai - i * 2;
        if (t < 0) return null;
        const y = -80 + t * (22 + rand(i) * 10);
        if (y > 1500) return null;
        return (
          <g key={i} transform={`translate(${60 + rand(i + 4) * 960} ${y}) scale(${Math.cos(t * 0.3 + i)} 1)`}>
            <circle r={34} fill="#FFC928" stroke={GARIS} strokeWidth={5} />
            <circle r={22} fill="none" stroke="#D49A00" strokeWidth={4} />
          </g>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------------------
// Latar: stadion malam dengan palet langit yang sama seperti hutan monster
// ---------------------------------------------------------------------------

export const LangitMalam: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <defs>
        <linearGradient id="langit-mu" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1E1238" />
          <stop offset="0.16" stopColor="#4B2463" />
          <stop offset="0.36" stopColor="#C4566B" />
          <stop offset="0.48" stopColor="#F7A56A" />
        </linearGradient>
        <radialGradient id="sorot-mu">
          <stop offset="0" stopColor="rgba(255,244,214,0.9)" />
          <stop offset="0.3" stopColor="rgba(255,230,190,0.3)" />
          <stop offset="1" stopColor="rgba(255,220,180,0)" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#langit-mu)" />
      {new Array(30).fill(0).map((_, i) => (
        <circle
          key={i}
          cx={rand(i) * 1080}
          cy={rand(i + 50) * 420}
          r={1.5 + rand(i + 9) * 2.5}
          fill="white"
          opacity={0.4 + 0.5 * Math.abs(Math.sin(frame * 0.05 + i))}
        />
      ))}
      <circle cx={860} cy={250} r={70} fill="#FFF3D6" opacity={0.95} />
      <circle cx={838} cy={236} r={14} fill="#F1DDB5" />
      <circle cx={882} cy={272} r={10} fill="#F1DDB5" />
    </>
  );
};

export const Stadion: React.FC<{ readonly garis?: "tengah" | "kotak" | "lebar"; readonly heboh?: number; readonly kosong?: boolean }> = ({
  garis = "tengah",
  heboh = 0.3,
  kosong = false,
}) => {
  const frame = useCurrentFrame();
  const stripes = [];
  let y = 900;
  let h = 46;
  let i = 0;
  while (y < 1920) {
    stripes.push(<rect key={i} x={0} y={y} width={1080} height={h} fill={i % 2 ? "#2F4A2A" : "#36552F"} />);
    y += h;
    h *= 1.18;
    i++;
  }
  const putih = "rgba(244,241,234,0.55)";
  return (
    <>
      <LangitMalam />
      {/* Tribun: siluet ungu, penonton kepala-kepala kecil */}
      <path d="M0 560 Q 540 470 1080 560 V 900 H0 Z" fill="#3B2350" />
      <path d="M0 640 Q 540 560 1080 640 V 900 H0 Z" fill="#30203F" />
      {kosong
        ? null
        : new Array(220).fill(0).map((_, k) => {
            const baris = Math.floor(k / 28);
            const kolom = k % 28;
            const cx = kolom * 40 + 10 + (baris % 2) * 20 + rand(k) * 8;
            const cy = 610 + baris * 36 + rand(k + 9) * 6;
            const lompat = Math.max(0, Math.sin(frame * 0.35 + rand(k + 3) * 6.28)) * 9 * heboh;
            const merah = rand(k + 1) < 0.45;
            return (
              <g key={k} transform={`translate(${cx} ${cy - lompat})`}>
                <rect x={-12} y={8} width={24} height={22} rx={9} fill={merah ? "#A8323A" : "#5A3E6E"} />
                <circle r={11} fill={merah ? "#C98A6B" : "#8C6A86"} />
              </g>
            );
          })}
      {/* Lampu stadion */}
      {[90, 990].map((lx) => (
        <g key={lx}>
          <rect x={lx - 7} y={420} width={14} height={180} fill="#2A1C3A" />
          <rect x={lx - 70} y={380} width={140} height={56} rx={10} fill="#3A2A4D" stroke="#1A1028" strokeWidth={4} />
          {[0, 1, 2, 3].map((j) => (
            <circle key={j} cx={lx - 48 + j * 32} cy={408} r={11} fill="#FFF3D6" />
          ))}
          <circle cx={lx} cy={408} r={240} fill="url(#sorot-mu)" />
        </g>
      ))}
      <rect x={0} y={872} width={1080} height={36} fill="#5B2238" />
      {stripes}
      {garis === "tengah" ? (
        <>
          <line x1={0} y1={1230} x2={1080} y2={1230} stroke={putih} strokeWidth={9} />
          <ellipse cx={540} cy={1230} rx={330} ry={105} stroke={putih} strokeWidth={9} fill="none" />
        </>
      ) : garis === "kotak" ? (
        <>
          <line x1={0} y1={1200} x2={1080} y2={1200} stroke={putih} strokeWidth={9} />
          <path d="M240 1200 L 170 1330 H 910 L 840 1200" stroke={putih} strokeWidth={9} fill="none" />
          <ellipse cx={540} cy={1440} rx={16} ry={7} fill={putih} />
        </>
      ) : (
        <>
          <line x1={0} y1={1240} x2={1080} y2={1240} stroke={putih} strokeWidth={8} />
          <line x1={540} y1={920} x2={540} y2={1920} stroke={putih} strokeWidth={8} />
          <ellipse cx={540} cy={1240} rx={170} ry={78} stroke={putih} strokeWidth={8} fill="none" />
        </>
      )}
      {/* Kunang-kunang / debu cahaya seperti di hutan */}
      {new Array(10).fill(0).map((_, k) => (
        <circle
          key={`k${k}`}
          cx={(rand(k + 100) * 1080 + Math.sin(frame * 0.02 + k) * 50) % 1080}
          cy={700 + rand(k + 200) * 500 + Math.cos(frame * 0.03 + k * 2) * 30}
          r={4}
          fill="#F4FF81"
          opacity={0.25 + 0.5 * Math.abs(Math.sin(frame * 0.08 + k))}
        />
      ))}
    </>
  );
};

/** Latar close-up: langit malam + lampu stadion buram (bokeh). */
export const LatarCloseUp: React.FC<{ readonly warna?: string }> = ({ warna = "#36552F" }) => (
  <>
    <LangitMalam />
    {new Array(9).fill(0).map((_, k) => (
      <circle key={k} cx={rand(k + 40) * 1080} cy={420 + rand(k + 60) * 420} r={50 + rand(k + 80) * 70} fill="#FFE0B0" opacity={0.18} />
    ))}
    <path d="M0 980 Q 540 920 1080 980 V1920 H0 Z" fill={warna} />
  </>
);

// ---------------------------------------------------------------------------
// Adegan 1 — HOOK: 11 lawan 1 (lebar), lalu close-up Pak Prabowo
// ---------------------------------------------------------------------------

const BELAKANG = [130, 265, 400, 540, 680, 815, 950];
const DEPAN = [200, 400, 680, 880];
const NOMOR = [1, 2, 4, 5, 6, 7, 8, 10, 11, 17, 18];

const SebelasPemain: React.FC<{
  readonly muncul?: (i: number) => number;
  readonly joget?: (i: number) => number | undefined;
  readonly bingung?: (i: number) => boolean;
}> = ({ muncul = () => 1, joget = () => undefined, bingung = () => false }) => (
  <>
    {[
      ...BELAKANG.map((x) => ({ x, kakiY: 1080, skala: 0.3 })),
      ...DEPAN.map((x) => ({ x, kakiY: 1220, skala: 0.38 })),
    ].map((p, i) => {
      const s = muncul(i);
      return s > 0 ? (
        <PemainMU key={i} {...p} skala={p.skala * s} nomor={NOMOR[i]} seed={i} joget={joget(i)} bingung={bingung(i)} />
      ) : null;
    })}
  </>
);

const A1Hook: React.FC<VisualProps> = ({ kataFrame }) => {
  const f = useCurrentFrame();
  const k = kataFrame;
  if (f < k[4]) {
    const tiap = (k[4] - 6 - k[0]) / 11;
    return (
      <Layar>
        <Stadion heboh={0.4} />
        <SebelasPemain muncul={(i) => pop(f, k[0] + i * tiap, 8)} />
      </Layar>
    );
  }
  const g = f - k[4];
  const lambai = -150 + Math.sin(g * 0.35) * 25;
  return (
    <Layar>
      <LatarCloseUp />
      <Prabowo x={540} kakiY={2050} skala={2.4} kanan={g > 8 ? lambai : -16} senyumMata={f >= k[9]} mulut={f >= k[9] ? 0.35 : 0} />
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
  const pamer = Math.sin(f * 0.3) * 12;
  return (
    <Layar>
      <Stadion heboh={0.2} />
      <Koin mulai={k[6]} />
      <PemainMU x={235} kakiY={1440} skala={0.72} nomor={7} seed={1} kanan={-30 + pamer} kiri={30} />
      <PemainMU x={845} kakiY={1440} skala={0.72} nomor={8} seed={4} kanan={-30} kiri={30 - pamer} />
      <PemainMU x={540} kakiY={1480} skala={0.82} nomor={10} seed={2} kanan={-150 + pamer} mulut={f > k[6] ? 0.5 : 0} />
      <g transform={`translate(540 ${jatuh}) rotate(${Math.sin(f * 0.15) * 4})`}>
        <line x1={0} y1={-260} x2={0} y2={-110} stroke={GARIS} strokeWidth={6} />
        <path d="M-300 -110 H 260 L 330 0 L 260 110 H -300 Z" fill="#FFF3D6" stroke={GARIS} strokeWidth={8} strokeLinejoin="round" />
        <circle cx={250} cy={0} r={16} fill={GARIS} />
        <text x={-20} y={-30} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={46} fill="#6D4C41">
          HARGA SKUAD
        </text>
        <text x={-20} y={60} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={78} fill="#B71C1C">
          Rp 13 TRILIUN
        </text>
      </g>
    </Layar>
  );
};

// ---------------------------------------------------------------------------
// Adegan 3 — Belokan: close-up hormat + bintang, lalu lebar dengan kuda
// ---------------------------------------------------------------------------

const A3Jenderal: React.FC<VisualProps> = ({ kataFrame }) => {
  const f = useCurrentFrame();
  const k = kataFrame;
  if (f < k[7]) {
    const hormat = f >= k[5];
    return (
      <Layar>
        <LatarCloseUp />
        <Prabowo x={540} kakiY={2080} skala={2.3} hormat={hormat} />
        {[0, 1, 2, 3].map((i) => (
          <Bintang key={i} x={300 + i * 160} y={330 + (i === 1 || i === 2 ? -30 : 0)} s={pop(f, k[6] + i * 3, 9) * 0.9} />
        ))}
      </Layar>
    );
  }
  const g = f - k[9];
  const angguk = g > 0 ? Math.sin(g * 0.5) * 16 * Math.exp(-g / 30) : Math.sin(f * 0.08) * 2;
  return (
    <Layar>
      <Stadion heboh={0.2} />
      <Kuda x={380} kakiY={1360} skala={1.05} angguk={angguk} />
      <Prabowo x={800} kakiY={1420} skala={0.72} kanan={-150 + Math.sin(f * 0.3) * 15} senyumMata={g > 0} mulut={g > 0 ? 0.4 : 0} lirik={-1} />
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
      <PemainMU x={170} kakiY={1150} skala={0.36} nomor={9} seed={3} bingung={f >= k[3]} />
      <PemainMU x={910} kakiY={1150} skala={0.36} nomor={11} seed={5} bingung={f >= k[3]} />
      <Prabowo x={540} kakiY={1420} skala={0.85} joget={joget} lirik={f >= k[2] && f < k[6] ? 1 : 0} />
      <Bola x={760} y={1390} r={44} />
      {joget !== undefined ? <NotMusik x={540} y={820} mulai={k[6]} /> : null}
    </Layar>
  );
};

// ---------------------------------------------------------------------------
// Adegan 5 — Bek MU ikut joget satu per satu
// ---------------------------------------------------------------------------

const A5IkutJoget: React.FC<VisualProps> = ({ kataFrame }) => {
  const f = useCurrentFrame();
  const k = kataFrame;
  const mulai = (i: number) => (i === 7 ? k[3] : i === 10 ? k[7] : k[9] + (i % 7) * 2);
  return (
    <Layar>
      <Stadion heboh={1} />
      <SebelasPemain joget={(i) => (f >= mulai(i) ? f - mulai(i) + i * 3 : undefined)} bingung={(i) => f < mulai(i)} />
      <Prabowo x={540} kakiY={1460} skala={0.62} joget={f} />
      <NotMusik x={540} y={980} mulai={0} />
    </Layar>
  );
};

// ---------------------------------------------------------------------------
// Adegan 6 — Penalti (lebar), lalu close-up Bobby si kiper
// ---------------------------------------------------------------------------

const A6Penalti: React.FC<VisualProps> = ({ kataFrame }) => {
  const f = useCurrentFrame();
  const k = kataFrame;
  if (f < k[4]) {
    return (
      <Layar>
        <Stadion garis="kotak" heboh={0.6} />
        <Gawang x0={170} x1={910} bawah={1200} tinggi={300} />
        <Bola x={540} y={1430} r={48} />
      </Layar>
    );
  }
  const g = f - k[4];
  return (
    <Layar>
      <LatarCloseUp warna="#2F4A2A" />
      <Gawang x0={-200} x1={1280} bawah={1500} tinggi={760} />
      <Bobby
        x={540}
        kakiY={1480}
        skala={2.9 * interpolate(g, [0, 8], [0.85, 1], { ...clamp, easing: ease })}
        siaga
        goyang={Math.sin(f * 0.3) * 5}
      />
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
  const lari = interpolate(f, [0, tendang], [-80, 330], clamp);
  const ayun = interpolate(f, [tendang - 6, tendang, tendang + 8], [25, -55, -20], clamp);
  const t = interpolate(f, [tendang, tendang + 26], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const bx = 540 + t * 260;
  const by = 1430 - t * 1650 + t * t * 200;
  const br = 48 * (1 - t * 0.7);
  const uap = f > k[5] ? interpolate(f, [k[5], k[5] + 10, k[5] + 30, k[5] + 40], [0, 1, 1, 0], clamp) : 0;
  return (
    <Layar>
      <Stadion garis="kotak" heboh={0.6} />
      <Gawang x0={170} x1={910} bawah={1200} tinggi={300} />
      <Bobby x={540} kakiY={1195} skala={0.95} siaga={f < tendang + 20} menguap={uap} />
      {by > -100 ? <Bola x={bx} y={by} r={br} rot={f * 25} /> : null}
      <PemainMU
        x={lari}
        kakiY={1520}
        skala={0.62}
        nomor={7}
        seed={1}
        kaki={f < tendang - 6 ? Math.sin(f * 0.6) * 22 : ayun}
        kiri={50}
        kanan={-50}
        mulut={f > tendang + 10 ? 0.9 : 0}
      />
    </Layar>
  );
};

// ---------------------------------------------------------------------------
// Adegan 8 — Bobby tendang, gawang MU kosong, GOL
// ---------------------------------------------------------------------------

const A8Gol: React.FC<VisualProps> = ({ kataFrame }) => {
  const f = useCurrentFrame();
  const k = kataFrame;
  const t = interpolate(f, [k[1], k[8]], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const bx = 190 + t * 760;
  const by = 1250 - Math.sin(t * Math.PI) * 520 - t * 90;
  const gol = f >= k[8];
  const getar = gol ? Math.sin((f - k[8]) * 1.4) * 10 * Math.exp(-(f - k[8]) / 12) : 0;
  return (
    <Layar>
      <Stadion garis="lebar" heboh={gol ? 1 : 0.4} />
      {gol ? (
        <PapanSkor
          x={540}
          y={interpolate(f, [k[8], k[8] + 12], [-150, 560], { ...clamp, easing: Easing.out(Easing.back(1.6)) })}
          s={0.95}
          skor="0 - 1"
        />
      ) : null}
      <Gawang x0={20} x1={250} bawah={1240} tinggi={150} />
      <Gawang x0={830} x1={1060} bawah={1240} tinggi={150} getar={getar} />
      <Bobby x={150} kakiY={1300} skala={0.5} goyang={f >= k[1] && f < k[1] + 8 ? -12 : 0} />
      {[350, 450, 630, 730].map((x, i) => (
        <PemainMU key={i} x={x} kakiY={1170 + (i % 2) * 40} skala={0.26} nomor={NOMOR[i + 3]} seed={i + 3} joget={f + i * 7} />
      ))}
      <Prabowo x={540} kakiY={1490} skala={0.55} joget={f} />
      {!gol || f < k[8] + 6 ? <Bola x={bx} y={by} r={34} rot={f * 18} /> : <Bola x={950} y={1195} r={30} />}
    </Layar>
  );
};

// ---------------------------------------------------------------------------
// Adegan 9 — PUNCHLINE: close-up saling tatap, lalu menang WO
// ---------------------------------------------------------------------------

const A9WO: React.FC<VisualProps> = ({ kataFrame }) => {
  const f = useCurrentFrame();
  const k = kataFrame;
  const potong = k[9];
  if (f < potong) {
    return (
      <Layar>
        <LatarCloseUp />
        <PemainMU x={250} kakiY={1950} skala={1.55} nomor={10} seed={2} />
        <Prabowo x={830} kakiY={1950} skala={1.5} lirik={-1} />
        {f >= k[8] ? <Tanya x={540} y={620} s={1.4} /> : null}
      </Layar>
    );
  }
  const g = f - potong;
  const gulung = interpolate(g, [0, 90], [1200, -150], clamp);
  return (
    <Layar>
      <Stadion heboh={0.15} kosong />
      <PapanSkor
        x={540}
        y={interpolate(g, [0, 10], [-150, 620], { ...clamp, easing: Easing.out(Easing.back(1.6)) })}
        s={0.95}
        skor="3 - 0"
        cap={pop(f, k[13])}
      />
      {[260, 540, 820].map((x, i) => (
        <PemainMU
          key={i}
          x={x}
          kakiY={1400}
          skala={0.5}
          nomor={[7, 10, 8][i]}
          seed={i + 1}
          kiri={160 + Math.sin(g * 0.5 + i) * 15}
          kanan={-160 - Math.sin(g * 0.5 + i) * 15}
          lompat={Math.abs(Math.sin(g * 0.35 + i)) * 60}
          mulut={0.9}
        />
      ))}
      {/* Rumput kering menggelinding: lawannya nggak datang */}
      <g transform={`translate(${gulung} 1440) rotate(${-g * 9})`}>
        <circle r={60} fill="none" stroke="#A1887F" strokeWidth={8} strokeDasharray="20 14" />
        <circle r={38} fill="none" stroke="#8D6E63" strokeWidth={7} strokeDasharray="16 12" />
        <circle r={16} fill="none" stroke="#A1887F" strokeWidth={6} />
      </g>
    </Layar>
  );
};

// ---------------------------------------------------------------------------
// Data episode
// ---------------------------------------------------------------------------

export const muVsPrabowo: Episode = {
  judul: "What If: Bisakah MU Menang Lawan Prabowo?",
  musik: { src: "musik/latar-ceria.mp3", volume: 0.2 },
  // VO gratis (facebook/mms-tts-ind, lisensi NON-komersial): scripts/vo_gratis.py
  timing: timingVO,
  adegan: [
    {
      id: "1-hook",
      naskah: "Sebelas pemain Manchester United. Lawannya cuma satu: Pak Prabowo, 75 tahun.",
      vo: "vo/mu-prabowo/1.mp3",
      visual: A1Hook,
      gerak: "dorong",
      suasana: "dingin",
      sfx: [{ src: "sfx/dum.mp3", kata: 4, volume: 0.5 }],
    },
    {
      id: "2-harga",
      naskah: "Di atas kertas, mereka pasti menang. Harga skuadnya belasan triliun rupiah!",
      vo: "vo/mu-prabowo/2.mp3",
      visual: A2Harga,
      gerak: "geser-kanan",
      suasana: "hangat",
      sfx: [{ src: "sfx/ketuk.mp3", kata: 6, volume: 0.9 }],
    },
    {
      id: "3-jenderal",
      naskah: "Tapi ingat. Pak Prabowo itu mantan jenderal. Hobinya naik kuda!",
      vo: "vo/mu-prabowo/3.mp3",
      visual: A3Jenderal,
      gerak: "dorong",
      suasana: "hangat",
    },
    {
      id: "4-joget",
      naskah: "Peluit bunyi. Prabowo tidak lari... dia joget!",
      vo: "vo/mu-prabowo/4.mp3",
      visual: A4Joget,
      gerak: "tarik",
      suasana: "netral",
      sfx: [
        { src: "sfx/peluit.mp3", kata: 0, volume: 0.4 },
        { src: "sfx/sorak.mp3", kata: 6, volume: 0.45 },
      ],
    },
    {
      id: "5-ikut-joget",
      naskah: "Bek mereka bingung. Satu ikut joget. Lalu dua. Lalu... sebelas.",
      vo: "vo/mu-prabowo/5.mp3",
      visual: A5IkutJoget,
      gerak: "geser-kiri",
      suasana: "hangat",
      sfx: [{ src: "sfx/sorak.mp3", kata: 9, volume: 0.45 }],
    },
    {
      id: "6-penalti",
      naskah: "Lalu, penalti! Penjaga gawangnya? Bobi, kucing Pak Prabowo.",
      vo: "vo/mu-prabowo/6.mp3",
      visual: A6Penalti,
      gerak: "dorong",
      suasana: "dingin",
      sfx: [{ src: "sfx/peluit.mp3", kata: 1, volume: 0.4 }],
    },
    {
      id: "7-melambung",
      naskah: "Tendangan pertama... bolanya terbang ke tribun.",
      vo: "vo/mu-prabowo/7.mp3",
      visual: A7Melambung,
      gerak: "naik",
      suasana: "dingin",
      sfx: [{ src: "sfx/boing.mp3", kata: 3, volume: 0.6 }],
    },
    {
      id: "8-gol",
      naskah: "Bobi tendang bolanya sekali. Gawang mereka kosong. Dan... gol!",
      vo: "vo/mu-prabowo/8.mp3",
      visual: A8Gol,
      gerak: "tarik",
      suasana: "hangat",
      sfx: [
        { src: "sfx/ketuk.mp3", kata: 1, volume: 0.9 },
        { src: "sfx/sorak.mp3", kata: 8, volume: 0.6 },
      ],
    },
    {
      id: "9-wo",
      naskah: "Jadi, bisa tidak Manchester United menang lawan Prabowo? Bisa... asal Pak Prabowo tidak datang.",
      vo: "vo/mu-prabowo/9.mp3",
      visual: A9WO,
      gerak: "dorong",
      suasana: "netral",
      durasi: 8.3,
      sfx: [{ src: "sfx/peluit.mp3", kata: 9, volume: 0.4 }],
    },
  ],
};
