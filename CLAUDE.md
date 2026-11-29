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
| Monster hutan | `kartun-video/src/MonsterShort.tsx` (komponen `Monster`, terima prop `pose`: posisi, skala, lengan, mulut, lirikan, senang, aksesoris) | Gempal, berbulu ungu, 3 mata hijau, taring besar, selalu tersenyum, tangan panjang berkuku. Tinggal di hutan dekat gua. |
| Anak kecil | `kartun-video/src/Character.tsx` | Kartun sederhana: kaos kuning, celana biru, rambut cokelat. |
| Pak Darmo (nelayan tua) | `kartun-video/src/cerita/episode/PakDarmo.tsx` (komponen `WajahDarmo`) | Gaya buku cerita: kulit pink, hidung segitiga oranye, alis hitam tebal, jenggot hitam bergores putih, topi jerami mustard berlubang, baju biru baja. |

Untuk episode baru dengan karakter yang sama, pakai ulang komponennya. Jangan
menggambar ulang dari nol supaya bentuknya tetap konsisten. Latar hutan
(`Jungle`, `ForegroundLeaves`) juga diekspor dari `MonsterShort.tsx`; latar dalam
gua (`GuaDalam`) ada di `src/cerita/episode/GuaMonster.tsx`.

## Gaya animasi "buku cerita sinematik"

Gaya visual pilihan pemilik (dari video referensi). Panduan lengkap + prompt AI
siap salin: `kartun-video/GAYA-ANIMASI.md`. Kit kodenya di `kartun-video/src/gaya/`
(`palet.ts` warna, `Gaya.tsx`: `tinta`, `Arsiran`, `Goresan`, `Bintik`,
`SinarCahaya`, `SuarMatahari`, `CahayaTepi`, `Kabut`, `LapisanGaya`).

- Untuk video baru yang memakai gaya ini, gambar dengan aturan di panduan:
  garis tinta tipis `tinta()`, warna datar dari `PALET`, tekstur pakai
  `Arsiran`/`Goresan`, cahaya sinematik, dan `LapisanGaya` paling atas
  (di CeritaShort cukup isi `gaya: "senja" | "siang" | "malam" | "bawahTanah" | "bawahAir"`).
- Gerak kamera & tone **terukur** dari referensi (lihat bagian 4 dan 4b di panduan):
  shot ±1,5–3 detik (pakai `shot: [{ kata, gerak, fokus }]`), dolly besar
  dengan momentum, parallax lewat `<Lapis dalam kabur>` dan `<Latar>` dari
  `src/cerita/kamera.tsx`, grading per suasana `filterFilm()` otomatis kalau
  adegan punya `gaya`. Cek hasil dengan mengukur, jangan hanya dilihat.
- Gambar/klip dari alat AI bisa langsung jadi adegan: `gambar("adegan/x.png")`
  atau `klip("adegan/x.mp4")` dari `src/cerita/visualFile.tsx`.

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
- Musik latar & efek suara buatan kode: `python3 -I scripts/audio_sintetis.py`
  (`public/musik/latar-misteri.mp3`, `public/sfx/ketuk.mp3`, `public/sfx/dum.mp3`).
- Daftarkan episode di `Root.tsx`: komponen pembungkus kecil +
  `durationInFrames={durasiEpisode(episode, 30)}`.

## Proyek Remotion

Semua video ada di `kartun-video/` (Remotion 4). Setiap video didaftarkan
sebagai `<Composition>` di `src/Root.tsx`.

| Composition | Isi |
|---|---|
| `Kartun` | Demo 12 detik, anak kecil menyapa (16:9) |
| `MonsterShort` | Monster bakar ayam, 24 detik, dengan voice over (9:16) |
| `GayaPakDarmo` | Demo gaya buku cerita: Pak Darmo si nelayan, 15 detik, tanpa VO (9:16) |
| `CeritaGuaMonster` | Demo template CeritaShort: anak di gua monster, 30 detik, tanpa VO (kredit ElevenLabs habis saat dibuat) (9:16) |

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
