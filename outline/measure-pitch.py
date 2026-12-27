"""Reproduce the course pitch measurements on stdout. Review before replacing pitch.json.

Requires ffmpeg, numpy and praat-parselmouth. The pitch ranges below were
chosen for the particular recordings used here. Check new voices by ear.
"""
from hashlib import sha256
import json
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory

import numpy as np
import parselmouth


def measure(mp3, wav):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(mp3), str(wav)], check=True)
    sound = parselmouth.Sound(str(wav))
    floor = 72 if mp3.stem == "v-wf-reader" else 95
    primary = sound.to_pitch_ac(time_step=.010, pitch_floor=floor, pitch_ceiling=330)
    check = sound.to_pitch_cc(time_step=.005, pitch_floor=70, pitch_ceiling=365)
    offset = round(primary.xs()[0] * 1000)
    values = primary.selected_array["frequency"].round().astype(int)
    times = check.xs()
    verify = check.selected_array["frequency"]
    # A missing or disputed estimate breaks the SVG path. No interpolation.
    for i, hz in enumerate(values):
        t = (offset + i * 10) / 1000
        other = verify[np.argmin(abs(times - t))]
        if hz and (not other or abs(other - hz) > max(12, .12 * hz)):
            values[i] = 0
    for i in range(1, len(values) - 1):
        if values[i-1] == values[i+1] == 0:
            values[i] = 0
    if not values.any():
        raise ValueError(f"No reliable samples for {mp3.name}")
    return [round(sound.duration * 1000), offset, values.tolist(), sha256(mp3.read_bytes()).hexdigest()]


def main():
    audio = Path(__file__).resolve().parents[1] / "docs" / "audio"
    clips = sorted(p for prefix in ("tn", "fc", "fq", "sg", "sv", "sp") for p in audio.glob(f"v-{prefix}-*.mp3")) + [audio / "v-wf-reader.mp3"]
    with TemporaryDirectory() as work:
        wav = Path(work) / "decoded.wav"
        rows = [f'  "{clip.stem}": ' + json.dumps(measure(clip, wav), separators=(",", ":"))
                for clip in clips]
    print("{\n" + ",\n".join(rows) + "\n}")


if __name__ == "__main__":
    main()
