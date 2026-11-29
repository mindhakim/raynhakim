"""Ukur durasi + waktu tiap kata dari klip VO, supaya caption pas dengan suara.

Pakai (sekali per sesi:  pip install faster-whisper):
    python3 -I scripts/timing_vo.py vo/gua  src/cerita/episode/gua.timing.json

Argumen 1: folder di dalam public/ berisi klip .mp3
Argumen 2: file JSON hasil. Import di file episode lalu isi `timing:` di Episode.
Kunci JSON = path klip relatif ke public/ (sama dengan isian `vo:` di adegan).
"""

import json
import os
import subprocess
import sys
import wave

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def baca(path):
    tmp = path + ".16k.wav"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", path, "-ac", "1", "-ar", "16000", tmp], check=True)
    w = wave.open(tmp)
    a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    os.remove(tmp)
    return a


def main():
    folder, keluar = sys.argv[1], sys.argv[2]
    from faster_whisper import WhisperModel

    model = WhisperModel("small", device="cpu", compute_type="int8")
    hasil = {}
    pub = os.path.join(ROOT, "public")
    for nama in sorted(os.listdir(os.path.join(pub, folder))):
        if not nama.endswith(".mp3"):
            continue
        rel = f"{folder}/{nama}"
        audio = baca(os.path.join(pub, rel))
        segs, _ = model.transcribe(audio, language="id", word_timestamps=True)
        kata = [{"w": w.word.strip(), "s": round(w.start, 3), "e": round(w.end, 3)} for s in segs for w in s.words]
        hasil[rel] = {"durasi": round(len(audio) / 16000, 3), "kata": kata}
        print(rel, hasil[rel]["durasi"], "detik:", " ".join(k["w"] for k in kata))
    with open(os.path.join(ROOT, keluar), "w") as f:
        json.dump(hasil, f, indent=1, ensure_ascii=False)


if __name__ == "__main__":
    main()
