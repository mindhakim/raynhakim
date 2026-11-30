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
import subprocess
import sys

import numpy as np
import scipy.io.wavfile as wavfile
import torch
from transformers import AutoTokenizer, VitsModel

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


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
        torch.manual_seed(i)
        with torch.no_grad():
            wav = model(**tok(b, return_tensors="pt")).waveform[0].numpy()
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
