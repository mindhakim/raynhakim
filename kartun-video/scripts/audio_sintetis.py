"""Bikin musik latar + efek suara sederhana dengan kode (bebas hak cipta, tanpa kredit).

Pakai:  python3 -I scripts/audio_sintetis.py
Hasil:  public/musik/latar-misteri.mp3, public/sfx/ketuk.mp3, public/sfx/dum.mp3,
        public/musik/latar-ceria.mp3, public/sfx/peluit.mp3, public/sfx/sorak.mp3,
        public/sfx/boing.mp3, public/sfx/ciprat.mp3, public/sfx/angin.mp3
Bisa juga bikin sebagian saja, mis.:  python3 -I scripts/audio_sintetis.py ceria peluit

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


def highpass(x, cutoff):
    return x - lowpass(x, cutoff)


def musik_ceria(path, total=40.0):
    """Musik lucu-ceria untuk konten komedi: bass 'oom-pah', chord pendek, melodi lompat-lompat, drum."""
    bpm = 128
    beat = 60 / bpm
    buf = np.zeros(int(total * SR))
    rng = np.random.default_rng(11)
    # C - Am - F - G, satu chord per birama (4 ketukan)
    chords = [[48, 64, 67, 72], [45, 64, 69, 72], [41, 65, 69, 72], [43, 62, 67, 71]]
    skala = [72, 74, 76, 79, 81, 84]
    nt = int(0.12 * SR)
    tt = np.arange(nt) / SR
    kick = np.sin(2 * np.pi * (120 * np.exp(-tt * 30) + 45) * tt) * np.exp(-tt * 22)
    ns = int(0.15 * SR)
    snare = highpass(rng.standard_normal(ns), 1500) * np.exp(-np.arange(ns) / SR * 30) * 0.5
    nh = int(0.04 * SR)
    hat = highpass(rng.standard_normal(nh), 6000) * np.exp(-np.arange(nh) / SR * 120) * 0.25

    def nada(m, dur, harm=0.4, dec=7.0):
        n = int(dur * SR)
        t = np.arange(n) / SR
        f = midi(m)
        sq = np.sign(np.sin(2 * np.pi * f * t)) * 0.3 + np.sin(2 * np.pi * f * t)
        return (sq * harm + np.sin(2 * np.pi * f * t) * (1 - harm)) * np.exp(-t * dec)

    t = 0.0
    bar = 0
    while t < total - 4 * beat:
        ch = chords[bar % 4]
        for b in range(4):
            tb = t + b * beat
            if b % 2 == 0:
                mix_at(buf, nada(ch[0] - 12 if b == 0 else ch[0] - 5, beat * 0.9, 0.2, 5), tb, 0.55)
                mix_at(buf, kick, tb, 0.7)
            else:
                for m in ch[1:]:
                    mix_at(buf, nada(m, beat * 0.5, 0.5, 14), tb, 0.12)
                mix_at(buf, snare, tb, 0.6)
            mix_at(buf, hat, tb + beat / 2, 1.0)
            mix_at(buf, hat, tb, 0.6)
        # melodi: 8 not seperdelapan, kadang istirahat
        if bar >= 1:
            for s in range(8):
                if rng.random() < 0.3:
                    continue
                m = skala[int(rng.integers(0, len(skala)))]
                mix_at(buf, pluck(m, 0.4), t + s * beat / 2, 0.22)
        t += 4 * beat
        bar += 1
    fade = int(2.0 * SR)
    buf[-fade:] *= np.linspace(1, 0, fade)
    write(path, buf, stereo_width=True)


def peluit(path):
    """Peluit wasit: 'priiit!'"""
    n = int(0.9 * SR)
    t = np.arange(n) / SR
    f = 2900 + 260 * np.sign(np.sin(2 * np.pi * 34 * t))
    ph = 2 * np.pi * np.cumsum(f) / SR
    rng = np.random.default_rng(2)
    s = np.sin(ph) + 0.15 * highpass(rng.standard_normal(n), 3000)
    e = env(n, 0.02, 0.12)
    write(path, s * e)


def sorak(path):
    """Sorakan penonton stadion."""
    dur = 3.0
    n = int(dur * SR)
    t = np.arange(n) / SR
    rng = np.random.default_rng(9)
    x = lowpass(highpass(rng.standard_normal(n), 300), 2200)
    # banyak 'suara' kecil yang naik-turun
    voices = np.zeros(n)
    for k in range(40):
        f = 250 + rng.random() * 500
        start = rng.random() * 0.6
        v = np.sin(2 * np.pi * f * t * (1 + 0.05 * np.sin(2 * np.pi * (2 + rng.random() * 3) * t)))
        voices += v * np.clip((t - start) * 4, 0, 1) * 0.03
    e = np.clip(t * 5, 0, 1) * np.exp(-np.clip(t - 1.2, 0, None) * 1.3)
    write(path, (x + voices) * e)


def boing(path):
    """Efek lucu saat tendangan gagal."""
    n = int(0.8 * SR)
    t = np.arange(n) / SR
    f = 180 + 380 * np.exp(-t * 4) + 40 * np.sin(2 * np.pi * 14 * t) * np.exp(-t * 2)
    ph = 2 * np.pi * np.cumsum(f) / SR
    write(path, np.sin(ph) * np.exp(-t * 3.5))


def ciprat(path):
    """Cipratan air (kepeleset di genangan)."""
    n = int(0.7 * SR)
    t = np.arange(n) / SR
    rng = np.random.default_rng(21)
    noise = lowpass(highpass(rng.standard_normal(n), 400), 5000) * np.exp(-t * 7)
    blub = np.zeros(n)
    for k in range(6):
        st = int((0.03 + rng.random() * 0.35) * SR)
        m = int(0.08 * SR)
        tt = np.arange(m) / SR
        f = 500 + rng.random() * 700
        blub[st : st + m] += np.sin(2 * np.pi * (f + 2500 * tt) * tt) * np.exp(-tt * 40) * 0.6
    write(path, noise + blub)


def angin(path):
    """Tiupan angin (wusss)."""
    dur = 1.6
    n = int(dur * SR)
    t = np.arange(n) / SR
    rng = np.random.default_rng(33)
    x = rng.standard_normal(n)
    # sapuan frekuensi naik-turun
    lo = lowpass(x, 700)
    hi = lowpass(x, 2200)
    sweep = np.sin(np.pi * t / dur)
    s = lo * (1 - sweep) + highpass(hi, 300) * sweep
    write(path, s * np.sin(np.pi * t / dur) ** 1.5)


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
    semua = {
        "misteri": lambda: musik(os.path.join(ROOT, "public/musik/latar-misteri.mp3")),
        "ketuk": lambda: ketuk(os.path.join(ROOT, "public/sfx/ketuk.mp3")),
        "dum": lambda: dum(os.path.join(ROOT, "public/sfx/dum.mp3")),
        "ceria": lambda: musik_ceria(os.path.join(ROOT, "public/musik/latar-ceria.mp3")),
        "peluit": lambda: peluit(os.path.join(ROOT, "public/sfx/peluit.mp3")),
        "sorak": lambda: sorak(os.path.join(ROOT, "public/sfx/sorak.mp3")),
        "boing": lambda: boing(os.path.join(ROOT, "public/sfx/boing.mp3")),
        "ciprat": lambda: ciprat(os.path.join(ROOT, "public/sfx/ciprat.mp3")),
        "angin": lambda: angin(os.path.join(ROOT, "public/sfx/angin.mp3")),
    }
    for nama in sys.argv[1:] or list(semua):
        semua[nama]()
    sys.exit(0)
