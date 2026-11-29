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

## Ingatan antar sesi

Claude tidak ingat obrolan sesi sebelumnya; yang terbawa hanya isi file ini.
Setiap ada keputusan penting dari pemilik (seri baru, konsep, gaya, episode
yang sudah tayang), catat di sini lalu commit dan push.

## Seri konten

### Tua-Tua Tau! (IP utama pemilik)

- **Konsep:** short video yang menanyakan hal-hal yang diketahui orang tua tapi
  tidak diketahui generasi muda. Tagline: **"Makin tua makin tau!"** 🧠👴👩
- **Akun:** Instagram & Threads `@tuatuatau` (nama tampilan "Tua-Tua Tau!").
  Hosted & produced by `@raynhakim` (pemilik repo ini).
- **Format:** video asli (bukan kartun). Wawancara santai di lokasi (banyak di
  kampus UI / FIB UI): host muda memegang mikrofon, bertanya ke narasumber
  yang lebih tua (dosen, alumni, aktor). Vertikal 9:16.
- **Tampilan:**
  - Logo "TUA-TUA TAU!!" di pojok kiri atas: huruf merah (#e8302e) bergaris
    putih dengan bayangan/garis hijau (#00b956), plus maskot otak tua berjenggot
    putih dan bertopi. File asli (PNG transparan): `brand/tuatuatau-logo.png`.
  - Judul thumbnail berupa pertanyaan/fakta mengejutkan, huruf putih tebal besar
    dengan outline gelap, biasanya diakhiri "!" atau "?!".
  - Lower third nama narasumber: nama + gelar dalam teks hijau, jabatan di
    bawahnya dalam teks putih kecil.
  - Subtitle per kata terbakar di video (bawah layar).
- **Episode yang sudah tayang** (urut tayang, angka tayangan per 29 Nov 2026):

  | EP | Judul | Narasumber | Tayangan |
  |---|---|---|---|
  | 01 | Apa Penyebab Gedung Miring | (belum dicatat), syuting malam | 6,6 rb |
  | 02 | Perumahan UI di Ciputat? | Alfian Siagian (Alumnus UI) | 418 rb |
  | 03 | Sebuah Pantangan Menanam Pohon! | Dr. Syahrial, S.S., M.Hum. (Dosen Tradisi Lisan FIB UI) | 192 rb |
  | 04 | Aktor Dilarang Becermin! | Putra Anas Prambudi (Aktor, Pemeran Utama Pria Terbaik Festival Teater Jakarta Selatan 2026) | 5,8 rb |
  | 05 | Bung Karno Seorang Sastrawan?! | Dr. Daniel H. Jacob, M.Hum. (Dosen Sastra Indonesia FIB UI) | 9,2 rb |

- **Yang paling ramai:** EP 02 (Perumahan UI di Ciputat?) dan EP 03 (pantangan
  menanam pohon), menyumbang lebih dari 95% tayangan. Cerita lokal dan
  tradisi yang jarang diketahui anak muda cenderung paling kuat.
- **Belum diketahui (tanyakan ke pemilik kalau perlu):** durasi rata-rata,
  kalimat pembuka/penutup khas, font dan kode warna persis logo, file logo,
  musik latar.
- **Benang merah cerita (pakai untuk portofolio/pitch):** (1) konten edukasi:
  Gen Z melihat dunia dari kacamata yang lebih tua, karena orang tua punya
  wawasan dan pengalaman lebih banyak ("internet kasih informasi, orang tua
  kasih konteks"); (2) format cerita bikin penonton betah ("nggak minta
  definisi, minta cerita"); (3) seri dengan identitas dan ciri khas bikin
  penonton balik lagi. Nada tulisan: personal, orang pertama ("saya").
- **Open collab (CTA standar):** brand (integrasi natural, bukan iklan
  tempel), coffee shop (lokasi syuting), dan calon narasumber.
  Kontak: DM @tuatuatau (Instagram & Threads) atau @raynhakim.
- **Portofolio:** carousel LinkedIn 12 slide (PDF 1080×1350) ada di
  `portofolio/linkedin-tuatuatau/` (`carousel.html`, render dengan
  `NODE_PATH=$(npm root -g) node render.js`, caption di `caption-linkedin.txt`).
- **Selera visual & tulisan pemilik (terbaru, wajib diikuti):** jangan
  "AI slop" dan jangan terlalu biasa. Tanpa emoji, tanpa kartu abu-abu
  membulat/badge/pill. Gaya yang disetujui: **two tone merah logo (#e2312e) +
  krem kertas (#f7f1e5)**, dipakai bergantian per slide dan dibalik (blok
  merah di slide krem, sorotan krem di slide merah); hijau hanya dari logo dan
  maskot. Tekstur bintik kertas (`img/grain.png`), gradasi lembut dalam warna
  yang sama, titik halftone di pojok, foto episode seperti polaroid dengan
  selotip, maskot otak di banyak slide (kadang dengan balon kata). **Angka
  selalu divisualkan** (diagram batang, perbandingan lingkaran, rumus
  1-1-1 dengan ikon garis sederhana; grafik kotak kalender dianggap nggak
  penting oleh pemilik, jangan dipakai). Judul sans tebal (Inter
  Display Black), isi serif (Source Serif, file di
  `portofolio/linkedin-tuatuatau/fonts/`). Tulisan personal tapi tetap
  profesional; bagian peran/kredensial pakai bahasa profesional. Caption
  LinkedIn singkat saja, detail biar di carousel.
- **Aset maskot:** `brand/tuatuatau-maskot.png` (polos) dan
  `brand/tuatuatau-maskot-stiker.png` (bergaris putih-hijau), dipotong dari logo.
- **Cara Claude membantu:** ide topik dan pertanyaan, judul thumbnail, caption
  dan hashtag, naskah pembuka, serta grafis (logo, judul, lower third,
  subtitle) di Remotion kalau pemilik mengunggah footage. Default kartun dan
  suara ElevenLabs di bawah **tidak** dipakai untuk seri ini kecuali diminta.

## Brand guide

> Belum diisi. Kalau pemilik memberikan brand guide (warna, font, logo, gaya
> bahasa, tagline, target audiens), tulis ringkasannya di sini dan ikuti untuk
> semua video berikutnya.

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

## Karakter tetap

| Karakter | File | Deskripsi |
|---|---|---|
| Monster hutan | `kartun-video/src/MonsterShort.tsx` (komponen `Monster`) | Gempal, berbulu ungu, 3 mata hijau, taring besar, selalu tersenyum, tangan panjang berkuku. Tinggal di hutan dekat gua. |
| Anak kecil | `kartun-video/src/Character.tsx` | Kartun sederhana: kaos kuning, celana biru, rambut cokelat. |

Untuk episode baru dengan karakter yang sama, pakai ulang komponennya. Jangan
menggambar ulang dari nol supaya bentuknya tetap konsisten.

## Proyek Remotion

Semua video ada di `kartun-video/` (Remotion 4). Setiap video didaftarkan
sebagai `<Composition>` di `src/Root.tsx`.

| Composition | Isi |
|---|---|
| `Kartun` | Demo 12 detik, anak kecil menyapa (16:9) |
| `MonsterShort` | Monster bakar ayam, 24 detik, dengan voice over (9:16) |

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
