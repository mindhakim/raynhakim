import type React from "react";
import type { NamaSuasana } from "../gaya/palet";

/** Gerak kamera pelan di tiap adegan (video referensi tidak pernah diam). */
export type Gerak = "dorong" | "tarik" | "geser-kiri" | "geser-kanan" | "naik" | "diam";

/** Warna suasana: dingin = bahaya/gelap, hangat = aman/harapan. */
export type Suasana = "dingin" | "hangat" | "gelap" | "netral";

/** Satu kata narasi, waktu dalam detik dari awal klip VO. */
export type Kata = { readonly w: string; readonly s: number; readonly e: number };

/** Timing VO hasil scripts/timing_vo.py (atau isi manual). */
export type TimingVO = Record<string, { readonly durasi: number; readonly kata?: readonly Kata[] }>;

/** Props yang diterima gambar adegan, supaya animasi bisa pas dengan narasi. */
export type VisualProps = {
  /** Frame (relatif ke awal adegan) saat tiap kata narasi mulai diucapkan */
  readonly kataFrame: readonly number[];
  /** Panjang adegan dalam frame */
  readonly durasi: number;
};

export type Sfx = {
  readonly src: string;
  /** Mulai di detik ke- (dari awal adegan) ... */
  readonly detik?: number;
  /** ... atau tepat saat kata ke-n narasi diucapkan (mulai dari 0) */
  readonly kata?: number;
  readonly volume?: number;
};

export type Adegan = {
  readonly id: string;
  /** Teks narasi. Tag emosi ElevenLabs seperti [excited] otomatis dibuang dari caption. */
  readonly naskah: string;
  readonly visual: React.FC<VisualProps>;
  /** File VO di public/, mis. "vo/gua/1.mp3". Kosong = tanpa suara, caption tetap jalan. */
  readonly vo?: string;
  /** Paksa durasi adegan (detik). Biasanya tidak perlu. */
  readonly durasi?: number;
  readonly gerak?: Gerak;
  readonly suasana?: Suasana;
  /** Pakai lapisan "gaya buku cerita" (src/gaya) dengan suasana ini, menggantikan `suasana`. */
  readonly gaya?: NamaSuasana;
  readonly transisi?: "potong" | "pudar";
  readonly sfx?: readonly Sfx[];
};

export type Episode = {
  readonly judul: string;
  readonly adegan: readonly Adegan[];
  readonly musik?: { readonly src: string; readonly volume?: number };
  readonly timing?: TimingVO;
};
