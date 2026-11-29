// Palet "gaya buku cerita" — diekstrak dari warna dominan video referensi.

export const PALET = {
  // Tinta & kertas
  tinta: "#141012",
  goresanPutih: "#E8ECEF",
  krem: "#EACCB8",
  putihKain: "#DEE4E9",

  // Kulit (pink-koral) + hidung oranye: ciri paling khas
  kulit: "#E3988B",
  kulitBayang: "#C9705F",
  kulitMerah: "#D8604E", // pekerja kepanasan
  hidung: "#E07A48",
  pipi: "#D8746C",

  // Dunia hangat (gurun/siang/senja)
  terakota: "#C65548",
  tanahMerah: "#D8746C",
  mustard: "#CAA33F",
  khaki: "#B9A469",
  kayu: "#6C3D35",
  coklat: "#8B6454",
  langit: "#9CBED1",
  langitPucat: "#DEE4E9",
  senja: "#F2C1A0",

  // Dunia dingin (malam/bawah tanah/bawah air)
  biruBaja: "#5A718A",
  biruAbu: "#3A4A5C",
  navy: "#1B2E42",
  malam: "#141A23",
  tealAir: "#4F9C93",
  tealGelap: "#173A3E",
} as const;

export type NamaSuasana = "siang" | "senja" | "malam" | "bawahTanah" | "bawahAir";

/** Pewarnaan per suasana: warna celup + kekuatan kabut + warna cahaya. */
export const SUASANA: Record<
  NamaSuasana,
  { readonly celup: string; readonly celupMode: "multiply" | "soft-light" | "screen"; readonly celupKuat: number; readonly cahaya: string }
> = {
  siang: { celup: "#FFE7C9", celupMode: "soft-light", celupKuat: 0.2, cahaya: "#FFF4DC" },
  senja: { celup: "#FF9E6B", celupMode: "soft-light", celupKuat: 0.3, cahaya: "#FFD9A8" },
  malam: { celup: "#4E6E95", celupMode: "multiply", celupKuat: 0.45, cahaya: "#BFD8F2" },
  bawahTanah: { celup: "#2F4A63", celupMode: "multiply", celupKuat: 0.55, cahaya: "#FFC27A" },
  bawahAir: { celup: "#5FB3A6", celupMode: "multiply", celupKuat: 0.4, cahaya: "#C9FFF3" },
};
