# Studio Konten — panduan untuk Claude

Repo ini dipakai sebagai studio konten video. Pemilik repo bukan programmer:
jelaskan semuanya dalam **bahasa Indonesia santai**, tanpa istilah teknis yang
tidak perlu, dan kirim hasil akhirnya sebagai file MP4 (pakai SendUserFile).

`README.md` di root adalah profil GitHub pemilik. Jangan diubah kecuali diminta.

## Default konten

- **Format:** vertikal 9:16, 1080×1920, 30 fps (Shorts / Reels / TikTok).
  Pakai 16:9 (1920×1080) hanya kalau diminta untuk YouTube biasa.
- **Bahasa:** Indonesia santai, gaya konten sosmed.
- **Caption di layar:** teks besar putih tebal di kotak gelap semi transparan,
  di area atas (sekitar 220px dari atas), muncul dengan animasi "pop".
- **Durasi:** short 15–30 detik, kecuali diminta lain.

## Brand guide

> Belum diisi. Kalau pemilik memberikan brand guide (warna, font, logo, gaya
> bahasa, tagline, target audiens), tulis ringkasannya di sini dan ikuti untuk
> semua video berikutnya.

## Proyek berjalan

### Matchu (klien, @inimatchu.id)

- Matchu adalah dating app yang akunnya masih baru. Pemilik direkrut untuk
  membangun akunnya **end to end**: strategi, host, produksi (dibantu saudara
  sebagai kameramen), editing, dan posting.
- Target: **2 video/hari** (14 per minggu), boleh distok. Masa percobaan
  1 minggu dulu, lanjut kontrak bulanan. Fee sudah disepakati (tidak dicatat
  di sini karena repo ini publik).
- Konsep: interview jalanan yang lucu soal cinta, untuk menarik orang follow.
  Gift kecil untuk narasumber disediakan klien. Rencana: 1 seri andalan
  (kandidat **Matchu 60 Detik**) + 2 seri pendukung (Seberapa Kenal Pasangan,
  Red Flag/Green Flag, Chat Gebetan) + sedikit eksperimen. Format pemenang
  dipilih dari data minggu percobaan.
- Ciri khas: pembuka yang selalu sama, barang khas host berwarna brand,
  ritual "kado Matchu", penutup "Masih single? Cari matchu-mu di Matchu".
- Host berperan sebagai comblang, bukan ikut dijodohkan. Narasumber dihubungi
  lewat akun resmi Matchu, bukan nomor pribadi.
- Aturan: jangan wawancara orang di bawah 18 tahun, selalu rekam izin upload,
  jangan mempermalukan narasumber.

### Tua-Tua Tau (seri milik pemilik, @tuatuatau)

- Konsep: ngobrol santai dengan orang yang lebih tua soal hal yang mereka tahu
  tapi anak muda tidak tahu. Host & produser: pemilik (@raynhakim). Narasumber
  sejauh ini: dosen FIB UI (tradisi lisan, sastra), seniman teater, alumni UI.
- Angka per akhir Nov 2026: 5 episode, 800 followers, ±631 ribu total
  tayangan, median ±9.200 per episode, 2 episode viral (418 ribu dan 192 ribu),
  272 ribu tayangan dalam 30 hari.
- Topik yang paling jalan: pantangan, mitos, cerita yang jarang diketahui.
- Sponsor: sedang pitching ke UMKM sekitar UI/Kukusan (UMKM lebih cepat
  membalas daripada brand besar). **Marc Coffee** sudah membalas dan menerima
  proposal PDF dengan 3 paket per bulan (4 episode): Barter (tag akun dan
  lokasi), Medium Rp750 ribu (+ mention caption, collab post), Lengkap
  Rp1,5 juta (+ 4 Story, 1 episode spesial bareng owner soal kopi).
- Target berikutnya: Kopi Brumbun, Padel Backyard Kukusan, Rukita, brand jamu.
  Hindari sponsor rokok, judi online, pinjol, dan suplemen dengan klaim
  berlebihan.
- Draf DM, email, dan konsep kerja sama ada di
  `catatan/tuatuatau-pitching.md`.

## Suara (ElevenLabs)

- Narator default: **Maliq**, voice_id `EIcz16yo4q5hJFhNay0n`
  (laki-laki, bahasa Indonesia, gaya sosmed yang ekspresif).
- Model: `eleven_v4`, `generations_count: 1`. Tag emosi seperti `[excited]`,
  `[mysterious]`, dan `[laughs]` boleh dipakai.
- Buat satu klip per adegan supaya pas dengan timing video, simpan di
  `kartun-video/public/vo/`, lalu putar dengan `<Audio>` dari `@remotion/media`.
- Host `elevenlabsusercontent.com` sudah diizinkan di environment, jadi audio
  bisa diunduh dengan `curl`.
- Tiap generasi memakai kredit pemilik. Jangan mengulang generasi untuk "retry".
- **Cadangan gratis kalau kredit habis:** `scripts/vo_gratis.py` (model Meta
  `facebook/mms-tts-ind`, jalan di sesi ini tanpa akun; perlu
  `pip install torch transformers scipy`). Suaranya lebih datar, salah membaca
  singkatan seperti "MU" (tulis sesuai cara baca), mengabaikan tanda baca (skrip
  menyisipkan jeda sendiri di titik/koma), dan lisensinya **non-komersial**:
  jangan dipakai untuk konten berbayar/bersponsor (Matchu, sponsor Tua-Tua Tau).
  Cara Google Cloud TTS terlalu ribet untuk pemilik (perlu kartu & billing).

## Karakter tetap

| Karakter | File | Deskripsi |
|---|---|---|
| Monster hutan | `kartun-video/src/MonsterShort.tsx` (komponen `Monster`, terima prop `pose`: posisi, skala, lengan, mulut, lirikan, senang, aksesoris) | Gempal, berbulu ungu, 3 mata hijau, taring besar, selalu tersenyum, tangan panjang berkuku. Tinggal di hutan dekat gua. |
| Anak kecil | `kartun-video/src/Character.tsx` | Kartun sederhana: kaos kuning, celana biru, rambut cokelat. |

Untuk episode baru dengan karakter yang sama, pakai ulang komponennya. Jangan
menggambar ulang dari nol supaya bentuknya tetap konsisten. Latar hutan
(`Jungle`, `ForegroundLeaves`) juga diekspor dari `MonsterShort.tsx`; latar dalam
gua (`GuaDalam`) ada di `src/cerita/episode/GuaMonster.tsx`.

## Template CeritaShort (gaya video bercerita)

Hasil bedah video referensi pemilik. Resep lengkap (rumus cerita, visual,
spesifikasi caption) ada di `kartun-video/RESEP-CERITA.md`; baca dulu sebelum
menulis naskah episode cerita.

- Kode: `kartun-video/src/cerita/` (`CeritaShort.tsx` = template, `jadwal.ts` =
  pembagi waktu caption, `tipe.ts` = bentuk data, `episode/` = satu file per episode).
- Satu episode = daftar adegan: `naskah`, `visual` (komponen yang menerima
  `kataFrame` supaya animasi pas dengan kata), `vo`, `gerak`, `suasana`, `sfx`.
- Caption gaya ini **berbeda** dari default di atas: Jost ExtraBold kuning
  `#F2C51F` bergaris hitam, 1–3 kata, di 79% tinggi layar, tanpa kotak.
  Pakai gaya ini untuk konten cerita; gaya default tetap untuk konten lain.
- Timing caption dari VO: `pip install faster-whisper`, lalu
  `python3 -I scripts/timing_vo.py vo/<episode> src/cerita/episode/<episode>.timing.json`,
  import JSON-nya ke `timing:` di episode. Tanpa VO, caption memakai perkiraan
  165 kata/menit.
- Musik latar & efek suara buatan kode: `python3 -I scripts/audio_sintetis.py [nama...]`
  (musik `latar-misteri`, `latar-ceria`; sfx `ketuk`, `dum`, `peluit`, `sorak`, `boing`,
  `ciprat`, `angin`).
- Tanpa VO, `tempoBaca` di episode mempercepat caption (1.2 = 20% lebih cepat).
- **Gaya visual episode cerita = gaya GuaMonster**: karakter kepala bulat bermata
  besar dengan pipi merah (`Character`, bisa ganti baju lewat prop `shirt`, `pants`,
  `skin`, `hair`, `number`, `armLeft`), langit malam ungu-oranye seperti `Jungle`,
  selang-seling shot lebar dan close-up, tanpa tempelan teks selain caption.
- Karakter tambahan di `src/cerita/episode/MuVsPrabowo.tsx` (gaya yang sama):
  pemain bola (`PemainMU`), Pak Prabowo versi kartun (`Prabowo`), kucing Bobby,
  kuda, bola, gawang, papan skor (prop `lawan`), latar stadion malam; semuanya
  sudah diekspor. Di `MuVsSempak.tsx`: si sempak basah, genangan, cipratan,
  jemuran, hujan, garis angin, ruang konferensi pers.
- Daftarkan episode di `Root.tsx`: komponen pembungkus kecil +
  `durationInFrames={durasiEpisode(episode, 30)}`.

## Proyek Remotion

Semua video ada di `kartun-video/` (Remotion 4). Setiap video didaftarkan
sebagai `<Composition>` di `src/Root.tsx`.

| Composition | Isi |
|---|---|
| `Kartun` | Demo 12 detik, anak kecil menyapa (16:9) |
| `MonsterShort` | Monster bakar ayam, 24 detik, dengan voice over (9:16) |
| `CeritaGuaMonster` | Demo template CeritaShort: anak di gua monster, 30 detik, tanpa VO (kredit ElevenLabs habis saat dibuat) (9:16) |
| `MuVsSempakBasah` | "MU vs Sempak Basah", MU kalah 0–1 dari sempak, 36 detik, tanpa VO, musik ceria (9:16). Naskah: `kartun-video/naskah/mu-vs-sempak-basah.md` |
| `WhatIfMuPrabowo` | "What If: Bisakah MU menang lawan Prabowo?", 50 detik, VO gratis (non-komersial), musik ceria (9:16). Naskah: `kartun-video/naskah/what-if-mu-vs-prabowo.md` |

### Render di sesi cloud

Browser bawaan Remotion tidak bisa diunduh di sini. Selalu pakai Chromium
yang sudah terpasang:

```bash
cd kartun-video
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
# Cek beberapa frame dulu
npx remotion still <Composition> out/cek.png --frame=120 --scale=0.5 --browser-executable=$B
# Render video penuh
npx remotion render <Composition> out/<nama>.mp4 --browser-executable=$B
```

### Alur kerja

1. Tulis atau ubah composition di `kartun-video/src/`.
2. Render beberapa frame, lalu periksa hasilnya sebelum render penuh.
3. Render MP4 dan kirim ke pemilik dengan SendUserFile.
4. Commit kode dan audio, lalu push. Folder `out/` (MP4) memang tidak ikut
   ke git.
