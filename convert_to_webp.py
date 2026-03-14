#!/usr/bin/env python3
"""
Convert all raster images in the project to WebP using ffmpeg, then update
every source-file reference to point at the new .webp files.

Requires: ffmpeg (already available on this system)
Usage:    python3 convert_to_webp.py
"""
from __future__ import annotations

import shutil
import subprocess
import sys
from pathlib import Path

# ── Config ────────────────────────────────────────────────────────────────────
ROOT = Path(__file__).parent.resolve()

IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".gif", ".bmp", ".tiff", ".tif"}

# Directories to skip when searching for images AND source files
SKIP_DIRS = {
    "node_modules", ".git", ".nuxt", "dist", "__pycache__",
    ".output", ".cache", "coverage",
}

# Source file extensions that may contain image references
SOURCE_EXTENSIONS = {
    ".vue", ".ts", ".tsx", ".js", ".jsx", ".mjs", ".mts",
    ".css", ".scss", ".sass", ".less", ".html", ".json",
}

WEBP_QUALITY = 85   # 0-100

FFMPEG = shutil.which("ffmpeg")
if not FFMPEG:
    print("ERROR: ffmpeg not found on PATH. Install it and re-run.", file=sys.stderr)
    sys.exit(1)


# ── Helpers ───────────────────────────────────────────────────────────────────
def should_skip(path: Path) -> bool:
    return any(part in SKIP_DIRS for part in path.parts)


def find_images(root: Path) -> list[Path]:
    images = []
    for p in root.rglob("*"):
        if p.is_file() and p.suffix.lower() in IMAGE_EXTENSIONS and not should_skip(p.relative_to(root)):
            images.append(p)
    return sorted(images)


def find_sources(root: Path) -> list[Path]:
    sources = []
    for p in root.rglob("*"):
        if p.is_file() and p.suffix.lower() in SOURCE_EXTENSIONS and not should_skip(p.relative_to(root)):
            sources.append(p)
    return sorted(sources)


def convert_image(src: Path) -> Path | None:
    """Convert *src* to WebP next to it using ffmpeg. Returns new path, or None on failure."""
    dest = src.with_suffix(".webp")
    if dest.exists():
        dest.unlink()
    try:
        result = subprocess.run(
            [
                FFMPEG, "-y",
                "-i", str(src),
                "-quality", str(WEBP_QUALITY),
                str(dest),
            ],
            capture_output=True,
            text=True,
        )
        if result.returncode != 0:
            raise RuntimeError(result.stderr.strip().splitlines()[-1] if result.stderr else "unknown error")
        return dest
    except Exception as exc:
        print(f"  ✗ Failed to convert {src.relative_to(ROOT)}: {exc}")
        return None


def update_references(source: Path, replacements: dict[str, str]) -> bool:
    """Replace every occurrence of old filename with new filename in *source*."""
    try:
        original = source.read_text(encoding="utf-8")
    except (UnicodeDecodeError, PermissionError):
        return False

    updated = original
    for old_name, new_name in replacements.items():
        updated = updated.replace(old_name, new_name)

    if updated != original:
        source.write_text(updated, encoding="utf-8")
        return True
    return False


# ── Main ──────────────────────────────────────────────────────────────────────
def main() -> None:
    images = find_images(ROOT)
    if not images:
        print("No raster images found.")
        return

    print(f"Found {len(images)} image(s) to convert:\n")

    # Map old filename → new filename  (just the basename, e.g. "Image2.jpeg" → "Image2.webp")
    # We also keep a map of full relative paths for reporting.
    replacements: dict[str, str] = {}   # old_name → new_name
    converted: list[tuple[Path, Path]] = []
    failed: list[Path] = []

    for img_path in images:
        rel = img_path.relative_to(ROOT)
        print(f"  Converting {rel} … ", end="", flush=True)
        dest = convert_image(img_path)
        if dest is not None:
            print(f"→ {dest.name}  ✓")
            # Record both the full relative path variant and bare filename variant
            old_name = img_path.name        # e.g. "Image2.jpeg"
            new_name = dest.name            # e.g. "Image2.webp"
            replacements[old_name] = new_name
            # Also handle if source files reference by stem+extension without ambiguity
            converted.append((img_path, dest))
        else:
            failed.append(img_path)

    # Delete originals that were successfully converted
    print()
    for old_path, _ in converted:
        old_path.unlink()
        print(f"  Deleted original: {old_path.relative_to(ROOT)}")

    # Update source file references
    print(f"\nUpdating source file references…\n")
    sources = find_sources(ROOT)
    updated_files: list[Path] = []
    for src in sources:
        if update_references(src, replacements):
            updated_files.append(src)
            print(f"  Updated: {src.relative_to(ROOT)}")

    # Summary
    print(f"""
────────────────────────────────────
  Converted : {len(converted)} image(s)
  Failed    : {len(failed)} image(s)
  Sources updated : {len(updated_files)} file(s)
────────────────────────────────────""")

    if failed:
        print("\nFailed images:")
        for f in failed:
            print(f"  {f.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
