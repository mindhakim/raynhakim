import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { rand } from "../../MonsterShort";
import type { Episode, VisualProps } from "../tipe";
import {
  Bola,
  Gawang,
  LangitMalam,
  LatarCloseUp,
  Layar,
  PapanSkor,
  PemainMU,
  Stadion,
  pop,
} from "./MuVsPrabowo";

// ---------------------------------------------------------------------------
// Episode "MU vs Sempak Basah" — naskah: naskah/mu-vs-sempak-basah.md
// Gaya sama dengan GuaMonster / MuVsPrabowo. Pemain MU memakai PemainMU.
// ---------------------------------------------------------------------------

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const GARIS = "#2B2B2B";
const HIJAU_KIPER = "#2E8B57";

// ---------------------------------------------------------------------------
// Si Sempak Basah (kotak lokal 300x260, titik pijak di tengah bawah)
// ---------------------------------------------------------------------------

const Sempak: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly skala: number;
  readonly rot?: number;
  readonly mulut?: number;
  readonly lirik?: number;
  readonly senang?: boolean;
  readonly basah?: boolean;
  readonly seed?: number;
}> = ({ x, y, skala, rot = 0, mulut = 0, lirik = 0, senang = false, basah = true, seed = 0 }) => {
  const f = useCurrentFrame();
  const kedip = !senang && (f + 11 + seed) % 75 < 4 ? 0.1 : 1;
  const goyang = Math.sin(f * 0.12 + seed) * 2;
  const lx = lirik * 7;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot + goyang}) scale(${skala}) translate(-150 -250)`}>
      {/* Badan sempak */}
      <path
        d="M22 70 L278 70 L270 150 Q 205 162 172 240 L128 240 Q 95 162 30 150 Z"
        fill="#8EC9F0"
        stroke={GARIS}
        strokeWidth={7}
        strokeLinejoin="round"
      />
      {/* Motif polkadot */}
      {[
        [70, 110],
        [120, 95],
        [240, 115],
        [190, 100],
        [150, 200],
        [95, 140],
        [215, 150],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={9} fill="white" opacity={0.85} />
      ))}
      {/* Bercak basah */}
      {basah ? (
        <>
          <path d="M140 180 Q 120 210 150 236 Q 178 212 160 180 Z" fill="#5E9FCC" opacity={0.7} />
          <ellipse cx={240} cy={138} rx={22} ry={14} fill="#5E9FCC" opacity={0.55} />
          <ellipse cx={55} cy={130} rx={18} ry={12} fill="#5E9FCC" opacity={0.55} />
        </>
      ) : null}
      {/* Karet pinggang */}
      <rect x={14} y={42} width={272} height={36} rx={14} fill="#F5F5F5" stroke={GARIS} strokeWidth={7} />
      <path d="M40 60 H260" stroke="#C9C9C9" strokeWidth={5} strokeDasharray="12 10" />
      {/* Wajah (gaya mata besar Character) */}
      {senang ? (
        <>
          <path d="M98 128 Q 116 108 134 128" stroke={GARIS} strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d="M166 128 Q 184 108 202 128" stroke={GARIS} strokeWidth={7} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <g transform={`translate(0 122) scale(1 ${kedip}) translate(0 -122)`}>
          <ellipse cx={116} cy={122} rx={18} ry={22} fill="white" stroke={GARIS} strokeWidth={5} />
          <ellipse cx={184} cy={122} rx={18} ry={22} fill="white" stroke={GARIS} strokeWidth={5} />
          <circle cx={118 + lx} cy={127} r={10} fill={GARIS} />
          <circle cx={186 + lx} cy={127} r={10} fill={GARIS} />
          <circle cx={121 + lx} cy={122} r={3.5} fill="white" />
          <circle cx={189 + lx} cy={122} r={3.5} fill="white" />
        </g>
      )}
      <ellipse cx={88} cy={156} rx={16} ry={9} fill="#FF8A80" opacity={0.7} />
      <ellipse cx={212} cy={156} rx={16} ry={9} fill="#FF8A80" opacity={0.7} />
      {mulut > 0 ? (
        <ellipse cx={150} cy={162} rx={16 - mulut * 3} ry={5 + mulut * 13} fill="#8B1E1E" stroke={GARIS} strokeWidth={4} />
      ) : (
        <path d="M136 158 Q 150 170 164 158" stroke={GARIS} strokeWidth={5} fill="none" strokeLinecap="round" />
      )}
      {/* Tetesan air */}
      {basah
        ? [0, 1, 2].map((i) => {
            const t = (f + i * 13 + seed * 5) % 40;
            const dx = [138, 152, 165][i];
            return (
              <path
                key={i}
                d={`M${dx} ${242 + t * 2.2} q -7 12 0 17 q 7 -5 0 -17 Z`}
                fill="#9FD3F5"
                stroke="#4A8BB8"
                strokeWidth={2}
                opacity={interpolate(t, [0, 30, 40], [1, 1, 0])}
              />
            );
          })
        : null}
    </g>
  );
};

const Genangan: React.FC<{ readonly x: number; readonly y: number; readonly rx: number; readonly ry: number }> = ({ x, y, rx, ry }) => {
  const f = useCurrentFrame();
  const r = (f % 45) / 45;
  return (
    <g>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#5E9FCC" opacity={0.75} stroke="#3F7FAE" strokeWidth={4} />
      <ellipse cx={x - rx * 0.25} cy={y - ry * 0.25} rx={rx * 0.35} ry={ry * 0.25} fill="white" opacity={0.25} />
      <ellipse cx={x} cy={y} rx={rx * r * 0.8} ry={ry * r * 0.8} fill="none" stroke="white" strokeWidth={3} opacity={0.4 * (1 - r)} />
    </g>
  );
};

/** Cipratan air: butiran yang muncrat dari satu titik. */
const Ciprat: React.FC<{ readonly x: number; readonly y: number; readonly mulai: number; readonly s?: number }> = ({ x, y, mulai, s = 1 }) => {
  const f = useCurrentFrame() - mulai;
  if (f < 0 || f > 26) return null;
  return (
    <g>
      {new Array(12).fill(0).map((_, i) => {
        const a = Math.PI * (0.1 + 0.8 * rand(i + mulai)) + Math.PI;
        const v = (9 + rand(i + 7) * 9) * s;
        const px = x + Math.cos(a) * v * f;
        const py = y + Math.sin(a) * v * f + 0.9 * f * f * s;
        return <circle key={i} cx={px} cy={py} r={(7 + rand(i + 3) * 7) * s} fill="#9FD3F5" stroke="#4A8BB8" strokeWidth={2} opacity={1 - f / 26} />;
      })}
    </g>
  );
};

/** Pemain yang kepeleset: berputar ke belakang di titik kaki lalu tergeletak. */
const PemainJatuh: React.FC<{
  readonly x: number;
  readonly kakiY: number;
  readonly skala: number;
  readonly jatuhDi: number;
  readonly nomor?: number;
  readonly seed?: number;
  readonly baju?: string;
  readonly lariDari?: number;
}> = ({ x, kakiY, skala, jatuhDi, nomor, seed, baju, lariDari }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [jatuhDi, jatuhDi + 9], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const px = lariDari !== undefined ? interpolate(f, [0, jatuhDi], [lariDari, x], clamp) + p * 70 * skala : x + p * 70 * skala;
  const lari = f < jatuhDi ? Math.sin(f * 0.6 + (seed ?? 0)) * 25 : 0;
  return (
    <g transform={`rotate(${-95 * p} ${px} ${kakiY})`}>
      <PemainMU
        x={px}
        kakiY={kakiY}
        skala={skala}
        nomor={nomor}
        seed={seed}
        baju={baju}
        kaki={p > 0 ? 30 * p : lari}
        kiri={p > 0 ? 150 * p : 40}
        kanan={p > 0 ? -150 * p : -40}
        mulut={p > 0 ? 0.9 : 0.2}
      />
    </g>
  );
};

const GarisAngin: React.FC<{ readonly mulai: number }> = ({ mulai }) => {
  const f = useCurrentFrame() - mulai;
  if (f < 0) return null;
  return (
    <>
      {new Array(7).fill(0).map((_, i) => {
        const t = (f * 22 + i * 190) % 1500;
        const y = 760 + i * 95 + Math.sin(f * 0.2 + i) * 15;
        return (
          <path
            key={i}
            d={`M${t - 300} ${y} q 90 -30 180 0 t 180 0`}
            stroke="white"
            strokeWidth={8}
            fill="none"
            strokeLinecap="round"
            opacity={0.55}
          />
        );
      })}
    </>
  );
};

const Hujan: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <rect width={1080} height={1920} fill="#1A2440" opacity={0.25} />
      {new Array(70).fill(0).map((_, i) => {
        const x = (rand(i) * 1180 + f * 4) % 1180 - 50;
        const y = (rand(i + 50) * 1920 + f * 48) % 1920;
        return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 46} stroke="#BFD9F2" strokeWidth={4} opacity={0.6} strokeLinecap="round" />;
      })}
    </>
  );
};

/** Jemuran: dua tiang, tali melengkung, jepitan dan baju-baju. */
const Jemuran: React.FC<{
  readonly x0: number;
  readonly x1: number;
  readonly atas: number;
  readonly tanah: number;
  readonly topi?: boolean;
  readonly peluit?: boolean;
  readonly sempak?: React.ReactNode;
}> = ({ x0, x1, atas, tanah, topi, peluit, sempak }) => {
  const f = useCurrentFrame();
  const ayun = Math.sin(f * 0.15) * 6;
  const tengah = (x0 + x1) / 2;
  const tali = `M${x0} ${atas} Q ${tengah} ${atas + 70} ${x1} ${atas}`;
  const yTali = (x: number) => {
    const t = (x - x0) / (x1 - x0);
    return (1 - t) * (1 - t) * atas + 2 * (1 - t) * t * (atas + 70) + t * t * atas;
  };
  const xKaos = x0 + (x1 - x0) * 0.2;
  const xHanduk = x0 + (x1 - x0) * 0.45;
  return (
    <g>
      {[x0, x1].map((x) => (
        <g key={x}>
          <rect x={x - 12} y={atas - 30} width={24} height={tanah - atas + 30} rx={8} fill="#8D6E63" stroke={GARIS} strokeWidth={6} />
          <rect x={x - 40} y={atas - 40} width={80} height={20} rx={8} fill="#8D6E63" stroke={GARIS} strokeWidth={6} />
        </g>
      ))}
      <path d={tali} stroke="#EDE7DD" strokeWidth={6} fill="none" />
      {/* Kaos */}
      <g transform={`rotate(${ayun} ${xKaos} ${yTali(xKaos)})`}>
        <path
          d={`M${xKaos - 70} ${yTali(xKaos)} L${xKaos + 70} ${yTali(xKaos)} L${xKaos + 105} ${yTali(xKaos) + 50} L${xKaos + 70} ${yTali(xKaos) + 70} L${xKaos + 62} ${yTali(xKaos) + 190} L${xKaos - 62} ${yTali(xKaos) + 190} L${xKaos - 70} ${yTali(xKaos) + 70} L${xKaos - 105} ${yTali(xKaos) + 50} Z`}
          fill="#FFD54F"
          stroke={GARIS}
          strokeWidth={6}
          strokeLinejoin="round"
        />
      </g>
      {/* Handuk */}
      <g transform={`rotate(${-ayun * 0.6} ${xHanduk} ${yTali(xHanduk)})`}>
        <rect x={xHanduk - 55} y={yTali(xHanduk)} width={110} height={230} rx={8} fill="#E57373" stroke={GARIS} strokeWidth={6} />
        {[40, 80, 190].map((dy) => (
          <line key={dy} x1={xHanduk - 55} y1={yTali(xHanduk) + dy} x2={xHanduk + 55} y2={yTali(xHanduk) + dy} stroke="#FFF3E0" strokeWidth={8} />
        ))}
      </g>
      {/* Jepitan */}
      {[xKaos - 50, xKaos + 50, xHanduk - 35, xHanduk + 35].map((x) => (
        <rect key={x} x={x - 7} y={yTali(x) - 18} width={14} height={30} rx={4} fill="#4FC3F7" stroke={GARIS} strokeWidth={3} />
      ))}
      {sempak}
      {topi ? (
        <g transform={`translate(${x0} ${atas - 40})`}>
          <path d="M-46 0 Q -46 -60 0 -62 Q 46 -60 46 0 Z" fill="#D93A2B" stroke={GARIS} strokeWidth={6} />
          <path d="M20 -4 L 90 2 Q 92 12 24 10 Z" fill="#B71C1C" stroke={GARIS} strokeWidth={5} strokeLinejoin="round" />
        </g>
      ) : null}
      {peluit ? (
        <g>
          <path d={`M${x0 + 20} ${atas + 10} Q ${x0 + 60} ${atas + 150} ${x0 + 100} ${atas + 30}`} stroke="#EDE7DD" strokeWidth={4} fill="none" />
          <g transform={`translate(${x0 + 60} ${atas + 120}) rotate(${Math.sin(f * 0.2) * 12})`}>
            <rect x={-26} y={-14} width={52} height={28} rx={14} fill="#CFD8DC" stroke={GARIS} strokeWidth={5} />
            <rect x={20} y={-10} width={26} height={14} rx={4} fill="#CFD8DC" stroke={GARIS} strokeWidth={5} />
          </g>
        </g>
      ) : null}
    </g>
  );
};

// ---------------------------------------------------------------------------
// Adegan 1 — HOOK: lawan MU sebuah sempak basah
// ---------------------------------------------------------------------------

const Sorot: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <>
    <defs>
      <radialGradient id="sorot-sempak">
        <stop offset="0" stopColor="rgba(255,248,220,0.55)" />
        <stop offset="1" stopColor="rgba(255,248,220,0)" />
      </radialGradient>
    </defs>
    <path d={`M${x - 60} 0 L${x + 60} 0 L${x + 260} ${y + 60} L${x - 260} ${y + 60} Z`} fill="rgba(255,248,220,0.12)" />
    <ellipse cx={x} cy={y + 20} rx={300} ry={90} fill="url(#sorot-sempak)" />
  </>
);

const A1Hook: React.FC<VisualProps> = ({ kataFrame }) => {
  const f = useCurrentFrame();
  const k = kataFrame;
  if (f < k[9]) {
    return (
      <Layar>
        <Stadion heboh={0.6} />
        {[200, 400, 680, 880].map((x, i) => (
          <PemainMU key={i} x={x} kakiY={1100} skala={0.32} nomor={[7, 10, 8, 11][i]} seed={i + 1} bingung={f >= k[6]} />
        ))}
        <Sorot x={540} y={1300} />
        <Genangan x={540} y={1320} rx={150} ry={32} />
        <Sempak x={540} y={1310} skala={0.55} />
      </Layar>
    );
  }
  const g = f - k[9];
  return (
    <Layar>
      <LatarCloseUp />
      <Genangan x={540} y={1450} rx={520} ry={90} />
      <Sempak x={540} y={1430} skala={interpolate(g, [0, 8], [2.0, 2.3], { ...clamp, easing: ease })} lirik={Math.sin(g * 0.08)} />
    </Layar>
  );
};

// ---------------------------------------------------------------------------
// Adegan 2 — Jatuh dari jemuran tetangga, lalu sendirian di lapangan
// ---------------------------------------------------------------------------

const Atap: React.FC = () => (
  <>
    <LangitMalam />
    {/* Cahaya stadion di kejauhan */}
    <ellipse cx={950} cy={1050} rx={420} ry={260} fill="#FFE0B0" opacity={0.25} />
    <path d="M700 1100 Q 950 980 1200 1100 V1200 H700 Z" fill="#3B2350" />
    {[780, 1040].map((x) => (
      <g key={x}>
        <rect x={x - 5} y={930} width={10} height={140} fill="#2A1C3A" />
        <rect x={x - 40} y={905} width={80} height={34} rx={6} fill="#3A2A4D" />
        {[0, 1, 2].map((j) => (
          <circle key={j} cx={x - 24 + j * 24} cy={922} r={8} fill="#FFF3D6" />
        ))}
      </g>
    ))}
    {/* Rumah-rumah */}
    <path d="M0 1150 L 120 1060 L 240 1150 L 340 1080 L 460 1150 L 600 1070 L 720 1150 V1920 H0 Z" fill="#2B1B3D" />
    {[60, 200, 400, 560].map((x, i) => (
      <rect key={i} x={x} y={1180 + (i % 2) * 30} width={50} height={60} rx={6} fill="#FFD58A" opacity={0.7} />
    ))}
    {/* Atap tempat jemuran */}
    <path d="M0 1350 H1080 V1920 H0 Z" fill="#6D4C5E" />
    <path d="M0 1350 H1080" stroke="#4A3040" strokeWidth={10} />
    {new Array(12).fill(0).map((_, i) => (
      <line key={i} x1={i * 100} y1={1350} x2={i * 100 - 60} y2={1920} stroke="#5A3D4E" strokeWidth={6} />
    ))}
  </>
);

const A2Jemuran: React.FC<VisualProps> = ({ kataFrame }) => {
  const f = useCurrentFrame();
  const k = kataFrame;
  if (f < k[5]) {
    const lepas = k[1];
    const t = interpolate(f, [lepas, k[5]], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
    const sx = 700 + t * 520;
    const sy = 985 - Math.sin(t * Math.PI * 0.9) * 380 + t * 60;
    return (
      <Layar>
        <Atap />
        {f >= lepas ? <GarisAngin mulai={lepas - 6} /> : null}
        <Jemuran
          x0={110}
          x1={970}
          atas={820}
          tanah={1420}
          sempak={<Sempak x={sx} y={f < lepas ? 1010 : sy + 120} skala={0.7} rot={f < lepas ? Math.sin(f * 0.15) * 6 : t * 540} mulut={f >= lepas ? 0.8 : 0} />}
        />
      </Layar>
    );
  }
  const g = f - k[5];
  return (
    <Layar>
      <LatarCloseUp />
      <Genangan x={540} y={1440} rx={480} ry={80} />
      <Sempak x={540} y={1420} skala={2.2} lirik={Math.sin(g * 0.18) > 0 ? 1 : -1} />
    </Layar>
  );
};

// ---------------------------------------------------------------------------
// Adegan 3 — MU santai dan sombong
// ---------------------------------------------------------------------------

const A3Sombong: React.FC<VisualProps> = ({ kataFrame }) => {
  const f = useCurrentFrame();
  const k = kataFrame;
  const ketawa = (i: number) => (f >= k[2] ? Math.abs(Math.sin(f * 0.35 + i)) * 40 : 0);
  return (
    <Layar>
      <Stadion heboh={0.3} />
      <PemainMU x={230} kakiY={1400} skala={0.7} nomor={7} seed={1} kiri={30} kanan={-30} mulut={f >= k[2] ? 0.9 : 0} lompat={ketawa(0)} />
      <PemainMU x={500} kakiY={1440} skala={0.78} nomor={10} seed={2} kiri={20} kanan={f >= k[2] ? -95 : -20} mulut={f >= k[2] ? 0.9 : 0.3} lompat={ketawa(1) * 0.5} />
      <PemainMU x={760} kakiY={1390} skala={0.66} nomor={8} seed={4} kiri={160} kanan={-160} mulut={f >= k[5] ? 0.9 : 0} lompat={ketawa(2)} />
      <Genangan x={950} y={1520} rx={110} ry={24} />
      <Sempak x={950} y={1510} skala={0.45} lirik={-1} />
    </Layar>
  );
};

// ---------------------------------------------------------------------------
// Adegan 4 — Bek MU kepeleset air sempak
// ---------------------------------------------------------------------------

const A4Kepeleset: React.FC<VisualProps> = ({ kataFrame }) => {
  const f = useCurrentFrame();
  const k = kataFrame;
  return (
    <Layar>
      <Stadion heboh={f >= k[6] ? 1 : 0.4} />
      <Genangan x={640} y={1420} rx={300} ry={55} />
      <Sempak x={820} y={1400} skala={0.62} lirik={-1} mulut={f >= k[6] ? 0.5 : 0} />
      <PemainJatuh x={500} kakiY={1420} skala={0.62} jatuhDi={k[6]} nomor={5} seed={3} lariDari={-120} />
      <Ciprat x={540} y={1410} mulai={k[6] + 4} />
    </Layar>
  );
};

// ---------------------------------------------------------------------------
// Adegan 5 — Satu, dua, kiper ikut jatuh
// ---------------------------------------------------------------------------

const A5JatuhSemua: React.FC<VisualProps> = ({ kataFrame }) => {
  const f = useCurrentFrame();
  const k = kataFrame;
  const jatuh = [k[1], k[3], k[7]];
  return (
    <Layar>
      <Stadion heboh={1} />
      <Genangan x={540} y={1400} rx={560} ry={70} />
      <PemainJatuh x={200} kakiY={1390} skala={0.5} jatuhDi={jatuh[0]} nomor={2} seed={5} />
      <PemainJatuh x={480} kakiY={1410} skala={0.5} jatuhDi={jatuh[1]} nomor={6} seed={0} />
      <PemainJatuh x={760} kakiY={1390} skala={0.5} jatuhDi={jatuh[2]} nomor={1} seed={3} baju={HIJAU_KIPER} />
      {jatuh.map((j, i) => (
        <Ciprat key={i} x={[230, 510, 790][i]} y={1395} mulai={j + 5} s={0.8} />
      ))}
      <Sempak x={540} y={1600} skala={0.5} senang={f >= k[7]} lirik={Math.sin(f * 0.15)} />
    </Layar>
  );
};

// ---------------------------------------------------------------------------
// Adegan 6 — Angin bertiup, sempak terbang bawa bola, GOL
// ---------------------------------------------------------------------------

const A6Gol: React.FC<VisualProps> = ({ kataFrame }) => {
  const f = useCurrentFrame();
  const k = kataFrame;
  const t = interpolate(f, [k[3], k[7]], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const sx = 260 + t * 660;
  const sy = 1330 - Math.sin(t * Math.PI) * 480 - t * 150;
  const gol = f >= k[7];
  const getar = gol ? Math.sin((f - k[7]) * 1.4) * 12 * Math.exp(-(f - k[7]) / 12) : 0;
  return (
    <Layar>
      <Stadion garis="lebar" heboh={gol ? 1 : 0.4} />
      <Gawang x0={790} x1={1060} bawah={1240} tinggi={180} getar={getar} />
      <Genangan x={760} y={1290} rx={170} ry={34} />
      {/* Kiper MU masih tergeletak */}
      <g transform="rotate(-95 700 1290)">
        <PemainMU x={700} kakiY={1290} skala={0.32} nomor={1} seed={3} baju={HIJAU_KIPER} kiri={150} kanan={-150} kaki={30} mulut={0.8} />
      </g>
      {f >= k[1] ? <GarisAngin mulai={k[1]} /> : null}
      <Bola x={sx} y={sy + 40} r={30} rot={f * 15} />
      <Sempak x={sx} y={sy + 20} skala={0.55} rot={f >= k[3] && !gol ? Math.sin(f * 0.5) * 20 : 0} mulut={f >= k[3] ? 0.7 : 0} senang={gol} />
    </Layar>
  );
};

// ---------------------------------------------------------------------------
// Adegan 7 — MU nyerang 90 menit, nol tembakan tepat sasaran
// ---------------------------------------------------------------------------

const A7Nyerang: React.FC<VisualProps> = ({ kataFrame, durasi }) => {
  const f = useCurrentFrame();
  const k = kataFrame;
  const siklus = 22;
  const n = Math.floor(f / siklus);
  const t = (f % siklus) / siklus;
  const dariKiri = n % 2 === 0;
  const bx0 = dariKiri ? 300 : 780;
  const bx = bx0 + (540 - bx0) * t * 0.6 + (dariKiri ? -1 : 1) * t * 200 * rand(n);
  const by = 1520 - t * 1500;
  const pasrah = f >= k[8];
  return (
    <Layar>
      <Stadion garis="kotak" heboh={0.7} />
      <Gawang x0={170} x1={910} bawah={1200} tinggi={300} />
      <Genangan x={540} y={1215} rx={200} ry={36} />
      <Sempak x={540} y={1195} skala={0.8} senang lirik={0} />
      {f < durasi - 4 && by > -60 ? <Bola x={bx} y={by} r={44 * (1 - t * 0.6)} rot={f * 20} /> : null}
      <PemainMU
        x={300}
        kakiY={1640}
        skala={0.62}
        nomor={7}
        seed={1}
        kaki={dariKiri && t < 0.25 ? -45 : 10}
        kiri={pasrah ? 165 : 40}
        kanan={pasrah ? -165 : -40}
        mulut={pasrah ? 0.9 : 0.3}
      />
      <PemainMU
        x={790}
        kakiY={1640}
        skala={0.62}
        nomor={10}
        seed={2}
        kaki={!dariKiri && t < 0.25 ? -45 : 10}
        kiri={pasrah ? 165 : 40}
        kanan={pasrah ? -165 : -40}
        mulut={pasrah ? 0.9 : 0.3}
      />
    </Layar>
  );
};

// ---------------------------------------------------------------------------
// Adegan 8 — Skor akhir, hujan, sempak lompat-lompat
// ---------------------------------------------------------------------------

const A8Skor: React.FC<VisualProps> = ({ kataFrame }) => {
  const f = useCurrentFrame();
  const k = kataFrame;
  return (
    <Layar>
      <Stadion heboh={0.1} />
      <PapanSkor
        x={540}
        y={interpolate(f, [k[0], k[0] + 12], [-150, 620], { ...clamp, easing: Easing.out(Easing.back(1.6)) })}
        s={0.95}
        skor="0 - 1"
        lawan="SEMPAK"
      />
      {[190, 420, 650].map((x, i) => (
        <PemainMU key={i} x={x} kakiY={1360} skala={0.48} nomor={[7, 10, 8][i]} seed={i + 1} kiri={4} kanan={-4} />
      ))}
      <Hujan />
      <Genangan x={880} y={1350} rx={130} ry={28} />
      <Sempak x={880} y={1330 - Math.abs(Math.sin(f * 0.3)) * 90} skala={0.6} senang mulut={0.6} />
    </Layar>
  );
};

// ---------------------------------------------------------------------------
// Adegan 9 — PUNCHLINE: pelatih baru = jemuran tetangga
// ---------------------------------------------------------------------------

const RuangPers: React.FC = () => (
  <>
    <rect width={1080} height={1920} fill="#3A1F2E" />
    <rect x={60} y={360} width={960} height={900} rx={24} fill="#5B2238" stroke="#2A1020" strokeWidth={8} />
    {new Array(24).fill(0).map((_, i) => (
      <circle key={i} cx={150 + (i % 6) * 156} cy={450 + Math.floor(i / 6) * 200} r={34} fill="#7A3048" />
    ))}
    <rect x={0} y={1260} width={1080} height={660} fill="#2A1A22" />
  </>
);

const Meja: React.FC = () => (
  <>
    <rect x={80} y={1250} width={920} height={60} rx={10} fill="#8D6E63" stroke={GARIS} strokeWidth={7} />
    <rect x={110} y={1310} width={860} height={230} fill="#B71C1C" stroke={GARIS} strokeWidth={7} />
    {[400, 540, 680].map((x) => (
      <g key={x}>
        <rect x={x - 6} y={1170} width={12} height={80} fill="#333" />
        <ellipse cx={x} cy={1162} rx={22} ry={28} fill="#222" stroke={GARIS} strokeWidth={4} />
      </g>
    ))}
  </>
);

const A9Pelatih: React.FC<VisualProps> = ({ kataFrame }) => {
  const f = useCurrentFrame();
  const k = kataFrame;
  const muncul = pop(f, k[5], 12);
  const kilat = f >= k[5] && (f - k[5]) % 17 < 3;
  return (
    <Layar>
      <RuangPers />
      {muncul > 0 ? (
        <g transform={`translate(540 1250) scale(${muncul}) translate(-540 -1250)`}>
          <Jemuran
            x0={260}
            x1={820}
            atas={760}
            tanah={1250}
            topi
            peluit
            sempak={<Sempak x={720} y={1000} skala={0.45} basah={false} senang />}
          />
        </g>
      ) : (
        <g>
          {/* Kursi kosong */}
          <rect x={440} y={860} width={200} height={260} rx={30} fill="#1E1E1E" stroke={GARIS} strokeWidth={7} />
          <rect x={420} y={1100} width={240} height={50} rx={16} fill="#1E1E1E" stroke={GARIS} strokeWidth={7} />
        </g>
      )}
      <Meja />
      <PemainMU x={920} kakiY={1700} skala={0.6} nomor={10} seed={2} kanan={f >= k[5] ? -150 + Math.sin(f * 0.6) * 20 : -120} kiri={f >= k[5] ? 150 : 20} mulut={f >= k[5] ? 0.8 : 0.3} />
      {kilat ? <rect width={1080} height={1920} fill="white" opacity={0.55} /> : null}
    </Layar>
  );
};

// ---------------------------------------------------------------------------
// Data episode
// ---------------------------------------------------------------------------

export const muVsSempak: Episode = {
  judul: "MU vs Sempak Basah",
  musik: { src: "musik/latar-ceria.mp3", volume: 0.6 },
  tempoBaca: 1.2,
  adegan: [
    {
      id: "1-hook",
      naskah: "Final paling aneh sepanjang sejarah. Lawan MU malam ini... sebuah sempak basah.",
      visual: A1Hook,
      gerak: "dorong",
      suasana: "dingin",
      sfx: [{ src: "sfx/dum.mp3", kata: 9, volume: 0.7 }],
    },
    {
      id: "2-jemuran",
      naskah: "Sempaknya jatuh dari jemuran tetangga. Nggak punya kaki. Nggak punya tangan.",
      visual: A2Jemuran,
      gerak: "geser-kanan",
      suasana: "netral",
      sfx: [{ src: "sfx/angin.mp3", kata: 1, volume: 0.6 }],
    },
    {
      id: "3-sombong",
      naskah: "MU santai. \"Lawan kain doang? Menang sepuluh nol!\"",
      visual: A3Sombong,
      gerak: "tarik",
      suasana: "hangat",
    },
    {
      id: "4-kepeleset",
      naskah: "Peluit bunyi. Bek MU maju... lalu kepeleset air sempak.",
      visual: A4Kepeleset,
      gerak: "dorong",
      suasana: "netral",
      sfx: [
        { src: "sfx/peluit.mp3", kata: 0, volume: 0.6 },
        { src: "sfx/ciprat.mp3", kata: 6, volume: 0.9 },
      ],
    },
    {
      id: "5-jatuh",
      naskah: "Satu jatuh. Dua jatuh. Kiper MU ikut jatuh.",
      visual: A5JatuhSemua,
      gerak: "geser-kiri",
      suasana: "hangat",
      sfx: [
        { src: "sfx/ciprat.mp3", kata: 1, volume: 0.8 },
        { src: "sfx/ciprat.mp3", kata: 3, volume: 0.8 },
        { src: "sfx/boing.mp3", kata: 7, volume: 0.7 },
      ],
    },
    {
      id: "6-gol",
      naskah: "Lalu angin bertiup. Sempaknya terbang... masuk gawang. Gol!",
      visual: A6Gol,
      gerak: "tarik",
      suasana: "hangat",
      sfx: [
        { src: "sfx/angin.mp3", kata: 1, volume: 0.7 },
        { src: "sfx/sorak.mp3", kata: 7, volume: 0.9 },
      ],
    },
    {
      id: "7-nyerang",
      naskah: "MU nyerang sembilan puluh menit. Tembakan ke gawang: nol.",
      visual: A7Nyerang,
      gerak: "naik",
      suasana: "dingin",
      sfx: [{ src: "sfx/boing.mp3", kata: 8, volume: 0.7 }],
    },
    {
      id: "8-skor",
      naskah: "Skor akhir: MU nol, Sempak Basah satu.",
      visual: A8Skor,
      gerak: "dorong",
      suasana: "dingin",
      sfx: [{ src: "sfx/dum.mp3", kata: 0, volume: 0.7 }],
    },
    {
      id: "9-pelatih",
      naskah: "Besoknya, MU umumkan pelatih baru... jemuran tetangga.",
      visual: A9Pelatih,
      gerak: "dorong",
      suasana: "netral",
      durasi: 5.2,
      sfx: [
        { src: "sfx/peluit.mp3", kata: 5, volume: 0.5 },
        { src: "sfx/sorak.mp3", kata: 5, volume: 0.5 },
      ],
    },
  ],
};
