import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Arsiran, Bintik, CahayaTepi, Goresan, Kabut, SinarCahaya, SuarMatahari, acak, tinta } from "../../gaya/Gaya";
import { PALET } from "../../gaya/palet";
import type { Episode, VisualProps } from "../tipe";

// ---------------------------------------------------------------------------
// Demo kit "gaya buku cerita": Pak Darmo, nelayan tua (karakter orisinal).
// Semua ciri gaya referensi dipakai di sini: garis tinta tipis, warna datar,
// arsiran pendek, massa hitam bergores putih, kulit pink + hidung segitiga
// oranye, mata berkelopak berat, cahaya sinematik.
// ---------------------------------------------------------------------------

const P = PALET;

// ---------------------------------------------------------------------------
// Wajah Pak Darmo (close-up, koordinat 1080 x 1920)
// ---------------------------------------------------------------------------

const Mata: React.FC<{ readonly x: number; readonly y: number; readonly kedip: number; readonly lirik: number }> = ({
  x,
  y,
  kedip,
  lirik,
}) => {
  const turun = 14 + kedip * 22; // kelopak berat: menutup sebagian mata
  return (
    <g>
      <path d={`M${x - 48} ${y} Q ${x} ${y - 24} ${x + 48} ${y} Q ${x} ${y + 20} ${x - 48} ${y} Z`} fill="#F3EFE6" />
      <circle cx={x + lirik * 12} cy={y + 2} r={15} fill="#6B3B22" />
      <circle cx={x + lirik * 12} cy={y + 2} r={6.5} fill={P.tinta} />
      <circle cx={x + lirik * 12 + 5} cy={y - 3} r={2.5} fill="white" />
      {/* Kelopak atas berwarna kulit */}
      <path d={`M${x - 54} ${y - 34} H${x + 54} V${y - 30 + turun} Q ${x} ${y - 38 + turun} ${x - 54} ${y - 30 + turun} Z`} fill={P.kulit} />
      <path d={`M${x - 52} ${y - 28 + turun} Q ${x} ${y - 40 + turun} ${x + 52} ${y - 28 + turun}`} fill="none" {...tinta(6)} />
      <path d={`M${x - 48} ${y} Q ${x} ${y + 20} ${x + 48} ${y}`} fill="none" {...tinta(3)} />
      {/* Kantung mata */}
      <path d={`M${x - 36} ${y + 26} Q ${x} ${y + 40} ${x + 34} ${y + 24}`} fill="none" {...tinta(2.5)} />
    </g>
  );
};

const WajahDarmo: React.FC = () => {
  const frame = useCurrentFrame();
  const siklus = frame % 95;
  const kedip = siklus < 7 ? Math.sin((siklus / 7) * Math.PI) : 0;
  const lirik = Math.sin(frame * 0.02) * 0.6;
  const napas = Math.sin(frame * 0.08) * 4;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", translate: `0 ${napas}px` }}>
      <defs>
        <clipPath id="darmo-baju">
          <path d="M140 1920 L180 1450 Q300 1340 450 1330 L540 1420 L630 1330 Q780 1340 900 1450 L940 1920 Z" />
        </clipPath>
        <clipPath id="darmo-jenggot">
          <path d="M350 950 Q360 1100 420 1220 Q470 1340 540 1350 Q610 1340 660 1220 Q720 1100 730 950 Q700 1050 640 1060 Q590 1010 540 1015 Q490 1010 440 1060 Q380 1050 350 950 Z" />
        </clipPath>
        <clipPath id="darmo-topi">
          <path d="M360 640 Q380 430 540 410 Q700 430 720 640 Z M150 660 Q540 560 930 660 Q940 690 900 700 Q540 620 180 700 Q140 690 150 660 Z" />
        </clipPath>
      </defs>

      {/* Baju */}
      <path d="M140 1920 L180 1450 Q300 1340 450 1330 L540 1420 L630 1330 Q780 1340 900 1450 L940 1920 Z" fill={P.biruBaja} {...tinta(5)} />
      <Arsiran x={140} y={1330} w={800} h={590} jumlah={90} sudut={95} panjang={22} klip="darmo-baju" opacity={0.45} />
      <path d="M450 1330 L500 1520 M630 1330 L580 1520" fill="none" {...tinta(4)} />

      {/* Leher + telinga */}
      <path d="M455 1150 L455 1380 Q540 1420 625 1380 L625 1150 Z" fill={P.kulitBayang} {...tinta(4)} />
      <ellipse cx={347} cy={880} rx={34} ry={60} fill={P.kulit} {...tinta(4)} />
      <ellipse cx={733} cy={880} rx={34} ry={60} fill={P.kulit} {...tinta(4)} />
      <path d="M352 850 Q332 880 355 915 M728 850 Q748 880 725 915" fill="none" {...tinta(3)} />

      {/* Kepala */}
      <path d="M380 600 Q540 540 700 600 Q760 760 740 960 Q720 1180 540 1250 Q360 1180 340 960 Q320 760 380 600 Z" fill={P.kulit} {...tinta(5)} />
      {/* Pipi merah + bintik */}
      <ellipse cx={420} cy={935} rx={55} ry={32} fill={P.pipi} opacity={0.45} />
      <ellipse cx={660} cy={935} rx={55} ry={32} fill={P.pipi} opacity={0.45} />
      <Bintik x={380} y={905} w={90} h={55} jumlah={14} seed={2} />
      <Bintik x={620} y={905} w={90} h={55} jumlah={14} seed={9} />
      {/* Kerut dahi & mata */}
      <path d="M450 690 Q540 675 630 690 M470 718 Q540 706 610 718" fill="none" {...tinta(3)} />
      <path d="M372 815 l -22 -8 M372 832 l -24 4 M708 815 l 22 -8 M708 832 l 24 4" fill="none" {...tinta(3)} />

      {/* Mata + alis tebal */}
      <Mata x={440} y={835} kedip={kedip} lirik={lirik} />
      <Mata x={640} y={835} kedip={kedip} lirik={lirik} />
      <path d="M378 772 L505 752 L507 780 L382 798 Z" fill={P.tinta} />
      <path d="M702 772 L575 752 L573 780 L698 798 Z" fill={P.tinta} />

      {/* Jenggot hitam bergores putih */}
      <path d="M350 950 Q360 1100 420 1220 Q470 1340 540 1350 Q610 1340 660 1220 Q720 1100 730 950 Q700 1050 640 1060 Q590 1010 540 1015 Q490 1010 440 1060 Q380 1050 350 950 Z" fill={P.tinta} />
      <Goresan x={350} y={950} w={380} h={400} jumlah={70} klip="darmo-jenggot" />
      {/* Bibir bawah */}
      <ellipse cx={540} cy={1068} rx={38} ry={11} fill="#A3443A" {...tinta(3)} />
      {/* Kumis */}
      <path d="M430 1010 Q490 960 540 978 Q590 960 650 1010 Q600 1048 540 1028 Q480 1048 430 1010 Z" fill={P.tinta} />
      <Goresan x={430} y={965} w={220} h={70} jumlah={14} seed={11} panjang={18} />

      {/* Hidung segitiga oranye: ciri khas gaya */}
      <path d="M528 770 L602 965 Q560 985 498 972 Z" fill={P.hidung} {...tinta(4)} />
      <path d="M560 958 q 12 6 22 0" fill="none" {...tinta(2.5)} />

      {/* Keringat */}
      <path d="M700 735 q -10 18 0 26 q 10 -8 0 -26 Z" fill="#EAF6FF" {...tinta(2)} />

      {/* Topi jerami mustard berarsir */}
      <g transform="translate(540 650) scale(1.12) translate(-540 -610)">
      <path d="M360 640 Q380 430 540 410 Q700 430 720 640 Z" fill={P.mustard} {...tinta(5)} />
      <path d="M362 610 Q540 580 718 610 L720 640 Q540 615 360 640 Z" fill={P.kayu} />
      <path d="M150 660 Q540 560 930 660 Q940 690 900 700 Q540 620 180 700 Q140 690 150 660 Z" fill={P.mustard} {...tinta(5)} />
      <Arsiran x={150} y={410} w={790} h={300} jumlah={150} sudut={70} panjang={14} lebar={2.6} klip="darmo-topi" opacity={0.7} />
      <ellipse cx={470} cy={500} rx={16} ry={44} fill={P.tinta} transform="rotate(15 470 500)" />
      </g>
    </svg>
  );
};

// ---------------------------------------------------------------------------
// Adegan 1 — laut subuh, perahu kecil
// ---------------------------------------------------------------------------

const CAKRAWALA = 1150;

const A1Subuh: React.FC<VisualProps> = () => {
  const frame = useCurrentFrame();
  const goyang = Math.sin(frame * 0.07) * 6;
  const dayung = Math.sin(frame * 0.12) * 22;
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${P.langitPucat} 0px, ${P.langit} 380px, ${P.senja} 980px, #E8A08A ${CAKRAWALA}px, ${P.biruAbu} ${CAKRAWALA}px, ${P.navy} 1920px)`,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        {/* Awan datar bergaris tinta */}
        {[
          { x: 140 + frame * 0.2, y: 420, s: 1 },
          { x: 700 - frame * 0.15, y: 640, s: 0.7 },
        ].map((a, i) => (
          <path
            key={i}
            transform={`translate(${a.x} ${a.y}) scale(${a.s})`}
            d="M0 60 Q 10 10 70 20 Q 100 -20 160 10 Q 220 -10 250 40 Q 300 50 290 80 L 0 80 Z"
            fill="#F7DCCB"
            {...tinta(3.5)}
          />
        ))}
        {/* Matahari di cakrawala */}
        <circle cx={700} cy={CAKRAWALA} r={95} fill="#FFF3D9" />
        {/* Ombak: arsiran horizontal */}
        <Arsiran x={0} y={CAKRAWALA + 10} w={1080} h={770} jumlah={140} sudut={0} panjang={60} lebar={3} warna={P.biruAbu} opacity={0.8} seed={4} />
        {/* Pantulan matahari berkilau */}
        {new Array(16).fill(0).map((_, i) => {
          const y = CAKRAWALA + 14 + i * 28;
          const w = 120 - i * 4 + Math.sin(frame * 0.2 + i) * 20;
          return <rect key={i} x={700 - w / 2 + Math.sin(frame * 0.1 + i * 2) * 15} y={y} width={w} height={6} rx={3} fill="#FFE7C9" opacity={0.85 - i * 0.04} />;
        })}
        {/* Perahu + Pak Darmo kecil */}
        <g transform={`translate(${380 + frame * 0.6} ${1300 + goyang}) rotate(${goyang * 0.4})`}>
          <path d="M-170 0 Q 0 30 170 0 L 130 70 Q 0 90 -130 70 Z" fill={P.kayu} {...tinta(4)} />
          <path d="M-150 20 Q 0 45 150 20" fill="none" {...tinta(2.5)} />
          <rect x={-22} y={-110} width={44} height={110} rx={14} fill={P.biruBaja} {...tinta(4)} />
          <circle cx={0} cy={-135} r={26} fill={P.kulit} {...tinta(4)} />
          <path d="M-60 -150 Q 0 -175 60 -150 Q 0 -160 -60 -150 Z M-26 -150 Q 0 -200 26 -150 Z" fill={P.mustard} {...tinta(3.5)} />
          <path d={`M10 -70 L ${150} ${60 + dayung}`} {...tinta(6)} fill="none" />
          <path d={`M${150} ${60 + dayung} l 30 30`} stroke={P.kayu} strokeWidth={18} strokeLinecap="round" />
        </g>
        {/* Burung camar */}
        {[0, 1, 2].map((i) => {
          const x = 200 + i * 90 + frame * 1.2;
          const y = 760 + i * 30 + Math.sin(frame * 0.1 + i) * 10;
          const k = Math.sin(frame * 0.4 + i) * 10;
          return <path key={i} d={`M${x - 22} ${y - k} Q ${x - 10} ${y - 10} ${x} ${y} Q ${x + 10} ${y - 10} ${x + 22} ${y - k}`} fill="none" {...tinta(3.5)} />;
        })}
      </svg>
      <Kabut cakrawala={CAKRAWALA} warna="#FFE2C8" kuat={0.3} />
      <SinarCahaya x={700} y={CAKRAWALA} arah={250} sebar={140} jumlah={9} kuat={0.2} />
      <SuarMatahari x={700} y={CAKRAWALA - 20} besar={0.8} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Adegan 2 — close-up wajah
// ---------------------------------------------------------------------------

const A2Wajah: React.FC<VisualProps> = () => (
  <AbsoluteFill style={{ background: `linear-gradient(${P.langit} 0px, ${P.senja} 1000px, #E8A08A 1240px, ${P.biruBaja} 1240px)` }}>
    <SuarMatahari x={930} y={520} besar={0.9} />
    <CahayaTepi warna="#FFE2B0" kuat={1.2}>
      <WajahDarmo />
    </CahayaTepi>
    <SinarCahaya x={930} y={520} arah={150} sebar={60} jumlah={6} kuat={0.18} />
  </AbsoluteFill>
);

// ---------------------------------------------------------------------------
// Adegan 3 — bawah air, jaring berat & sesuatu yang menyala
// ---------------------------------------------------------------------------

const A3BawahAir: React.FC<VisualProps> = ({ kataFrame }) => {
  const frame = useCurrentFrame();
  const nyala = frame > kataFrame[9] ? Math.min(1, (frame - kataFrame[9]) / 15) : 0.15;
  const tarik = Math.sin(frame * 0.05) * 12;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(${P.tealAir} 0px, #2C6A66 900px, ${P.tealGelap} 1920px)` }}>
      <SinarCahaya x={620} y={-120} arah={98} sebar={45} jumlah={8} warna="#C9FFF3" kuat={0.4} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        {/* Ikan siluet */}
        {[0, 1, 2, 3].map((i) => {
          const x = ((frame * (2 + i * 0.6) + i * 300) % 1400) - 160;
          const y = 520 + i * 260 + Math.sin(frame * 0.05 + i) * 20;
          return (
            <path key={i} transform={`translate(${x} ${y}) scale(${0.7 + acak(i) * 0.5})`} d="M0 0 Q 50 -30 100 0 Q 50 30 0 0 Z M100 0 L130 -22 L130 22 Z" fill="#1E4F4C" {...tinta(3)} />
          );
        })}
        {/* Tali dari permukaan */}
        <path d={`M560 0 Q ${560 + tarik} 500 540 ${880 + tarik}`} fill="none" {...tinta(5)} />
        {/* Jaring yang menggantung berat */}
        <g transform={`translate(0 ${tarik})`}>
          <path d="M540 880 Q 300 1050 330 1300 Q 540 1420 750 1300 Q 780 1050 540 880 Z" fill="#2B5B57" opacity={0.6} {...tinta(4)} />
          {new Array(9).fill(0).map((_, i) => (
            <path key={`v${i}`} d={`M540 880 Q ${330 + i * 52} 1100 ${345 + i * 50} ${1310 + Math.sin(i) * 40}`} fill="none" {...tinta(2.5)} />
          ))}
          {new Array(6).fill(0).map((_, i) => (
            <path key={`h${i}`} d={`M${470 - i * 32} ${970 + i * 60} Q 540 ${1010 + i * 72} ${610 + i * 32} ${970 + i * 60}`} fill="none" {...tinta(2.5)} />
          ))}
          {/* Peti misterius */}
          <rect x={470} y={1170} width={140} height={100} rx={10} fill={P.kayu} {...tinta(4)} />
          <path d="M470 1205 H610 M540 1170 V1270" fill="none" stroke={P.mustard} strokeWidth={8} />
        </g>
        {/* Gelembung */}
        {new Array(14).fill(0).map((_, i) => {
          const t = (frame * 2 + i * 97) % 1900;
          return <circle key={i} cx={200 + acak(i) * 700 + Math.sin(t * 0.02 + i) * 15} cy={1900 - t} r={5 + acak(i + 3) * 9} fill="none" stroke={P.goresanPutih} strokeWidth={2.5} opacity={0.7} />;
        })}
      </svg>
      {/* Cahaya emas dari dalam peti */}
      <AbsoluteFill
        style={{
          mixBlendMode: "screen",
          opacity: nyala,
          background: "radial-gradient(circle at 540px 1220px, rgba(255,230,140,0.95) 0px, rgba(255,200,90,0.45) 140px, rgba(255,170,60,0.12) 420px, rgba(0,0,0,0) 700px)",
          translate: `0 ${tarik}px`,
        }}
      />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Data episode
// ---------------------------------------------------------------------------

export const pakDarmo: Episode = {
  judul: "Pak Darmo (demo gaya buku cerita)",
  musik: { src: "musik/latar-misteri.mp3" },
  adegan: [
    {
      id: "1-subuh",
      naskah: "Setiap subuh, Pak Darmo mendayung sendirian ke tengah laut.",
      visual: A1Subuh,
      gerak: "geser-kanan",
      gaya: "senja",
    },
    {
      id: "2-wajah",
      naskah: "Empat puluh tahun jadi nelayan. Tangannya kapalan, matanya nggak pernah ngantuk.",
      visual: A2Wajah,
      gerak: "dorong",
      gaya: "siang",
    },
    {
      id: "3-jaring",
      naskah: "Tapi pagi ini, jaringnya berat sekali... dan ada yang menyala di dalamnya.",
      visual: A3BawahAir,
      gerak: "naik",
      gaya: "bawahAir",
      sfx: [{ src: "sfx/dum.mp3", kata: 9, volume: 0.9 }],
    },
  ],
};
