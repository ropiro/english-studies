"""Duration and fingerprint of source recordings used for bounded playback."""
import hashlib
import json
from pathlib import Path
import subprocess

root = Path(__file__).resolve().parents[1] / "docs" / "audio"
records = {}
recordings = (
    "v-hp-q-repair", "v-hp-splans-late", "v-hp-splans-n", "v-hp-splans-v",
    "v-hw-part", "v-hw-partner", "v-hw-pavement", "v-hw-pay", "v-hw-payment",
    "v-lt-call", "v-sp-break",
)
for name in sorted(recordings):
    path = root / f"{name}.mp3"
    pcm = subprocess.check_output(
        ["ffmpeg", "-v", "error", "-i", str(path), "-f", "s16le", "-ac", "1",
         "-ar", "24000", "-"])
    records[path.stem] = [round(len(pcm) / 48), hashlib.sha256(path.read_bytes()).hexdigest()]
print(json.dumps(records, indent=2))
