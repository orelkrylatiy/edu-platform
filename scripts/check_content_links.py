"""Check HTTP(S) links in public courses and the review bank (not private packs)."""

import json
import re
import subprocess
import time
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ("content/courses", "content/system-analyst")
URL = re.compile(r'https?://[^\s<>"\x60\\\])]+')
DEAD = {404, 410}
RETRYABLE = DEAD | {408, 425, 429, 500, 502, 503, 504}


def strings(value, location):
    """Yield decoded JSON strings with their field locations."""
    if isinstance(value, str):
        yield value, location
    elif isinstance(value, dict):
        for key, child in value.items():
            yield from strings(child, f"{location}.{key}")
    elif isinstance(value, list):
        for index, child in enumerate(value):
            yield from strings(child, f"{location}[{index}]")


def collect_links(root=ROOT):
    links = defaultdict(set)
    for folder in PUBLIC:
        directory = root / folder
        if not directory.is_dir():
            raise ValueError(f"Missing {folder}; run scripts/materialize_content.py first")
        for path in sorted(directory.rglob("*")):
            if not path.is_file() or path.suffix not in {".json", ".md"}:
                continue
            relative = str(path.relative_to(root))
            body = path.read_text(encoding="utf-8")
            if path.suffix == ".json":
                sources = strings(json.loads(body), relative)
            else:
                sources = (
                    (line, f"{relative}:{number}")
                    for number, line in enumerate(body.splitlines(), 1)
                )
            for text, location in sources:
                for match in URL.finditer(text):
                    url = match.group().rstrip(".,;")
                    links[url].add(location)
    # The review bank lives in the application branch, not generated course content.
    bank = root / "src/features/review/review-bank.js"
    if bank.is_file():
        relative = str(bank.relative_to(root))
        for number, line in enumerate(bank.read_text(encoding="utf-8").splitlines(), 1):
            for match in URL.finditer(line):
                links[match.group().rstrip(".,;")].add(f"{relative}:{number}")
    return links


def request(url):
    """Use GET rather than HEAD, follow redirects, and keep curl's exit code."""
    result = subprocess.run(
        [
            "curl",
            "--disable",
            "--silent",
            "--show-error",
            "--location",
            "--globoff",
            "--proto",
            "=http,https",
            "--proto-redir",
            "=http,https",
            "--connect-timeout",
            "5",
            "--max-time",
            "15",
            "--max-redirs",
            "8",
            "--user-agent",
            "edu-platform-link-check/1.0",
            "--output",
            "/dev/null",
            "--write-out",
            "%{http_code}\t%{num_redirects}\t%{url_effective}",
            "--",
            url,
        ],
        capture_output=True,
        text=True,
        check=False,
    )
    fields = result.stdout.split("\t", 2)
    if len(fields) != 3 or not fields[0].isdigit():
        return result.returncode or 1, 0, 0, url
    return result.returncode, int(fields[0]), int(fields[1]), fields[2]


def check(url):
    first = request(url)
    attempts = [first]
    if first[0] or first[1] in RETRYABLE:
        time.sleep(2)
        attempts.append(request(url))
    exit_code, status, _, _ = attempts[-1]
    if exit_code == 0 and 200 <= status < 300:
        verdict = "OK"
    elif len(attempts) == 2 and all(
        code == 0 and http in DEAD for code, http, _, _ in attempts
    ):
        verdict = "BROKEN"
    else:
        verdict = "UNVERIFIED"
    return verdict, attempts


def main():
    links = collect_links()
    if not links:
        raise SystemExit("No public HTTP(S) links found")
    totals = defaultdict(int)
    with ThreadPoolExecutor(max_workers=4) as executor:
        for url, (verdict, attempts) in zip(links, executor.map(check, links)):
            totals[verdict] += 1
            statuses = ", ".join(
                f"HTTP {status:03d} / curl {code} / redirects {redirects}"
                for code, status, redirects, _ in attempts
            )
            print(f"{verdict}: {url} [{statuses}]", flush=True)
            final_url = attempts[-1][3]
            if final_url != url:
                print(f"  Final URL: {final_url!r}")
            if verdict != "OK":
                for location in sorted(links[url]):
                    print(f"  {location!r}")
    print(
        f"Unique URLs: {len(links)} | OK: {totals['OK']} | "
        f"BROKEN: {totals['BROKEN']} | UNVERIFIED: {totals['UNVERIFIED']}"
    )
    if totals["UNVERIFIED"]:
        print("Unverified links require manual review; not proof of a broken link.")
    if not totals["OK"] and not totals["BROKEN"]:
        print("No conclusive HTTP results; check runner connectivity.")
        return 1
    return int(bool(totals["BROKEN"]))


if __name__ == "__main__":
    raise SystemExit(main())
