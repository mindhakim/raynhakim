# What If: Bisakah MU Menang Lawan Prabowo?

Format: animasi kartun vertikal 9:16, ±37 detik, gaya CeritaShort seperti
episode gua monster: karakter kepala bulat bermata besar (pemain MU memakai
karakter anak yang sama, beda baju), langit malam ungu-oranye, selang-seling
shot lebar dan close-up, tanpa tempelan teks selain caption kuning 1–3 kata.
Komposisi Remotion: `WhatIfMuPrabowo`.

Nada: satire bola yang ringan. Yang diledek **performa MU**; Pak Prabowo
digambarkan sebagai karakter kartun yang lucu dan baik (joget gemoy, kucing
Bobby), tanpa topik politik atau kebijakan.

| # | Ketukan | Narasi | Visual |
|---|---|---|---|
| 1 | Hook | Sebelas pemain MU. Lawannya cuma satu: Pak Prabowo, 75 tahun. | Shot lebar: stadion malam, 11 pemain baju merah muncul satu per satu. Potong ke close-up Pak Prabowo (peci, kemeja biru muda) melambai sambil tersenyum. |
| 2 | Taruhan | Di atas kertas, MU pasti menang. Harga skuadnya belasan triliun rupiah! | Tiga pemain MU pamer. Papan harga "Rp 13 TRILIUN" jatuh, koin berhamburan. |
| 3 | Belokan | Tapi ingat. Pak Prabowo itu mantan jenderal. Hobinya naik kuda! | Close-up Pak Prabowo hormat, empat bintang emas muncul. Potong ke shot lebar: dia di samping kuda yang mengangguk. |
| 4 | Aksi | Peluit bunyi. Prabowo nggak lari... dia joget! | Bola di dekat titik tengah, pemain MU di kejauhan bingung, Pak Prabowo malah joget gemoy, not musik beterbangan. |
| 5 | Eskalasi | Bek MU bingung. Satu ikut joget. Lalu dua. Lalu... sebelas. | Pemain MU dengan tanda "?" di kepala, lalu satu per satu ikut joget sampai semuanya. |
| 6 | Rintangan | Penalti buat MU! Kipernya? Bobby, kucing Pak Prabowo. | Shot lebar gawang + bola di titik putih. Potong ke close-up Bobby si kucing bersarung tangan kiper. |
| 7 | Gagal | MU nendang... dan bolanya terbang ke tribun. | Pemain nomor 7 lari dan menendang, bola melambung keluar layar ("boing"). Bobby menguap santai. |
| 8 | Klimaks | Bobby tendang bolanya sekali. Gawang MU kosong. Gol! | Bobby menendang, bola melengkung ke gawang MU yang kosong (semua masih joget). Papan skor stadion turun: MU 0–1 PRABOWO. |
| 9 | Punchline | Jadi, bisa nggak MU menang lawan Prabowo? Bisa... asal Pak Prabowo nggak datang. | Close-up pemain MU dan Pak Prabowo saling tatap, tanda "?". Potong ke stadion kosong: MU selebrasi sendirian, papan skor "MU 3–0 PRABOWO" dicap "WO". |

## Catatan produksi

- **Suara narasi: model gratis `facebook/mms-tts-ind` (Meta)**, dibuat dengan
  `python3 -I scripts/vo_gratis.py naskah/what-if-mu-vs-prabowo.vo.txt vo/mu-prabowo 1.18`.
  Lisensinya CC-BY-NC 4.0 = **hanya untuk konten non-komersial**. Kalau video
  ini mau dipakai untuk konten berbayar/bersponsor, ganti suaranya dengan
  ElevenLabs atau rekaman sendiri.
- Model gratis itu selalu salah membaca "MU", jadi narasinya memakai
  "Manchester United" / "mereka". Teks yang dibacakan ada di
  `what-if-mu-vs-prabowo.vo.txt`; caption di video mengikuti teks itu.
- Kalau nanti pakai ElevenLabs (suara Maliq), naskah aslinya dengan "MU" bisa
  dipakai lagi: buat 9 klip baru ke `public/vo/mu-prabowo/`, lalu jalankan
  `scripts/timing_vo.py` lagi.
- Musik `musik/latar-ceria.mp3` dan efek `sfx/peluit.mp3`, `sfx/sorak.mp3`,
  `sfx/boing.mp3` dibuat dengan kode (`scripts/audio_sintetis.py`), jadi aman
  hak cipta.
- Tidak memakai logo MU asli (cuma baju merah), supaya aman dari klaim merek.
- Ide caption posting: "What if MU lawan Pak Prabowo? 😭⚽ #whatif #MU #manutd"
