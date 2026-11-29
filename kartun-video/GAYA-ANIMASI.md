# Gaya Animasi "Buku Cerita Sinematik"

Panduan gaya visual hasil bedah video referensi, untuk dipakai di project video
mana pun: dengan kode (Remotion, kit `src/gaya/`) **atau** dengan alat AI pembuat
gambar/video (prompt siap salin di bagian 6).

**Ringkasnya dalam satu kalimat:** karakter 2D datar bergaris tinta tipis dengan
tekstur goresan pena, kulit pink-koral dan hidung segitiga oranye, ditaruh di
dunia yang disinari seperti film (sinar matahari, kilau lensa, kabut), dan
kamera yang selalu bergerak pelan.

---

## 1. Garis & warna

| Aturan | Detail |
|---|---|
| Garis | Tinta hitam-kecokelatan (`#141012`), **tipis dan rata** (± 4–5 px di 1080p), sudut membulat. Bukan garis tebal kartun anak. |
| Isi warna | **Datar.** Hampir tanpa gradasi di karakter. Bayangan cukup satu warna lebih gelap atau tidak ada sama sekali. |
| Tekstur | **Goresan pena pendek** acak di kain, jerami, kayu, dan kulit (arsiran), plus **bintik** di pipi dan debu. |
| Massa hitam | Rambut, jenggot, topi bowler, dan bayangan dalam diisi hitam pekat, lalu diberi **goresan putih halus** seperti dikerok. |
| Saturasi | Pekat dan hangat. Tidak ada warna neon. |

## 2. Karakter

- **Kulit pink-koral** (`#E3988B`). Pekerja kepanasan lebih merah (`#D8604E`).
- **Hidung segitiga panjang berwarna oranye** (`#E07A48`), beda warna dengan wajah. Ini ciri paling gampang dikenali.
- **Alis hitam tebal** berbentuk balok. **Mata kecil berkelopak berat**, ekspresi datar, capek, atau serius. Kantung mata digaris.
- Kerut, keringat, dan pipi merah berbintik untuk karakter dewasa.
- Proporsi: kepala besar dan panjang, badan gempal, tangan besar. Anak-anak berwajah bulat dengan mata bulat polos.
- Kostum zaman dulu: rompi, kemeja lengan digulung, topi jerami, bowler, celana bertali.

## 3. Latar & cahaya

- Latar terasa **lebih "3D"** daripada karakter: ada kedalaman, perspektif, dan kabut di kejauhan.
- **Cahaya sinematik selalu ada**: sinar matahari masuk (god rays), kilau lensa, matahari menyilaukan di belakang tokoh, dan **cahaya pinggir** di badan karakter.
- **Warna = suasana:**

| Suasana | Warna utama | Kapan dipakai |
|---|---|---|
| Siang gurun | langit `#9CBED1`, tanah terakota `#C65548` / `#D8746C`, kayu `#6C3D35` | dunia normal, aman |
| Senja/hangat | `#F2C1A0`, `#FF9E6B` | harapan, rumah, kenangan |
| Malam/bahaya | navy `#1B2E42`, `#141A23`, biru abu `#3A4A5C` | badai, gelap, takut |
| Bawah tanah | navy + cahaya lentera oranye | terjebak |
| Bawah air | teal `#4F9C93` → `#173A3E` | misteri, penyelaman |

Aksen: mustard `#CAA33F`, khaki `#B9A469`, biru baja `#5A718A`, krem `#EACCB8`.

## 4. Kamera & gerak (hasil ukur, bukan perkiraan)

Diukur frame demi frame dari referensi (pelacakan titik + parallax).

- **Shot pendek**: ganti sudut tiap ±1,5–3 detik, bisa di tengah kalimat
  (wide → close-up → detail), bukan satu shot per kalimat.
- **Hampir semua shot dolly**: 39 shot maju, 31 mundur, hanya 2 yang diam.
  Biasanya zoom +20–60% per shot. Shot dramatis sampai 2–3× dalam ±5 detik
  (contoh: grup penyelam → wajah Hoover).
- **Momentum**: shot mulai dengan kamera sudah bergerak lalu melambat (ease-out).
  Shot transisi justru makin cepat (ease-in) lalu langsung dipotong.
- **3D, bukan zoom datar**: ada **parallax** (latar depan bergerak lebih jauh
  dari latar belakang), **depth of field** (latar kabur saat close-up), dan
  **motion blur** saat gerak cepat.
- **Transisi "terbang"**: kamera meluncur menembus ruang (air → lorong tambang →
  keluar ke cahaya), seakan satu gerakan kamera yang panjang.
- **Roll kecil**: kamera sedikit miring dan bergoyang organik (±1–2°).
- Gerak karakter kecil: napas, kedip, menoleh, bicara. Elemen hidup: debu,
  gelembung, hujan, cipratan air.

## 4b. Tone & grading (hasil ukur, per suasana)

Tone berubah mengikuti suasana. Ini angka targetnya (L = terang 0–100):

| Suasana | Hitam (p1) | Tengah (p50) | Sorotan (p99) | Saturasi | Vignette (sudut/tengah) |
|---|---|---|---|---|---|
| Siang | 14 | 75 | 84 | 0,36 | 0,97 (nyaris tanpa) |
| Hangat/senja | 11 | 42 | 89 | 0,32 | 0,65 |
| Bawah air/gelap | 2 | 20 | 58 | 0,58 | 0,74 |

Ciri yang sama di semua suasana:
- **Sorotan tidak pernah putih penuh** (tertahan di sekitar 85–90%) dan bernada hangat-pink (RGB ±218,201,197).
- **Bayangan bernada navy**, bukan hitam netral (RGB ±32,36,48).
- **Bloom**: area terang memendar lembut.

## 5. Pakai di Remotion (kit `src/gaya/`)

| Komponen | Fungsi |
|---|---|
| `PALET`, `SUASANA` (`palet.ts`) | Semua warna di atas |
| `tinta()` | Props garis tinta standar untuk elemen svg |
| `Arsiran` | Goresan pena pendek (tekstur kain, jerami, ombak) |
| `Goresan` | Goresan putih di atas massa hitam (rambut, jenggot) |
| `Bintik` | Bintik pipi, debu |
| `SinarCahaya` | Sinar matahari/cahaya masuk |
| `SuarMatahari` | Matahari menyilaukan + kilau lensa |
| `CahayaTepi` | Cahaya pinggir di sekeliling karakter |
| `Kabut` | Kabut di cakrawala |
| `FilterFilm`, `filterFilm(suasana)` | Grading per suasana sesuai tabel 4b: kurva warna, saturasi, bloom |
| `LapisanGaya` | Lapisan akhir: celup warna suasana, kertas, grain, vignette per suasana |
| `Kamera`, `PRESET` (`src/cerita/kamera.tsx`) | Kamera 2.5D: dolly, geser, crane, terbang, roll organik, motion blur |
| `Lapis dalam={…} kabur={…}` | Lapisan kedalaman untuk parallax + depth of field (0 = langit jauh, 1 = subjek, >1 = latar depan) |
| `Latar` | Latar gradasi yang lebih besar dari frame, untuk lapisan jauh |

Di template CeritaShort cukup isi `gaya: "senja"` (atau `siang`, `malam`,
`bawahTanah`, `bawahAir`) di tiap adegan. Gerak kamera: preset (`"dorong"`,
`"dorong-kuat"`, `"tarik"`, `"geser-kiri/kanan"`, `"naik"`, `"turun"`,
`"terbang"`, `"diam"`) atau buat sendiri `{ dari, ke, kurva }`. Pecah adegan
jadi beberapa shot dengan `shot: [{ kata: 4, gerak: …, fokus: [x, y] }]`. Contoh lengkap: `src/cerita/episode/PakDarmo.tsx`
(composition `GayaPakDarmo`).

**Batasan jujur:** gambar dari kode akan selalu lebih sederhana daripada ilustrasi
AI di video referensi. Untuk hasil paling mirip, buat gambar/klip dengan prompt
di bawah, lalu rakit di template CeritaShort (caption, musik, ritme).

## 6. Prompt AI siap salin

Prompt ditulis dalam bahasa Inggris karena alat AI gambar/video paling patuh
dengan bahasa Inggris. Bisa dipakai di generator gambar mana pun (lalu
dianimasikan dengan image-to-video). Format: 9:16.

### 6a. Blok gaya (tempel di AKHIR setiap prompt, jangan diubah-ubah)

```
flat 2D storybook illustration, thin uniform dark-brown ink outlines, flat colors with almost no gradients, short scratchy pen-stroke hatching texture on clothes and surfaces, solid black hair and beards with fine white scratch lines, characters with pink-coral skin and a long triangular orange nose, thick flat black eyebrows, small heavy-lidded eyes, deadpan expression, early-1900s working-class costumes, cinematic lighting, volumetric god rays, soft bloom and lens flare, warm rim light on characters, atmospheric haze, muted terracotta, mustard, slate blue and sky blue palette, subtle film grain, vertical 9:16 composition
```

### 6b. Lembar karakter (bikin sekali per tokoh, simpan sebagai referensi)

```
character turnaround sheet of [DESKRIPSI TOKOH: umur, badan, rambut, pakaian, aksesori], front view, three-quarter view, side view, plus four facial expressions (neutral, tired, shocked, smiling), plain light background, [BLOK GAYA]
```

Pakai gambar ini sebagai *character reference* setiap kali bikin adegan supaya
wajah tokoh tetap sama di semua shot.

### 6c. Template adegan

```
[JENIS SHOT: wide establishing shot / medium shot / close-up / extreme close-up / low-angle hero shot] of [TOKOH] [AKSI], [TEMPAT], [WAKTU & CAHAYA: golden hour backlight / stormy night / single lantern in darkness / underwater light shafts], [BLOK GAYA]
```

Contoh (adegan Pak Darmo):

```
wide establishing shot of a small wooden rowing boat with a lone old fisherman in a straw hat on a calm sea at dawn, sun rising on the horizon behind him, reflections shimmering on the water, seagulls, [BLOK GAYA]
```
```
extreme close-up portrait of an old fisherman with a black beard full of white scratch lines, worn mustard straw hat with a hole, sweat drop on his temple, tired determined eyes, sea and sunrise behind him, [BLOK GAYA]
```
```
underwater view, a heavy fishing net hanging from a rope with a small wooden chest glowing gold inside, teal water, light shafts from the surface, bubbles and dark fish silhouettes, [BLOK GAYA]
```

### 6d. Prompt gerak (image-to-video, klip 3–5 detik)

```
cinematic dolly-in toward the subject with parallax between foreground and background, camera already moving at the start and easing to a stop, shallow depth of field, subtle breathing and blinking, dust particles in the light, slight organic camera roll, keep the flat illustrated style and ink outlines
```

Variasi (satu klip satu gerak): `fast dolly-in from wide shot to close-up of the face` ·
`fly-through camera move through [tempat] into bright light, motion blur` ·
`crane up revealing the landscape` · `low-angle tilt up on the hero, sun flare behind` ·
`pull-back reveal`. Gerak harus terasa jelas; "slow subtle" membuat hasilnya terlalu diam.

### 6e. Prompt negatif (kalau alatnya punya kolom ini)

```
3D render, photorealistic, anime, glossy, thick cartoon outlines, gradients on skin, neon colors, text, watermark, extra fingers, deformed face
```

### 6f. Tips konsistensi

1. Blok gaya **sama persis** di semua prompt. Ganti satu kata pun, gayanya bisa melenceng.
2. Bikin **lembar karakter dulu**, lalu pakai sebagai referensi di tiap adegan.
3. Bikin **gambar kunci** dulu, baru dianimasikan. Jangan langsung text-to-video.
4. Satu adegan = satu kalimat narasi = satu klip ± 3–5 detik.
5. Rakit di template CeritaShort: taruh file di `public/adegan/`, lalu isi
   `visual: gambar("adegan/subuh.png")` atau `visual: klip("adegan/subuh.mp4")`
   (dari `src/cerita/visualFile.tsx`). Caption, musik, efek suara, gerak
   kamera, dan lapisan gaya ditangani template.
