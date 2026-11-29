import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Character } from "../../Character";
import { ForegroundLeaves, Jungle, Monster, rand } from "../../MonsterShort";
import type { Episode, VisualProps } from "../tipe";

// ---------------------------------------------------------------------------
// Episode demo template CeritaShort: "Anak di Gua Monster".
// Struktur mengikuti rumus video referensi:
// hook di tengah ketegangan -> konteks -> ancaman -> twist -> resolusi -> punchline.
// ---------------------------------------------------------------------------

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.45, 0, 0.25, 1);

// ---------------------------------------------------------------------------
// Bantuan karakter
// ---------------------------------------------------------------------------

const ANAK_W = 420;
const ANAK_H = 620;

type AnakProps = {
  readonly x: number; // kiri kotak karakter
  readonly kakiY: number; // posisi telapak kaki
  readonly skala: number;
  readonly lengan?: number;
  readonly mulut?: number;
  readonly kaki?: number;
};

const Anak: React.FC<AnakProps> = ({ x, kakiY, skala, lengan = 0, mulut = 0, kaki = 0 }) => {
  const frame = useCurrentFrame();
  const blink = (frame + 23) % 84 < 5 ? 1 : 0;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: kakiY - ANAK_H,
        width: ANAK_W,
        height: ANAK_H,
        transformOrigin: `${ANAK_W / 2}px ${ANAK_H}px`,
        scale: String(skala),
      }}
    >
      <Character armAngle={lengan} mouthOpen={mulut} blink={blink} legSwing={kaki} />
    </div>
  );
};

/** Posisi tangan kanan anak di layar (untuk menempelkan barang/tali layangan). */
const tanganAnak = (p: AnakProps) => {
  const r = ((p.lengan ?? 0) * Math.PI) / 180;
  const lx = 300 + 4 * Math.cos(r) - 140 * Math.sin(r);
  const ly = 300 + 4 * Math.sin(r) + 140 * Math.cos(r);
  return {
    x: p.x + ANAK_W / 2 + (lx - ANAK_W / 2) * p.skala,
    y: p.kakiY + (ly - ANAK_H) * p.skala,
  };
};

/** Posisi tangan kanan monster di koordinat lokalnya (640 x 760). */
const tanganMonster = (a: number, s: number) => {
  const r = (a * Math.PI) / 180;
  const len = 300 * s;
  return { x: 530 - len * Math.sin(r), y: 470 + len * Math.cos(r) };
};

// ---------------------------------------------------------------------------
// Properti kecil
// ---------------------------------------------------------------------------

const PahaAyam: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number }> = ({
  x,
  y,
  s = 1,
  rot = -30,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={-55} rx={42} ry={58} fill="#B8611F" stroke="#5A2A08" strokeWidth={6} />
    <path d="M-30 -80 L 20 -20" stroke="#7A3B0E" strokeWidth={7} opacity={0.6} strokeLinecap="round" />
    <ellipse cx={-14} cy={-82} rx={14} ry={8} fill="white" opacity={0.35} />
    <rect x={-9} y={-2} width={18} height={50} rx={8} fill="#FFF8E1" stroke="#8D6E63" strokeWidth={4} />
    <circle cx={-10} cy={50} r={11} fill="#FFF8E1" stroke="#8D6E63" strokeWidth={4} />
    <circle cx={10} cy={50} r={11} fill="#FFF8E1" stroke="#8D6E63" strokeWidth={4} />
  </g>
);

const Sambal: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) => (
  <svg
    width={160}
    height={190}
    viewBox="0 0 160 190"
    style={{ position: "absolute", left: x - 80, top: y - 150, scale: String(s), transformOrigin: "80px 150px", overflow: "visible" }}
  >
    <rect x={30} y={8} width={100} height={30} rx={8} fill="#6D2C12" stroke="#2B1208" strokeWidth={6} />
    <rect x={14} y={34} width={132} height={146} rx={30} fill="#D32F2F" stroke="#2B1208" strokeWidth={6} />
    <rect x={24} y={44} width={20} height={110} rx={10} fill="white" opacity={0.3} />
    <rect x={20} y={88} width={120} height={46} rx={8} fill="#FFF8E1" stroke="#2B1208" strokeWidth={4} />
    <text x={80} y={121} textAnchor="middle" fontFamily='"Jost", sans-serif' fontWeight={800} fontSize={27} fill="#B71C1C">
      SAMBAL
    </text>
    <path d="M108 62 Q 128 70 120 100" stroke="#2E7D32" strokeWidth={6} fill="none" strokeLinecap="round" />
  </svg>
);

// ---------------------------------------------------------------------------
// Latar: dalam gua
// ---------------------------------------------------------------------------

const GuaDalam: React.FC<{ readonly cahaya: "celah" | "api" | "pintu" | "gelap" }> = ({ cahaya }) => {
  const frame = useCurrentFrame();
  const flick = 0.85 + Math.sin(frame * 0.7) * 0.08 + Math.sin(frame * 1.9) * 0.07;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#0B111B 0%, #1A2434 55%, #121925 100%)" }}>
      {cahaya === "pintu" ? (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(ellipse at 1010px 1020px, #FFFBEA 0px, #FFE08A 170px, rgba(255,190,90,0.45) 420px, rgba(0,0,0,0) 900px)",
          }}
        />
      ) : null}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        {/* Dinding belakang */}
        <path d="M0 300 Q 300 220 540 280 Q 800 200 1080 300 V1500 H0 Z" fill="#232E40" />
        {new Array(14).fill(0).map((_, i) => (
          <path
            key={i}
            d={`M${rand(i) * 1080} ${380 + rand(i + 30) * 900} q ${30 + rand(i + 5) * 60} ${-20 + rand(i + 8) * 40} ${80 + rand(i + 9) * 80} ${10}`}
            stroke="#18202E"
            strokeWidth={6}
            fill="none"
            strokeLinecap="round"
          />
        ))}
        {/* Langit-langit + stalaktit */}
        <path d="M0 0 H1080 V330 Q 900 260 760 320 Q 600 240 430 310 Q 230 250 0 330 Z" fill="#0E1520" />
        {[120, 260, 380, 560, 700, 880, 990].map((x, i) => (
          <path key={x} d={`M${x - 30} ${300 + (i % 2) * 12} L${x} ${390 + rand(i + 3) * 110} L${x + 30} ${300 + (i % 2) * 12} Z`} fill="#0E1520" />
        ))}
        {/* Pintu keluar terang */}
        {cahaya === "pintu" ? (
          <path d="M900 1420 Q 880 980 1000 860 Q 1060 820 1080 840 V1420 Z" fill="#FFF6D8" opacity={0.95} />
        ) : null}
        {/* Lantai */}
        <path d="M0 1380 Q 540 1320 1080 1390 V1920 H0 Z" fill="#1C2533" />
        <path d="M0 1560 Q 500 1500 1080 1580 V1920 H0 Z" fill="#151C28" />
        {/* Batu-batu lantai */}
        {[90, 330, 720, 960].map((x, i) => (
          <ellipse key={x} cx={x} cy={1450 + (i % 2) * 70} rx={70 + i * 8} ry={26} fill="#283346" />
        ))}
      </svg>
      {cahaya === "celah" ? (
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(200deg, rgba(190,225,255,0.0) 30%, rgba(190,225,255,0.28) 42%, rgba(190,225,255,0.0) 56%)",
            mixBlendMode: "screen",
          }}
        />
      ) : null}
      {cahaya === "api" ? (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 880px 1320px, rgba(255,150,50,0.75) 0px, rgba(255,110,40,0.3) 420px, rgba(0,0,0,0) 950px)",
            mixBlendMode: "screen",
            opacity: flick,
          }}
        />
      ) : null}
      {cahaya === "gelap" ? <AbsoluteFill style={{ backgroundColor: "rgba(0,0,0,0.78)" }} /> : null}
    </AbsoluteFill>
  );
};

const ApiUnggun: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) => {
  const frame = useCurrentFrame();
  const layers = [
    { c: "#E53935", w: 120, h: 230, k: 0 },
    { c: "#FB8C00", w: 95, h: 190, k: 1 },
    { c: "#FFD54F", w: 60, h: 130, k: 2 },
    { c: "#FFF8E1", w: 28, h: 70, k: 3 },
  ];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <rect x={-110} y={-20} width={220} height={34} rx={17} fill="#5D3A1A" transform="rotate(14)" />
        <rect x={-110} y={-20} width={220} height={34} rx={17} fill="#6D4421" transform="rotate(-14)" />
        {layers.map((l) => {
          const h = l.h * (1 + Math.sin(frame * 0.9 + l.k) * 0.08 + Math.sin(frame * 1.7 + l.k * 2) * 0.05);
          const lean = Math.sin(frame * 0.4 + l.k) * 14;
          return (
            <path
              key={l.k}
              d={`M ${-l.w / 2} 0 Q ${-l.w / 2} ${-h * 0.5} ${lean} ${-h} Q ${l.w / 2} ${-h * 0.5} ${l.w / 2} 0 Z`}
              fill={l.c}
            />
          );
        })}
        {new Array(8).fill(0).map((_, i) => {
          const t = (frame + i * 7) % 45;
          return (
            <circle key={i} cx={(rand(i) - 0.5) * 120 + Math.sin(t * 0.2 + i) * 15} cy={-60 - t * 6} r={4} fill="#FFCA28" opacity={1 - t / 45} />
          );
        })}
      </g>
    </svg>
  );
};

// ---------------------------------------------------------------------------
// Adegan 1 — HOOK: mengetuk dinding gua
// ---------------------------------------------------------------------------

const KETUKAN = [4, 5, 6]; // kata "Tok, tok, tok."

const A1Ketuk: React.FC<VisualProps> = ({ kataFrame }) => {
  const frame = useCurrentFrame();
  const hits = KETUKAN.map((i) => kataFrame[i]);
  let lengan = -85 + Math.sin(frame * 0.05) * 2;
  for (const h of hits) {
    const t = frame - h;
    if (t >= -6 && t <= 5) lengan = interpolate(t, [-6, -2, 0, 5], [-85, -66, -97, -85], clamp);
  }
  return (
    <AbsoluteFill>
      <GuaDalam cahaya="celah" />
      {/* Dinding batu tempat mengetuk */}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        <path d="M770 260 Q 740 700 790 1000 Q 760 1300 800 1620 L1080 1620 V260 Z" fill="#2E3A4F" stroke="#121924" strokeWidth={10} />
        <path d="M820 520 l 60 90 l -30 80 l 70 110 M860 1100 l 50 70 l -20 90" stroke="#161E2B" strokeWidth={8} fill="none" strokeLinecap="round" />
        {/* Debu jatuh tiap ketukan */}
        {hits.map((h, hi) => {
          const t = frame - h;
          if (t < 0 || t > 40) return null;
          return new Array(6).fill(0).map((_, i) => (
            <circle
              key={`${hi}-${i}`}
              cx={790 + rand(i + hi * 10) * 30}
              cy={1020 + t * (3 + rand(i + 4) * 4) + t * t * 0.08}
              r={4}
              fill="#9FB3C8"
              opacity={1 - t / 40}
            />
          ));
        })}
      </svg>
      <Anak x={270} kakiY={1500} skala={1.25} lengan={lengan} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Adegan 2 — KONTEKS: ngejar layangan sampai masuk gua
// ---------------------------------------------------------------------------

const A2Layangan: React.FC<VisualProps> = ({ durasi }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, durasi], [0, 1], clamp);
  const anak: AnakProps = {
    x: interpolate(p, [0, 1], [-60, 430]),
    kakiY: 1520 + Math.abs(Math.sin(frame * 0.25)) * -10,
    skala: 0.6,
    lengan: -150 + Math.sin(frame * 0.2) * 6,
    kaki: Math.sin(frame * 0.5) * 22,
    mulut: 0.3,
  };
  const tangan = tanganAnak(anak);
  const kx = interpolate(p, [0, 1], [360, 845], { ...clamp, easing: ease }) + Math.sin(frame * 0.12) * 25;
  const ky = interpolate(p, [0, 1], [560, 1190], { ...clamp, easing: Easing.in(Easing.quad) }) + Math.cos(frame * 0.15) * 18;
  const ks = interpolate(p, [0, 1], [1, 0.4]);
  return (
    <AbsoluteFill>
      <Jungle />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        <path d={`M${tangan.x} ${tangan.y} Q ${(tangan.x + kx) / 2} ${Math.max(tangan.y, ky) + 120} ${kx} ${ky + 60 * ks}`} stroke="#F5F5F5" strokeWidth={3} fill="none" opacity={0.8} />
        <g transform={`translate(${kx} ${ky}) rotate(${Math.sin(frame * 0.2) * 12}) scale(${ks})`}>
          <path d="M0 -90 L70 0 L0 90 L-70 0 Z" fill="#E53935" stroke="#3B0F0F" strokeWidth={7} />
          <path d="M0 -90 L0 90 M-70 0 L70 0" stroke="#FFD54F" strokeWidth={6} />
          <path d={`M0 90 q 30 50 -10 100 q -40 50 0 110`} stroke="#FFD54F" strokeWidth={6} fill="none" />
        </g>
      </svg>
      <Anak {...anak} />
      <ForegroundLeaves />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Adegan 3 — ANCAMAN: tiga mata hijau di kegelapan
// ---------------------------------------------------------------------------

const MATA = [
  { x: 540, y: 560, r: 60, kata: 4 },
  { x: 370, y: 650, r: 46, kata: 5 },
  { x: 710, y: 650, r: 46, kata: 6 },
];

const A3Mata: React.FC<VisualProps> = ({ kataFrame }) => {
  const frame = useCurrentFrame();
  const terakhir = kataFrame[6];
  const kaget = interpolate(frame, [terakhir, terakhir + 8], [0, 0.75], clamp);
  return (
    <AbsoluteFill>
      <GuaDalam cahaya="gelap" />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        <defs>
          <filter id="sinar" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation={16} result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {MATA.map((m, i) => {
          const buka = interpolate(frame, [kataFrame[m.kata] - 2, kataFrame[m.kata] + 5], [0, 1], {
            ...clamp,
            easing: Easing.out(Easing.back(2)),
          });
          const lirik = interpolate(frame, [terakhir + 10, terakhir + 20], [0, 0.4], clamp);
          return (
            <g key={i} filter="url(#sinar)" transform={`translate(0 ${m.y}) scale(1 ${buka}) translate(0 ${-m.y})`}>
              <circle cx={m.x} cy={m.y} r={m.r} fill="#C6FF00" opacity={0.95} />
              <ellipse cx={m.x + lirik * m.r * 0.3} cy={m.y + lirik * m.r * 0.5} rx={m.r * 0.22} ry={m.r * 0.6} fill="#0A1200" />
            </g>
          );
        })}
      </svg>
      {/* Pantulan cahaya hijau di wajah anak */}
      <Anak x={330} kakiY={1900} skala={1.5} mulut={kaget} />
      <AbsoluteFill
        style={{
          background: "radial-gradient(circle at 540px 600px, rgba(198,255,0,0.35) 0px, rgba(0,0,0,0) 700px)",
          mixBlendMode: "color-dodge",
          opacity: interpolate(frame, [kataFrame[4], kataFrame[6] + 5], [0, 1], clamp),
        }}
      />
      <AbsoluteFill style={{ background: "linear-gradient(rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)" }} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Adegan 4 — TWIST: monster lagi bakar ayam
// ---------------------------------------------------------------------------

const A4Twist: React.FC<VisualProps> = ({ kataFrame }) => {
  const frame = useCurrentFrame();
  const angkat = kataFrame[8];
  const a = interpolate(frame, [angkat - 4, angkat + 8], [10, -140], { ...clamp, easing: ease });
  const s = interpolate(frame, [angkat - 4, angkat + 8], [0.8, 1], clamp);
  const ketawa = frame > angkat ? 0.35 + 0.35 * Math.abs(Math.sin((frame - angkat) * 0.35)) : 0.1;
  const tangan = tanganMonster(a, s);
  return (
    <AbsoluteFill>
      <GuaDalam cahaya="api" />
      <ApiUnggun x={900} y={1420} s={0.8} />
      <Monster
        pose={{
          x: 110,
          y: 780,
          lenganKanan: { a, s },
          lenganKiri: -20 + Math.sin(frame * 0.1) * 4,
          mulut: ketawa,
          lirik: frame < angkat ? [-0.7, 0.2] : [0, 0.4],
          senang: frame > angkat,
          aksesoris: <PahaAyam x={tangan.x} y={tangan.y + 10} rot={a + 180} />,
        }}
      />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Adegan 5 — RESOLUSI: diantar pulang lewat jalan rahasia
// ---------------------------------------------------------------------------

const A5Pulang: React.FC<VisualProps> = ({ durasi }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, durasi], [0, 1], clamp);
  const anak: AnakProps = {
    x: interpolate(p, [0, 1], [60, 470]),
    kakiY: 1560 - Math.abs(Math.sin(frame * 0.25)) * 10,
    skala: 0.72,
    lengan: -25,
    kaki: Math.sin(frame * 0.5) * 22,
    mulut: 0.2 + 0.2 * Math.abs(Math.sin(frame * 0.3)),
  };
  const t = tanganAnak(anak);
  return (
    <AbsoluteFill>
      <GuaDalam cahaya="pintu" />
      <Monster
        pose={{
          x: interpolate(p, [0, 1], [-230, 180]),
          y: 640 - Math.abs(Math.sin(frame * 0.18)) * 14,
          skala: 0.8,
          lenganKanan: { a: 20 + Math.sin(frame * 0.18) * 10, s: 0.8 },
          lenganKiri: -10 - Math.sin(frame * 0.18) * 10,
          mulut: 0.1,
          lirik: [0.6, 0.6],
          senang: true,
        }}
      />
      <Anak {...anak} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        <PahaAyam x={t.x} y={t.y} s={0.6} rot={-150} />
      </svg>
      {/* Cahaya pinggir dari pintu keluar */}
      <AbsoluteFill
        style={{
          background: "linear-gradient(90deg, rgba(0,0,0,0) 40%, rgba(255,230,160,0.3) 100%)",
          mixBlendMode: "screen",
        }}
      />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Adegan 6 — PUNCHLINE: balik lagi bawa sambal
// ---------------------------------------------------------------------------

const A6Sambal: React.FC<VisualProps> = ({ kataFrame }) => {
  const frame = useCurrentFrame();
  const muncul = kataFrame[8];
  const lengan = interpolate(frame, [muncul - 8, muncul], [-20, -165], { ...clamp, easing: ease });
  const anak: AnakProps = { x: 170, kakiY: 1560, skala: 0.95, lengan, mulut: frame > muncul ? 0.6 : 0.15 };
  const t = tanganAnak(anak);
  const pop = interpolate(frame, [muncul - 6, muncul + 4], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2.5)) });
  const ketawa = frame > muncul + 4 ? 0.3 + 0.4 * Math.abs(Math.sin(frame * 0.4)) : 0;
  return (
    <AbsoluteFill>
      <Jungle />
      <Monster
        pose={{
          x: 520,
          y: 575,
          skala: 0.45,
          lenganKanan: { a: -120 + Math.sin(frame * 0.3) * 15, s: 0.9 },
          lenganKiri: -30,
          mulut: ketawa,
          lirik: [-0.8, 0.5],
          senang: frame > muncul + 4,
        }}
      />
      <Anak {...anak} />
      {pop > 0 ? <Sambal x={t.x + 30} y={t.y - 30} s={pop * 1.1} /> : null}
      <ForegroundLeaves />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Data episode
// ---------------------------------------------------------------------------

export const guaMonster: Episode = {
  judul: "Anak di Gua Monster",
  musik: { src: "musik/latar-misteri.mp3" },
  adegan: [
    {
      id: "1-hook",
      naskah: "[mysterious] Dia mengetuk dinding gua. Tok, tok, tok. Sudah tiga jam, nggak ada yang jawab.",
      visual: A1Ketuk,
      gerak: "dorong",
      suasana: "dingin",
      sfx: KETUKAN.map((k) => ({ src: "sfx/ketuk.mp3", kata: k, volume: 1 })),
    },
    {
      id: "2-konteks",
      naskah: "Anak ini nyasar waktu ngejar layangan putus... sampai masuk ke gua paling gelap di hutan.",
      visual: A2Layangan,
      gerak: "geser-kanan",
      suasana: "hangat",
    },
    {
      id: "3-ancaman",
      naskah: "[whispering] Lalu, dari dalam gelap... muncul tiga mata hijau.",
      visual: A3Mata,
      gerak: "dorong",
      suasana: "gelap",
      sfx: [{ src: "sfx/dum.mp3", kata: 4, volume: 1 }],
    },
    {
      id: "4-twist",
      naskah: "[excited] Ternyata itu monster penunggu gua. Dan dia lagi... bakar ayam!",
      visual: A4Twist,
      gerak: "tarik",
      suasana: "hangat",
    },
    {
      id: "5-resolusi",
      naskah: "Si monster kasih sepotong, terus nganterin dia pulang lewat jalan rahasia.",
      visual: A5Pulang,
      gerak: "geser-kanan",
      suasana: "netral",
    },
    {
      id: "6-punchline",
      naskah: "Besoknya, anak itu balik lagi ke gua. [laughs] Bawa sambal!",
      visual: A6Sambal,
      gerak: "dorong",
      suasana: "hangat",
      durasi: 4.6,
    },
  ],
};
