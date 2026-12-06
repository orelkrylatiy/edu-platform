"""Materialize the reviewed public content snapshot without touching private packs."""
import io
import re
import shutil
import subprocess
import tarfile
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ("content/courses", "content/system-analyst")


def git(*args: str) -> bytes:
    return subprocess.check_output(["git", "-C", str(ROOT), *args])


def main() -> None:
    revision = (ROOT / "content.lock").read_text(encoding="utf-8").strip()
    if not re.fullmatch(r"[0-9a-f]{40}", revision):
        raise SystemExit("content.lock must contain a full Git commit SHA")
    if subprocess.run(
        ["git", "-C", str(ROOT), "cat-file", "-e", revision + "^{commit}"],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=False,
    ).returncode:
        try:
            git("fetch", "--no-tags", "origin", revision)
        except subprocess.CalledProcessError:
            # GitLab mirrors may not mirror the independent content branch.
            git("fetch", "--no-tags", "https://github.com/orelkrylatiy/edu-platform.git", revision)
    archive = git("archive", revision, *PUBLIC)
    with tempfile.TemporaryDirectory(dir=ROOT) as folder:
        stage = Path(folder)
        with tarfile.open(fileobj=io.BytesIO(archive)) as tar:
            for member in tar:
                path = Path(member.name)
                if path.is_absolute() or ".." in path.parts or not (
                    member.isdir() or member.isfile()
                ):
                    raise ValueError(f"Unsafe archive entry: {member.name}")
                target = stage / path
                if member.isdir():
                    target.mkdir(parents=True, exist_ok=True)
                else:
                    target.parent.mkdir(parents=True, exist_ok=True)
                    stream = tar.extractfile(member)
                    if stream is None:
                        raise ValueError(f"Missing archive entry: {member.name}")
                    target.write_bytes(stream.read())
        for relative in PUBLIC:
            if not (stage / relative).is_dir():
                raise ValueError(f"Missing content directory: {relative}")
        for relative in PUBLIC:
            target = ROOT / relative
            target.parent.mkdir(parents=True, exist_ok=True)
            if target.exists():
                shutil.rmtree(target)
            shutil.move(str(stage / relative), str(target))
    print(f"Materialized public courses at {revision}")


if __name__ == "__main__":
    main()
