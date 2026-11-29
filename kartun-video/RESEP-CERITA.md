# Resep "CeritaShort" — hasil bedah video referensi

Video referensi: short animasi 1:45 tentang penambang yang terjebak 1.000 kaki
di bawah tanah dan diselamatkan penyelam (kisah nyata, tambang emas Bonnievale,
Australia, 1907). Dokumen ini merangkum *kenapa* video itu enak ditonton dan
bagaimana kita menirunya di template `CeritaShort`.

## 1. Video itu dibuat pakai apa?

Video MP4 tidak menyimpan "kode". Dari bedah frame dan suara, video itu terdiri dari 4 lapis:

| Lapis | Isi | Cara dibuat (perkiraan) |
|---|---|---|
| Gambar | ±35 shot ilustrasi 2D bergaya buku cerita, garis tebal, tekstur arsiran, karakter konsisten | Gambar AI (dengan referensi karakter) lalu dianimasikan dengan AI image-to-video |
| Narasi | Satu narator, bahasa Inggris, 164 kata/menit | VO (manusia atau AI) |
| Musik | Musik latar pelan yang **tidak pernah berhenti** (±10 dB di bawah suara) | Musik stok |
| Caption | 1–3 kata per potong, kuning keemasan, garis tepi hitam tebal | Caption otomatis (gaya CapCut) |

Format file: 720×1280, 23,976 fps, loudness −17,7 LUFS.

Yang bisa ditiru persis dengan kode: **caption, ritme, struktur cerita, gerak kamera,
warna suasana, campuran suara**. Gambarnya bisa dari karakter Remotion kita sendiri
(seperti demo) atau dari gambar/klip AI yang dimasukkan ke template.

## 2. Rumus cerita (bagian paling penting)

| Waktu | Ketukan | Contoh di referensi |
|---|---|---|
| 0–5 dtk | **Hook di tengah ketegangan.** Tanpa salam, tanpa "tahukah kamu". Langsung adegan paling menegangkan. | "Dia mengetuk batu, terus dan terus, 1.000 kaki di bawah tanah." |
| 5–18 | **Taruhan**: kenapa ini gawat | Semua orang mengira dia sudah mati; terjebak di gelembung udara kecil |
| 18–23 | **Jangkar emosi** | Lima anak di rumah, cuma punya dia |
| 23–30 | **Belokan pertama** | "Tok, tok, tok." → "Dia masih hidup!" |
| 31–60 | **Rintangan makin berat** + fakta mengejutkan | Ide anak 7 tahun: pakai penyelam. Selang udara 560 km jauhnya. Insinyur muda yang kelak jadi presiden AS |
| 60–74 | **Penanda waktu** sebagai bab | "Hari keenam." "Hari kesembilan." |
| 74–93 | **Klimaks** | Hanya mulut dan hidung di atas air; kakinya lemas; penyelam menggendongnya |
| 93–98 | **Lega** | "Setelah 206 jam di bawah tanah, dia melihat langit." |
| 98–103 | **Punchline lucu** | "Aku sehat! Aku mau balik ke tambang!" |

Aturan menulis naskah:
- **Kalimat pendek** (rata-rata 8 kata), **kala kini** ("dia mengetuk", bukan "dia telah mengetuk").
- **Angka konkret** di mana-mana: 1.000 kaki, 5 anak, 7 tahun, 560 km, 206 jam.
- Bunyi diucapkan: "Tok, tok, tok."
- **Tidak ada ajakan subscribe.** Ending lucu membuat orang menonton ulang.

## 3. Rumus visual

- **Ganti shot tiap ±3 detik**, selalu di batas kalimat.
- **Kamera tidak pernah diam**: dorong pelan, geser, naik.
- Selang-seling **shot lebar** (tempat) dan **close-up wajah** (emosi).
- **Warna = suasana**: dingin/biru-hijau gelap = bahaya, hangat/oranye = aman/harapan.
  Cahaya matahari dipakai saat "dia melihat langit".

## 4. Spesifikasi caption (sudah di template)

- Font: Futura ExtraBold → kita pakai **Jost ExtraBold** (kembaran gratisnya).
- Warna `#F2C51F`, garis tepi hitam tebal, bayangan jatuh ke bawah.
- Pusat teks di **79% tinggi layar** (sedikit di bawah tengah, di atas area tombol aplikasi).
- 1–3 kata (maks 16 huruf) per potong, ganti di tanda baca, muncul pudar cepat (4 frame).
- Huruf kecil biasa, bukan kapital semua.

## 5. Cara bikin episode baru

1. Kirim cerita/topiknya ke Claude. Claude menulis naskah dengan rumus di atas,
   dibagi per adegan (1–2 kalimat per adegan).
2. VO dibuat per adegan (suara Maliq), disimpan di `public/vo/<episode>/`.
3. `python3 -I scripts/timing_vo.py vo/<episode> src/cerita/episode/<episode>.timing.json`
   mengukur waktu tiap kata supaya caption pas dengan suara.
   Tanpa VO pun bisa: caption memakai perkiraan tempo baca 165 kata/menit.
4. Isi file episode (`src/cerita/episode/`): naskah, gambar adegan, gerak kamera,
   suasana, efek suara. Contoh lengkap: `GuaMonster.tsx`.
5. Render → MP4.

Musik latar dan efek suara bisa dibuat ulang dengan `python3 -I scripts/audio_sintetis.py`,
atau ganti dengan musik sendiri di `public/musik/`.
