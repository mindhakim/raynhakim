"""VO gratis tanpa akun: model suara bahasa Indonesia dari Meta (facebook/mms-tts-ind).

PERHATIAN: lisensi model ini CC-BY-NC 4.0 = hanya untuk konten NON-komersial.
Jangan dipakai untuk konten berbayar / bersponsor (mis. Matchu). Untuk itu pakai
ElevenLabs atau rekaman suara sendiri.

Pakai (sekali per sesi:  pip install torch transformers scipy):
    python3 -I scripts/vo_gratis.py naskah/<episode>.vo.txt vo/<episode> [kecepatan]

kecepatan: 1.0 = asli, 1.15 = 15% lebih cepat (nada suara tetap).

File .vo.txt: satu baris = satu adegan (baris kosong & baris diawali # dilewati).
Tulis sesuai cara baca, mis. "Em Yu" untuk MU, angka ditulis dengan huruf.
Hasil: public/vo/<episode>/1.mp3, 2.mp3, ...
"""

import os
import re
import subprocess
import sys

import numpy as np
import scipy.io.wavfile as wavfile
import torch
from transformers import AutoTokenizer, VitsModel

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Model ini mengabaikan tanda baca, jadi kalimat dipotong di tanda baca,
# tiap potongan dibuat terpisah, lalu disambung dengan jeda hening.
JEDA = {"...": 0.6, "\u2026": 0.6, ".": 0.4, "!": 0.4, "?": 0.45, ",": 0.2, ":": 0.25, ";": 0.25}


def potong(baris):
    bagian = re.findall(r"[^.,!?:;\u2026]+(?:\.\.\.|\u2026|[.,!?:;])?", baris)
    hasil = []
    for b in bagian:
        b = b.strip()
        if not b:
            continue
        tanda = next((t for t in ("...", "\u2026") if b.endswith(t)), b[-1] if b[-1] in JEDA else "")
        hasil.append((b, JEDA.get(tanda, 0.0)))
    return hasil


_WHISPER = None


def batas_kata(wav, sr):
    """Waktu (detik) awal/akhir tiap kata menurut faster-whisper, atau None."""
    global _WHISPER
    try:
        import scipy.signal as sg
        from faster_whisper import WhisperModel
    except ImportError:
        return None
    if _WHISPER is None:
        _WHISPER = WhisperModel("small", device="cpu", compute_type="int8")
    a16 = sg.resample_poly(wav, 16000, sr).astype(np.float32)
    segs, _ = _WHISPER.transcribe(a16, language="id", word_timestamps=True)
    return [(w.start, w.end) for s in segs for w in s.words]


def sisip_jeda(wav, sr, bagian, kecepatan):
    """Sisipkan hening di setiap tanda baca (kecuali yang terakhir).

    Posisi tanda baca diperkirakan dari jumlah huruf, lalu digeser ke titik
    paling sunyi di sekitarnya (sela antar kata) supaya kata tidak terpotong.
    """
    huruf = lambda t: len(re.sub(r"[^\w]", "", t))
    total = sum(huruf(t) for t, _ in bagian)
    frame = int(0.01 * sr)
    energi = np.sqrt(np.convolve(wav**2, np.ones(frame) / frame, mode="same"))
    titik, jalan = [], 0
    kata_asli = [len(t.split()) for t, _ in bagian]
    waktu = batas_kata(wav, sr)
    if waktu and len(waktu) == sum(kata_asli):
        # Jumlah kata cocok: potong tepat di sela kata setelah tanda baca
        n = 0
        for (t, jeda), k in zip(bagian[:-1], kata_asli[:-1]):
            n += k
            if jeda > 0:
                tengah = (waktu[n - 1][1] + waktu[n][0]) / 2
                a, z = int(waktu[n - 1][1] * sr), max(int(waktu[n][0] * sr), int(waktu[n - 1][1] * sr) + 1)
                pos = a + int(np.argmin(energi[a:z])) if z - a > frame else int(tengah * sr)
                titik.append((pos, jeda))
        bagian = []
    for t, jeda in bagian[:-1]:
        jalan += huruf(t)
        if jeda <= 0:
            continue
        kira = int(len(wav) * jalan / total)
        if waktu and len(waktu) > 1:
            # Jumlah kata beda (mis. angka): pakai sela kata terdekat dari perkiraan
            sela = [((waktu[k][1] + waktu[k + 1][0]) / 2, k) for k in range(len(waktu) - 1)]
            _, k = min(sela, key=lambda g: abs(g[0] * sr - kira))
            a, z = int(waktu[k][1] * sr), max(int(waktu[k + 1][0] * sr), int(waktu[k][1] * sr) + 1)
            titik.append((a + int(np.argmin(energi[a:z])) if z - a > frame else int(sela[k][0] * sr), jeda))
            continue
        r = int(0.3 * sr)
        a, z = max(1, kira - r), min(len(wav) - 1, kira + r)
        titik.append((a + int(np.argmin(energi[a:z])), jeda))
    hasil, awal = [], 0
    for pos, jeda in titik:
        hasil += [wav[awal:pos], np.zeros(int(jeda * sr * kecepatan), dtype=wav.dtype)]
        awal = pos
    hasil.append(wav[awal:])
    return np.concatenate(hasil)


def rapikan(wav, sr, ambang=0.02):
    """Buang hening di awal/akhir potongan supaya jedanya terkendali."""
    idx = np.where(np.abs(wav) > ambang * np.abs(wav).max())[0]
    if len(idx) == 0:
        return wav
    a = max(0, idx[0] - int(0.02 * sr))
    z = min(len(wav), idx[-1] + int(0.05 * sr))
    return wav[a:z]


def main():
    teks_path, folder = sys.argv[1], sys.argv[2]
    kecepatan = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
    with open(os.path.join(ROOT, teks_path)) as f:
        baris = [b.strip() for b in f if b.strip() and not b.startswith("#")]
    model = VitsModel.from_pretrained("facebook/mms-tts-ind")
    tok = AutoTokenizer.from_pretrained("facebook/mms-tts-ind")
    out_dir = os.path.join(ROOT, "public", folder)
    os.makedirs(out_dir, exist_ok=True)
    for i, b in enumerate(baris, 1):
        sr = model.config.sampling_rate
        bagian = potong(b)
        kalimat = " ".join(t for t, _ in bagian)
        torch.manual_seed(i)
        with torch.no_grad():
            wav = rapikan(model(**tok(kalimat, return_tensors="pt")).waveform[0].numpy(), sr)
        wav = sisip_jeda(wav, sr, bagian, kecepatan)
        tmp = os.path.join(out_dir, f"{i}.wav")
        wavfile.write(tmp, model.config.sampling_rate, (wav / (np.abs(wav).max() + 1e-9) * 0.9).astype(np.float32))
        mp3 = os.path.join(out_dir, f"{i}.mp3")
        subprocess.run(
            ["ffmpeg", "-loglevel", "error", "-y", "-i", tmp, "-af", f"atempo={kecepatan},loudnorm=I=-16:TP=-1.5", "-ar", "44100", "-b:a", "160k", mp3],
            check=True,
        )
        os.remove(tmp)
        print(f"{folder}/{i}.mp3  {len(wav) / model.config.sampling_rate / kecepatan:.2f} detik  {b}")


if __name__ == "__main__":
    main()
