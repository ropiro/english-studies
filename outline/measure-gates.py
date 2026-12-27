"""Duration and fingerprint of source recordings used for bounded playback."""
import hashlib
import json
from pathlib import Path
import subprocess

root = Path(__file__).resolve().parents[1] / "docs" / "audio"
records = {}
for path in sorted([root / f"v-hw-{name}.mp3" for name in
                    ("pay", "payment", "pavement", "part", "partner")]
                   + [root / "v-sp-break.mp3"]):
    pcm = subprocess.check_output(
        ["ffmpeg", "-v", "error", "-i", str(path), "-f", "s16le", "-ac", "1",
         "-ar", "24000", "-"])
    records[path.stem] = [round(len(pcm) / 48), hashlib.sha256(path.read_bytes()).hexdigest()]
print(json.dumps(records, indent=2))
