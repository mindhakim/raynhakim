"""Bikin musik latar + efek suara sederhana dengan kode (bebas hak cipta, tanpa kredit).

Pakai:  python3 -I scripts/audio_sintetis.py
Hasil:  public/musik/latar-misteri.mp3, public/sfx/ketuk.mp3, public/sfx/dum.mp3

Musik latar meniru pola video referensi: musik pelan yang terus jalan di bawah
narasi (sekitar 10-12 dB lebih pelan dari suara).
"""

import os
import subprocess
import sys
import wave

import numpy as np

SR = 44100
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def midi(n):
    return 440.0 * 2 ** ((n - 69) / 12)


def lowpass(x, cutoff):
    a = np.exp(-2 * np.pi * cutoff / SR)
    y = np.empty_like(x)
    acc = 0.0
    for i, v in enumerate(x):
        acc = (1 - a) * v + a * acc
        y[i] = acc
    return y


def env(n, att, rel):
    e = np.ones(n)
    a = int(att * SR)
    r = int(rel * SR)
    e[:a] = np.linspace(0, 1, a)
    e[-r:] *= np.linspace(1, 0, r)
    return e


def pad(notes, dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    out = np.zeros(n)
    for m in notes:
        for det in (-0.06, 0.0, 0.07):
            f = midi(m + det)
            out += ((t * f) % 1.0 * 2 - 1) * 0.25  # saw
    out = lowpass(out, 900)
    return out * env(n, 1.2, 1.4) / len(notes)


def pluck(m, dur=1.6):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = midi(m)
    s = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(4 * np.pi * f * t) + 0.12 * np.sin(6 * np.pi * f * t)
    return s * np.exp(-t * 3.2) * 0.5


def heartbeat(dur):
    n = int(dur * SR)
    out = np.zeros(n)
    t = np.arange(int(0.25 * SR)) / SR
    thump = np.sin(2 * np.pi * 55 * t) * np.exp(-t * 18)
    for start in np.arange(0, dur - 0.3, 1.1):
        for off, g in ((0, 1.0), (0.22, 0.6)):
            i = int((start + off) * SR)
            out[i : i + len(thump)] += thump[: n - i] * g
    return out


def mix_at(buf, clip, sec, gain=1.0):
    i = int(sec * SR)
    j = min(len(buf), i + len(clip))
    buf[i:j] += clip[: j - i] * gain


def musik(path, total=34.0):
    buf = np.zeros(int(total * SR))
    # Bagian 1: misteri (Am - F - Dm - E), bagian 2: hangat (C - G - Am - F - C)
    prog = [
        ([45, 57, 60, 64], 4), ([41, 57, 60, 65], 4), ([38, 57, 62, 65], 4), ([40, 56, 59, 64], 4),
        ([48, 60, 64, 67], 3.6), ([43, 59, 62, 67], 3.6), ([45, 57, 60, 64], 3.6), ([41, 57, 60, 65], 3.6),
        ([48, 60, 64, 67], 4),
    ]
    t = 0.0
    for k, (notes, d) in enumerate(prog):
        mix_at(buf, pad(notes, d + 1.2), t, 0.55)
        arp = notes[1:] + [notes[1] + 12]
        step = d / 8
        for s in range(8):
            if k < 4 and s % 2:  # bagian misteri: lebih jarang
                continue
            mix_at(buf, pluck(arp[s % 4] + 12), t + s * step, 0.22 if k < 4 else 0.3)
        t += d
    mix_at(buf, heartbeat(15.5), 0.5, 0.5)
    fade = int(2.5 * SR)
    buf[-fade:] *= np.linspace(1, 0, fade)
    write(path, buf, stereo_width=True)


def ketuk(path):
    n = int(0.35 * SR)
    t = np.arange(n) / SR
    rng = np.random.default_rng(3)
    body = np.sin(2 * np.pi * 190 * t) * np.exp(-t * 38) + 0.6 * np.sin(2 * np.pi * 410 * t) * np.exp(-t * 60)
    click = lowpass(rng.standard_normal(n), 2500) * np.exp(-t * 140) * 2.5
    write(path, (body + click) * 0.8)


def dum(path):
    n = int(2.2 * SR)
    t = np.arange(n) / SR
    f = 70 * np.exp(-t * 0.9) + 32
    ph = 2 * np.pi * np.cumsum(f) / SR
    rng = np.random.default_rng(5)
    rumble = lowpass(rng.standard_normal(n), 180) * 2
    s = (np.sin(ph) + rumble * 0.5) * np.exp(-t * 1.6)
    write(path, s)


def write(path, x, stereo_width=False):
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.9
    if stereo_width:
        d = int(0.011 * SR)
        left, right = x, np.concatenate([np.zeros(d), x[:-d]])
        st = np.stack([left, right], axis=1)
    else:
        st = np.stack([x, x], axis=1)
    pcm = (st * 32767).astype(np.int16)
    tmp = path + ".wav"
    with wave.open(tmp, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    subprocess.run(
        ["ffmpeg", "-loglevel", "error", "-y", "-i", tmp, "-af", "loudnorm=I=-18:TP=-1.5", "-ar", "44100", "-b:a", "192k", path],
        check=True,
    )
    os.remove(tmp)
    print("tulis", os.path.relpath(path, ROOT))


if __name__ == "__main__":
    os.makedirs(os.path.join(ROOT, "public/musik"), exist_ok=True)
    os.makedirs(os.path.join(ROOT, "public/sfx"), exist_ok=True)
    musik(os.path.join(ROOT, "public/musik/latar-misteri.mp3"))
    ketuk(os.path.join(ROOT, "public/sfx/ketuk.mp3"))
    dum(os.path.join(ROOT, "public/sfx/dum.mp3"))
    sys.exit(0)
