import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Arsiran, Bintik, CahayaTepi, Goresan, Kabut, SinarCahaya, SuarMatahari, acak, tinta } from "../../gaya/Gaya";
import { PALET } from "../../gaya/palet";
import { Latar, Lapis } from "../kamera";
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
// Adegan 1 — laut subuh, perahu kecil (4 lapis kedalaman)
// ---------------------------------------------------------------------------

const CAKRAWALA = 1150;
const SVG_LUAS = { position: "absolute", overflow: "visible" } as const;

const A1Subuh: React.FC<VisualProps> = () => {
  const frame = useCurrentFrame();
  const goyang = Math.sin(frame * 0.07) * 6;
  const dayung = Math.sin(frame * 0.12) * 22;
  const perahuX = 470 + frame * 0.5;
  return (
    <AbsoluteFill>
      {/* Lapis jauh: langit, awan, matahari */}
      <Lapis dalam={0.12}>
        <Latar warna={[["#6F9CBA", 0], [P.langit, 420], ["#F0B48E", 960], ["#E2876F", CAKRAWALA], [P.biruAbu, CAKRAWALA], [P.navy, 1920]]} />
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={SVG_LUAS}>
          {[
            { x: 60 + frame * 0.2, y: 420, s: 1.1 },
            { x: 720 - frame * 0.15, y: 640, s: 0.75 },
            { x: -260 + frame * 0.1, y: 760, s: 0.6 },
          ].map((a, i) => (
            <path
              key={i}
              transform={`translate(${a.x} ${a.y}) scale(${a.s})`}
              d="M0 60 Q 10 10 70 20 Q 100 -20 160 10 Q 220 -10 250 40 Q 300 50 290 80 L 0 80 Z"
              fill="#F7DCCB"
              {...tinta(3.5)}
            />
          ))}
          <circle cx={700} cy={CAKRAWALA} r={95} fill="#FFF3D9" />
        </svg>
      </Lapis>
      {/* Lapis tengah: laut + pantulan matahari */}
      <Lapis dalam={0.5}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={SVG_LUAS}>
          <rect x={-900} y={CAKRAWALA} width={2880} height={1800} fill={P.biruAbu} />
          <Arsiran x={-600} y={CAKRAWALA + 10} w={2280} h={900} jumlah={260} sudut={0} panjang={60} lebar={3} warna={P.navy} opacity={0.7} seed={4} />
          {new Array(16).fill(0).map((_, i) => {
            const y = CAKRAWALA + 14 + i * 28;
            const w = 120 - i * 4 + Math.sin(frame * 0.2 + i) * 20;
            return <rect key={i} x={700 - w / 2 + Math.sin(frame * 0.1 + i * 2) * 15} y={y} width={w} height={6} rx={3} fill="#FFE7C9" opacity={0.85 - i * 0.04} />;
          })}
        </svg>
        <Kabut cakrawala={CAKRAWALA} warna="#FFD2AE" kuat={0.22} />
      </Lapis>
      {/* Lapis subjek: perahu + camar */}
      <Lapis dalam={1}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={SVG_LUAS}>
          <g transform={`translate(${perahuX} ${1300 + goyang}) rotate(${goyang * 0.4})`}>
            <path d="M-170 0 Q 0 30 170 0 L 130 70 Q 0 90 -130 70 Z" fill={P.kayu} {...tinta(4)} />
            <path d="M-150 20 Q 0 45 150 20" fill="none" {...tinta(2.5)} />
            <rect x={-22} y={-110} width={44} height={110} rx={14} fill={P.biruBaja} {...tinta(4)} />
            <circle cx={0} cy={-135} r={26} fill={P.kulit} {...tinta(4)} />
            <path d="M-60 -150 Q 0 -175 60 -150 Q 0 -160 -60 -150 Z M-26 -150 Q 0 -200 26 -150 Z" fill={P.mustard} {...tinta(3.5)} />
            <path d={`M10 -70 L 150 ${60 + dayung}`} {...tinta(6)} fill="none" />
            <path d={`M150 ${60 + dayung} l 30 30`} stroke={P.kayu} strokeWidth={18} strokeLinecap="round" />
          </g>
          {[0, 1, 2].map((i) => {
            const x = 200 + i * 90 + frame * 1.2;
            const y = 760 + i * 30 + Math.sin(frame * 0.1 + i) * 10;
            const k = Math.sin(frame * 0.4 + i) * 10;
            return <path key={i} d={`M${x - 22} ${y - k} Q ${x - 10} ${y - 10} ${x} ${y} Q ${x + 10} ${y - 10} ${x + 22} ${y - k}`} fill="none" {...tinta(3.5)} />;
          })}
        </svg>
      </Lapis>
      {/* Lapis depan: ombak besar, kabur (depth of field) */}
      <Lapis dalam={1.8} kabur={5}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={SVG_LUAS}>
          <path
            d={`M-700 ${1700 + Math.sin(frame * 0.06) * 25} Q -200 ${1580 + Math.sin(frame * 0.05) * 30} 300 ${1690} Q 700 ${1780 + Math.cos(frame * 0.05) * 25} 1100 ${1650} Q 1500 ${1560} 1800 ${1680} V 3000 H -700 Z`}
            fill={P.navy}
            {...tinta(5)}
          />
          <Goresan x={-500} y={1640} w={2000} h={140} jumlah={50} panjang={40} opacity={0.5} />
        </svg>
      </Lapis>
      <SinarCahaya x={700} y={CAKRAWALA} arah={250} sebar={140} jumlah={9} kuat={0.2} />
      <SuarMatahari x={700} y={CAKRAWALA - 20} besar={0.55} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Adegan 2 — close-up wajah, latar kabur
// ---------------------------------------------------------------------------

const A2Wajah: React.FC<VisualProps> = () => (
  <AbsoluteFill>
    <Lapis dalam={0.15} kabur={7}>
      <Latar warna={[["#7FA6C0", 0], ["#EFA47E", 1000], ["#D9785F", 1240], [P.biruAbu, 1240], [P.navy, 1920]]} />
      <SuarMatahari x={930} y={520} besar={0.6} />
    </Lapis>
    <Lapis dalam={1}>
      <CahayaTepi warna="#FFE2B0" kuat={1.2}>
        <WajahDarmo />
      </CahayaTepi>
    </Lapis>
    <SinarCahaya x={930} y={520} arah={150} sebar={60} jumlah={6} kuat={0.18} />
  </AbsoluteFill>
);

// ---------------------------------------------------------------------------
// Adegan 3 — bawah air: kamera turun mengikuti tali ke peti yang menyala
// ---------------------------------------------------------------------------

const A3BawahAir: React.FC<VisualProps> = ({ kataFrame }) => {
  const frame = useCurrentFrame();
  const nyala = frame > kataFrame[9] ? Math.min(1, (frame - kataFrame[9]) / 15) : 0.15;
  const tarik = Math.sin(frame * 0.05) * 12;
  return (
    <AbsoluteFill>
      <Lapis dalam={0.2}>
        <Latar warna={[[P.tealAir, 0], ["#2C6A66", 900], [P.tealGelap, 1920], ["#0C2224", 2600]]} />
        <SinarCahaya x={620} y={-120} arah={98} sebar={45} jumlah={8} warna="#C9FFF3" kuat={0.4} />
      </Lapis>
      {/* Ikan jauh, agak kabur */}
      <Lapis dalam={0.6} kabur={2.5}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={SVG_LUAS}>
          {[0, 1, 2, 3, 4].map((i) => {
            const x = ((frame * (2 + i * 0.6) + i * 300) % 1800) - 400;
            const y = 420 + i * 240 + Math.sin(frame * 0.05 + i) * 20;
            return (
              <path key={i} transform={`translate(${x} ${y}) scale(${0.6 + acak(i) * 0.4})`} d="M0 0 Q 50 -30 100 0 Q 50 30 0 0 Z M100 0 L130 -22 L130 22 Z" fill="#1E4F4C" {...tinta(3)} />
            );
          })}
        </svg>
      </Lapis>
      {/* Subjek: tali, jaring, peti */}
      <Lapis dalam={1}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={SVG_LUAS}>
          <path d={`M560 -800 Q ${560 + tarik} 400 540 ${880 + tarik}`} fill="none" {...tinta(5)} />
          <g transform={`translate(0 ${tarik})`}>
            <path d="M540 880 Q 300 1050 330 1300 Q 540 1420 750 1300 Q 780 1050 540 880 Z" fill="#2B5B57" opacity={0.6} {...tinta(4)} />
            {new Array(9).fill(0).map((_, i) => (
              <path key={`v${i}`} d={`M540 880 Q ${330 + i * 52} 1100 ${345 + i * 50} ${1310 + Math.sin(i) * 40}`} fill="none" {...tinta(2.5)} />
            ))}
            {new Array(6).fill(0).map((_, i) => (
              <path key={`h${i}`} d={`M${470 - i * 32} ${970 + i * 60} Q 540 ${1010 + i * 72} ${610 + i * 32} ${970 + i * 60}`} fill="none" {...tinta(2.5)} />
            ))}
            <rect x={470} y={1170} width={140} height={100} rx={10} fill={P.kayu} {...tinta(4)} />
            <path d="M470 1205 H610 M540 1170 V1270" fill="none" stroke={P.mustard} strokeWidth={8} />
          </g>
        </svg>
        <AbsoluteFill
          style={{
            mixBlendMode: "screen",
            opacity: nyala,
            background:
              "radial-gradient(circle at 540px 1220px, rgba(255,230,140,0.95) 0px, rgba(255,200,90,0.45) 140px, rgba(255,170,60,0.12) 420px, rgba(0,0,0,0) 700px)",
            translate: `0 ${tarik}px`,
          }}
        />
      </Lapis>
      {/* Depan: gelembung besar & rumput laut, kabur */}
      <Lapis dalam={1.7} kabur={4}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={SVG_LUAS}>
          {new Array(10).fill(0).map((_, i) => {
            const t = (frame * 3 + i * 211) % 2400;
            return <circle key={i} cx={-100 + acak(i) * 1300 + Math.sin(t * 0.02 + i) * 20} cy={2100 - t} r={14 + acak(i + 3) * 18} fill="none" stroke={P.goresanPutih} strokeWidth={4} opacity={0.75} />;
          })}
          {[-60, 1140].map((x, i) => (
            <path
              key={x}
              d={`M${x} 2300 Q ${x + (i ? -120 : 120) + Math.sin(frame * 0.05) * 30} 1700 ${x + (i ? -40 : 40)} 1100 Q ${x + (i ? 60 : -60)} 1500 ${x} 2300 Z`}
              fill="#0E2E2E"
              {...tinta(4)}
            />
          ))}
        </svg>
      </Lapis>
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
      // Shot lebar: dolly masuk + geser samping (parallax)
      gerak: { dari: { zoom: 1.1, x: -150, y: 80 }, ke: { zoom: 1.6, x: 60, y: 0 }, kurva: "keluar" },
      fokus: [500, 1230],
      // "mendayung": potong ke shot dekat perahu, kamera ikut menyamping lalu terbang masuk
      shot: [{ kata: 4, gerak: { dari: { zoom: 2.4, x: -90, y: 20, putar: -2 }, ke: { zoom: 3.4, x: 70, y: -10, putar: 1 }, kurva: "masuk" }, fokus: [560, 1180] }],
      gaya: "senja",
    },
    {
      id: "2-wajah",
      naskah: "Empat puluh tahun jadi nelayan. Tangannya kapalan, matanya nggak pernah ngantuk.",
      visual: A2Wajah,
      gerak: { dari: { zoom: 1.5, x: 40, y: 60, putar: -2 }, ke: { zoom: 1.12, x: -20, y: 0, putar: 0.5 }, kurva: "keluar" },
      fokus: [540, 860],
      // "matanya": potong ke close-up mata
      shot: [{ kata: 7, gerak: { dari: { zoom: 2.3, x: -40, y: 0 }, ke: { zoom: 2.75, x: 20, y: -5 }, kurva: "keluar" }, fokus: [540, 830] }],
      gaya: "siang",
    },
    {
      id: "3-jaring",
      naskah: "Tapi pagi ini, jaringnya berat sekali... dan ada yang menyala di dalamnya.",
      visual: A3BawahAir,
      // Kamera turun mengikuti tali lalu mendekat ke peti
      gerak: { dari: { zoom: 1.2, x: 60, y: -520 }, ke: { zoom: 1.5, x: -40, y: 0 }, kurva: "keluar" },
      fokus: [540, 1220],
      // "dan ada yang": dolly kuat ke peti yang menyala
      shot: [{ kata: 6, gerak: { dari: { zoom: 1.7, x: -80, y: 30, putar: 1.5 }, ke: { zoom: 3.0, x: 0, y: 10, putar: -0.5 }, kurva: "halus" } }],
      gaya: "bawahAir",
      sfx: [{ src: "sfx/dum.mp3", kata: 9, volume: 0.9 }],
    },
  ],
};
