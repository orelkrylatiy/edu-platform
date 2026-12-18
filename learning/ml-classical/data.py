"""Download the original UCI teaching datasets without extracting arbitrary paths."""
import argparse
import hashlib
import io
import json
import time
from pathlib import Path
from urllib.request import urlopen
from zipfile import ZipFile

BASE = "https://archive.ics.uci.edu/static/public/"
DATASETS = {
    "wine": ("186/wine%2Bquality.zip", ["winequality-white.csv"]),
    "german": ("144/statlog%2Bgerman%2Bcredit%2Bdata.zip", ["german.data", "german.doc"]),
    "adult": ("2/adult.zip", ["adult.data", "adult.test", "adult.names"]),
    "har": ("240/human%2Bactivity%2Brecognition%2Busing%2Bsmartphones.zip", [
        "train/X_train.txt", "train/y_train.txt", "train/subject_train.txt",
        "test/X_test.txt", "test/y_test.txt", "test/subject_test.txt",
        "features.txt", "activity_labels.txt", "README.txt",
    ]),
    "bank": ("222/bank%2Bmarketing.zip", ["bank-additional-full.csv", "bank-additional-names.txt"]),
}
LIMIT = 150 * 1024 * 1024

def fetch(url):
    for attempt in range(3):
        try:
            with urlopen(url, timeout=90) as response:
                data = response.read(LIMIT + 1)
            if len(data) > LIMIT:
                raise ValueError("Archive exceeds size limit")
            return data
        except OSError:
            if attempt == 2:
                raise
            time.sleep(2 ** attempt)

def find_members(data, needed, found, depth=0):
    if depth > 3:
        raise ValueError("Archive nesting too deep")
    with ZipFile(io.BytesIO(data)) as archive:
        for info in archive.infolist():
            name = info.filename.replace("\\", "/")
            if info.is_dir() or name.startswith("__MACOSX/"):
                continue
            matches = [p for p in needed if name == p or name.endswith("/" + p)]
            nested = name.lower().endswith(".zip") and not Path(name).name.startswith("._")
            if not matches and not nested:
                continue
            if info.file_size > LIMIT:
                raise ValueError("Archive member exceeds size limit")
            raw = archive.read(info)
            for path in matches:
                if path in found and raw != found[path]:
                    raise ValueError(f"Ambiguous source file: {path}")
                found[path] = raw
            if nested and not set(needed).issubset(found):
                find_members(raw, needed, found, depth + 1)

def download(key, root):
    location, needed = DATASETS[key]
    url = BASE + location
    data = fetch(url)
    found = {}
    find_members(data, needed, found)
    if set(found) != set(needed):
        raise ValueError(f"{key}: missing {set(needed) - set(found)}")
    output = root / key
    sums = {}
    for path, raw in found.items():
        dest = output / path
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(raw)
        sums[path] = hashlib.sha256(raw).hexdigest()
    manifest = {"source": url, "archive_sha256": hashlib.sha256(data).hexdigest(), "files": sums}
    (output / "checksums.json").write_text(json.dumps(manifest, indent=2, sort_keys=True) + "\n")
    print(key, json.dumps(manifest, sort_keys=True))

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("dataset", choices=[*DATASETS, "all"])
    parser.add_argument("--out", type=Path, default=Path("data"))
    args = parser.parse_args()
    for key in DATASETS if args.dataset == "all" else [args.dataset]:
        download(key, args.out)

if __name__ == "__main__":
    main()
