import type { Adegan, Episode, Kata } from "./tipe";

// Angka-angka ini diambil dari video referensi.
const MULAI = 0.15; // detik sebelum narasi mulai di tiap adegan
const JEDA_AKHIR = 0.45; // napas setelah kalimat terakhir sebelum potong adegan
const MAKS_KATA = 3; // caption maksimal 3 kata per potong
const MAKS_HURUF = 16;

/** Buang tag emosi ElevenLabs ([excited], [laughs], ...) dari teks caption. */
export const bersihkan = (naskah: string) =>
  naskah
    .replace(/\[[^\]]*\]\s*/g, "")
    .replace(/\s+/g, " ")
    .trim();

const huruf = (w: string) => w.replace(/[^\p{L}\p{N}]/gu, "").length;

const jedaSetelah = (w: string) =>
  /(\.\.\.|…)$/.test(w) ? 0.45 : /[.!?]$/.test(w) ? 0.35 : /[,;:]$/.test(w) ? 0.18 : 0;

/** Perkiraan waktu tiap kata (~165 kata/menit seperti referensi) kalau belum ada VO. */
const kiraKata = (kata: string[], mulai: number, tempo = 1): Kata[] => {
  let t = mulai;
  return kata.map((w) => {
    const d = (0.08 + huruf(w) * 0.05) / tempo;
    const k = { w, s: t, e: t + d };
    t += d + jedaSetelah(w) / tempo;
    return k;
  });
};

export type Potongan = { readonly teks: string; readonly dari: number; readonly sampai: number };

export type JadwalAdegan = {
  readonly adegan: Adegan;
  readonly dari: number;
  readonly durasi: number;
  readonly kataFrame: number[];
  readonly potongan: Potongan[];
};

const jadwalSatu = (a: Adegan, ep: Episode, fps: number) => {
  const kata = bersihkan(a.naskah).split(" ");
  const tv = a.vo ? ep.timing?.[a.vo] : undefined;

  let waktu: Kata[];
  let akhir: number;
  if (tv) {
    akhir = MULAI + tv.durasi + JEDA_AKHIR;
    if (tv.kata && tv.kata.length === kata.length) {
      waktu = tv.kata.map((k, i) => ({ w: kata[i], s: MULAI + k.s, e: MULAI + k.e }));
    } else {
      // Jumlah kata beda dengan hasil transkrip: rentangkan perkiraan ke panjang VO
      const kira = kiraKata(kata, 0);
      const span = kira[kira.length - 1].e;
      const target = tv.kata?.length ? tv.kata[tv.kata.length - 1].e : tv.durasi - 0.1;
      const k0 = tv.kata?.length ? tv.kata[0].s : 0;
      const f = (target - k0) / span;
      waktu = kira.map((k) => ({ w: k.w, s: MULAI + k0 + k.s * f, e: MULAI + k0 + k.e * f }));
    }
  } else {
    waktu = kiraKata(kata, MULAI, ep.tempoBaca);
    akhir = waktu[waktu.length - 1].e + JEDA_AKHIR + 0.2;
  }
  if (a.durasi) akhir = a.durasi;
  const durasi = Math.round(akhir * fps);

  // Kelompokkan jadi potongan caption 1-3 kata, putus di tanda baca
  const grup: Kata[][] = [];
  let cur: Kata[] = [];
  for (const k of waktu) {
    const len = cur.map((c) => c.w).join(" ").length;
    const putus =
      cur.length >= MAKS_KATA ||
      (cur.length > 0 && len + 1 + k.w.length > MAKS_HURUF) ||
      (cur.length > 0 && jedaSetelah(cur[cur.length - 1].w) > 0);
    if (putus) {
      grup.push(cur);
      cur = [];
    }
    cur.push(k);
  }
  if (cur.length) grup.push(cur);

  const potongan = grup.map((g, i) => ({
    teks: g.map((k) => k.w).join(" "),
    dari: Math.round(g[0].s * fps),
    sampai: i < grup.length - 1 ? Math.round(grup[i + 1][0].s * fps) : durasi,
  }));

  return { durasi, kataFrame: waktu.map((k) => Math.round(k.s * fps)), potongan };
};

export const hitungEpisode = (ep: Episode, fps: number) => {
  let t = 0;
  const adegan: JadwalAdegan[] = ep.adegan.map((a) => {
    const j = jadwalSatu(a, ep, fps);
    const hasil = { adegan: a, dari: t, ...j };
    t += j.durasi;
    return hasil;
  });
  return { total: t, adegan };
};
