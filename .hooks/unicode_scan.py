#!/usr/bin/env python3
# hook: unicode-scan
# mode: gate
# events: pre-commit
"""Block staged text files containing Trojan Source bidi overrides or zero-width obfuscation."""
import os
import re
import subprocess
import sys

GIT_TIMEOUT_SECONDS = 5
MAX_BYTES = 2_000_000

BINARY_EXTENSIONS = {
    ".png", ".jpg", ".jpeg", ".gif", ".webp", ".ico", ".svgz",
    ".woff", ".woff2", ".ttf", ".eot", ".otf",
    ".pdf", ".zip", ".gz", ".jar", ".class", ".exe", ".dll",
}

FORBIDDEN_CODEPOINTS = {
    0x202A: "U+202A LRE (Left-to-Right Embedding)",
    0x202B: "U+202B RLE (Right-to-Left Embedding)",
    0x202C: "U+202C PDF (Pop Directional Formatting)",
    0x202D: "U+202D LRO (Left-to-Right Override)",
    0x202E: "U+202E RLO (Right-to-Left Override)",
    0x2066: "U+2066 LRI (Left-to-Right Isolate)",
    0x2067: "U+2067 RLI (Right-to-Left Isolate)",
    0x2068: "U+2068 FSI (First Strong Isolate)",
    0x2069: "U+2069 PDI (Pop Directional Isolate)",
    0x200E: "U+200E LRM (Left-to-Right Mark)",
    0x200F: "U+200F RLM (Right-to-Left Mark)",
    0x061C: "U+061C ALM (Arabic Letter Mark)",
    0x200B: "U+200B ZWSP (Zero-Width Space)",
    0x200C: "U+200C ZWNJ (Zero-Width Non-Joiner)",
    0x200D: "U+200D ZWJ (Zero-Width Joiner)",
    0x2060: "U+2060 WJ (Word Joiner)",
    0xFEFF: "U+FEFF ZWNBSP / Mid-file BOM",
    0x00AD: "U+00AD SHY (Soft Hyphen)",
    0x180E: "U+180E MVS (Mongolian Vowel Separator)",
}


class ScanError(Exception):
    """Raised when staged objects cannot be reliably inspected."""


def git_output(args, data=None):
    try:
        result = subprocess.run(
            ["git", "--no-replace-objects", "--no-lazy-fetch", "--no-optional-locks", *args],
            input=data,
            capture_output=True,
            timeout=GIT_TIMEOUT_SECONDS,
        )
    except (OSError, subprocess.TimeoutExpired) as exc:
        raise ScanError("Git inspection was unavailable or timed out") from exc
    if result.returncode:
        raise ScanError("Git inspection failed")
    return result.stdout


def staged_entries():
    raw = git_output([
        "diff", "--cached", "--raw", "-z", "--no-abbrev",
        "--no-renames", "--no-ext-diff", "--no-textconv",
        "--ignore-submodules=none", "--diff-filter=ACMTU",
    ])
    if not raw:
        return []
    parts = raw.split(b"\0")
    if parts[-1] or len(parts) % 2 != 1:
        raise ScanError("Invalid staged change listing")
    entries = []
    for pos in range(0, len(parts) - 1, 2):
        header, path = parts[pos:pos + 2]
        fields = header[1:].split() if header.startswith(b":") else []
        if len(fields) != 5 or not path:
            raise ScanError("Invalid staged change entry")
        _, mode, _, oid, status = fields
        if (mode not in (b"100644", b"100755", b"120000")
                or status not in (b"A", b"C", b"M", b"T")
                or not re.fullmatch(rb"(?:[0-9a-f]{40}|[0-9a-f]{64})", oid)
                or not oid.strip(b"0")):
            raise ScanError("Unsupported or unresolved staged entry: " + ascii(os.fsdecode(path)))
        entries.append((os.fsdecode(path), oid))
    return entries


def is_binary_path(path):
    _, ext = os.path.splitext(path.lower())
    return ext in BINARY_EXTENSIONS


def read_blob(oid):
    out = git_output(["cat-file", "blob", oid.decode("ascii")])
    if len(out) > MAX_BYTES:
        return out[:MAX_BYTES + 1]
    return out


def scan_bytes(path, raw):
    if is_binary_path(path) or b"\x00" in raw:
        return []
    if len(raw) > MAX_BYTES:
        raise ScanError("Text blob exceeds scan limit: " + ascii(path))
    if raw.startswith(b"\xef\xbb\xbf"):
        raw = raw[3:]
    text = raw.decode("utf-8", errors="surrogateescape")
    hits = []
    for lineno, line in enumerate(text.splitlines(), 1):
        for col, ch in enumerate(line, 1):
            desc = FORBIDDEN_CODEPOINTS.get(ord(ch))
            if desc:
                hits.append((path, lineno, col, desc))
    return hits


def scan_file(path):
    try:
        with open(path, "rb") as fh:
            raw = fh.read(MAX_BYTES + 1)
    except OSError as exc:
        raise ScanError("Cannot read file: " + ascii(path)) from exc
    return scan_bytes(path, raw)


def main(argv):
    hits = []
    try:
        if argv == ["--staged"]:
            for path, oid in staged_entries():
                if not is_binary_path(path):
                    hits.extend(scan_bytes(path, read_blob(oid)))
        elif any(arg.startswith("--") for arg in argv):
            raise ScanError("Use --staged alone or pass explicit file paths")
        else:
            for path in argv:
                hits.extend(scan_file(path))
    except ScanError as exc:
        print("unicode-scan: REVIEW REQUIRED - " + str(exc), file=sys.stderr)
        return 2
    if hits:
        print("unicode-scan: BLOCKED - bidirectional or zero-width characters detected:", file=sys.stderr)
        for path, lineno, col, desc in hits:
            print(f"  {ascii(path)}:{lineno}:{col}: {desc}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
