#!/usr/bin/env python3
"""
slop_scan.py - lint a frontend project for common "AI slop" tells.

Mechanical checks only; every hit needs human (or model) judgment.

Usage:
  python slop_scan.py <project-dir> [--lang en,ro] [--min-font 16]
                      [--exclude dir1,dir2] [--json] [--allow-em-dash]
                      [--max-per-rule 40]

Checks
  copy      generic marketing phrases (EN/RO), generic CTA labels,
            placeholder content, unsourced-looking stats
  punct     em dashes in user-facing files
  type      font sizes below the minimum (px/rem in CSS, Tailwind text-xs/sm)
  visual    gradient text, big blurs/blobs, glassmorphism, glow shadows,
            purple/pink gradient utilities, decorative pulse/bounce
  motion    animation present but no prefers-reduced-motion handling
Exit code is 0 always; this is a report, not a gate.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import sys
from collections import defaultdict

DEFAULT_EXCLUDES = {
    "node_modules", ".git", ".next", "dist", "build", "out", ".vercel",
    ".claude", "coverage", ".turbo", ".svelte-kit", ".astro", ".nuxt",
    ".output", "vendor", "__pycache__",
}

CONTENT_EXT = {".tsx", ".jsx", ".ts", ".js", ".mjs", ".vue", ".svelte",
               ".astro", ".html", ".htm", ".md", ".mdx", ".json", ".yaml",
               ".yml", ".liquid", ".hbs", ".njk", ".php", ".erb"}
STYLE_EXT = {".css", ".scss", ".sass", ".less", ".pcss"}
MARKUP_EXT = {".tsx", ".jsx", ".vue", ".svelte", ".astro", ".html", ".htm"}
SKIP_FILES = {"package-lock.json", "yarn.lock", "pnpm-lock.yaml",
              "tsconfig.json", "package.json", "checksums.json",
              "AGENTS.md", "CLAUDE.md", "README.md", "CHANGELOG.md",
              "CONTRIBUTING.md", "LICENSE.md", "design-qa.md"}

PHRASES = {
    "en": [
        r"unlock(?:s|ing)?", r"unleash(?:es|ing)?", r"empower(?:s|ing|ment)?",
        r"elevate(?:s|d)?", r"supercharg\w*", r"revolutioni[sz]\w*",
        r"transform your (?:business|workflow|company)", r"reimagin\w*",
        r"redefin\w*", r"game[- ]chang\w*", r"next[- ]level",
        r"cutting[- ]edge", r"state[- ]of[- ]the[- ]art", r"best[- ]in[- ]class",
        r"world[- ]class", r"seamless(?:ly)?", r"effortless(?:ly)?",
        r"robust", r"holistic", r"synerg\w*", r"harness(?:ing)? the power",
        r"tailored solutions?", r"innovative solutions?",
        r"in today'?s (?:fast[- ]paced|digital|ever[- ]changing)",
        r"ever[- ]evolving", r"navigat\w* the complexit\w*",
        r"at the intersection of", r"we(?:'re| are) passionate about",
        r"look no further", r"take (?:it|your \w+) to the next level",
        r"the future of \w+ is", r"your trusted partner", r"one[- ]stop[- ]shop",
        r"\bdelve\b", r"dive (?:deep )?into", r"it'?s not just", r"whether you'?re",
        r"and so much more", r"leverag(?:e|es|ing)",
        r"(?<!user )(?<!customer )(?<!buyer )journey",
        r"empowering businesses", r"digital transformation",
    ],
    "ro": [
        r"soluții inovatoare", r"solutii inovatoare", r"soluții personalizate",
        r"transformare digitală", r"partenerul (?:tău|dumneavoastră) de încredere",
        r"la cel mai înalt nivel", r"de ultimă generație", r"de neegalat",
        r"(?:la )?nivelul următor", r"în era digitală",
        r"într-o lume în continuă schimbare", r"pasionați de", r"sinergi\w*",
        r"servicii de calitate", r"echipă dinamică", r"alături de tine la fiecare pas",
        r"deblocheaz\w* potențialul", r"a livra valoare", r"face sens",
        r"la finalul zilei",
    ],
}

GENERIC_CTA = [r"learn more", r"get started", r"click here", r"read more",
               r">\s*submit\s*<", r"afl[ăa] mai multe", r"click aici",
               r"începe acum"]
PLACEHOLDER = [r"lorem ipsum", r"john doe", r"jane doe", r"\bacme\b",
               r"placeholder text", r"\bTODO\b.*copy"]
STATS = r"(?<![\w#.-])(?:\d{1,3}(?:[.,]\d+)?\s?(?:x|×)(?![\w-])|\d{2,}\s?\+(?!\w)|99(?:\.\d+)?\s?%)"

COMMENT_LINE = re.compile(r"^\s*(?://|/\*|\*|\{/\*|<!--|#)")


def iter_files(root, excludes):
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in dirnames if d not in excludes]
        for fn in filenames:
            if fn in SKIP_FILES:
                continue
            ext = os.path.splitext(fn)[1].lower()
            if ext in CONTENT_EXT or ext in STYLE_EXT:
                yield os.path.join(dirpath, fn), ext


def font_px(value: str):
    m = re.match(r"\s*([\d.]+)\s*(px|rem)\s*$", value)
    if not m:
        return None
    n = float(m.group(1))
    return n if m.group(2) == "px" else n * 16


def main():
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("root")
    ap.add_argument("--lang", default="en,ro")
    ap.add_argument("--min-font", type=float, default=16)
    ap.add_argument("--exclude", default="")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--allow-em-dash", action="store_true")
    ap.add_argument("--max-per-rule", type=int, default=40)
    args = ap.parse_args()

    excludes = set(DEFAULT_EXCLUDES) | {e for e in args.exclude.split(",") if e}
    langs = [l.strip() for l in args.lang.split(",") if l.strip()]
    phrase_res = [(lang, re.compile(rf"(?<![\w-])(?:{p})(?![\w-])", re.I))
                  for lang in langs for p in PHRASES.get(lang, [])]
    cta_res = [re.compile(p, re.I) for p in GENERIC_CTA]
    ph_res = [re.compile(p, re.I) for p in PLACEHOLDER]
    stats_re = re.compile(STATS, re.I)

    visual_rules = [
        ("gradient text", re.compile(r"background-clip\s*:\s*text|bg-clip-text", re.I)),
        ("large blur / blob", re.compile(r"filter\s*:\s*blur\(\s*(?:[4-9]\d|\d{3,})px|blur-(?:2xl|3xl)", re.I)),
        ("glassmorphism (backdrop blur)", re.compile(r"backdrop-filter\s*:\s*blur|backdrop-blur", re.I)),
        ("glow shadow", re.compile(r"box-shadow\s*:[^;]*(?<![\d.]\s)\b0\s+0\s+(?:[3-9]\d|\d{3,})px", re.I)),
        ("purple/pink gradient utility", re.compile(r"(?:from|via|to)-(?:purple|violet|fuchsia|pink|indigo)-\d{3}", re.I)),
        ("decorative pulse/bounce", re.compile(r"animate-(?:pulse|bounce|ping|spin)\b", re.I)),
        ("conic/mesh gradient", re.compile(r"conic-gradient|radial-gradient\([^)]*(?:purple|violet|#8b5cf6|#a855f7|#ec4899)", re.I)),
    ]
    tw_small = re.compile(r"(?<![\w-])text-(?:xs|sm|\[(?:1[0-5]|[0-9])px\])(?![\w-])")
    css_font = re.compile(r"font-size\s*:\s*([^;}{]+)", re.I)
    motion_re = re.compile(r"@keyframes|animation\s*:|transition\s*:|requestAnimationFrame|gsap|framer-motion|motion\.", re.I)
    reduced_re = re.compile(r"prefers-reduced-motion|useReducedMotion|reducedMotion", re.I)

    findings = defaultdict(list)
    has_motion = False
    has_reduced = False
    files_scanned = 0

    for path, ext in iter_files(args.root, excludes):
        rel = os.path.relpath(path, args.root)
        try:
            with open(path, encoding="utf-8", errors="ignore") as fh:
                lines = fh.read().splitlines()
        except OSError:
            continue
        files_scanned += 1
        is_style = ext in STYLE_EXT
        is_markup = ext in MARKUP_EXT
        for i, line in enumerate(lines, 1):
            if len(line) > 2000:
                line = line[:2000]
            snippet = line.strip()[:160]
            if motion_re.search(line):
                has_motion = True
            if reduced_re.search(line):
                has_reduced = True

            # Styles: CSS and inline/utility classes
            if is_style or is_markup:
                for m in css_font.finditer(line):
                    val = m.group(1)
                    for part in re.findall(r"[\d.]+\s*(?:px|rem)", val):
                        px = font_px(part)
                        if px is not None and px < args.min_font and "clamp" not in val.lower():
                            findings["type: font below minimum"].append((rel, i, snippet))
                            break
                    else:
                        if "clamp" in val.lower():
                            nums = [font_px(p) for p in re.findall(r"[\d.]+\s*(?:px|rem)", val)]
                            nums = [n for n in nums if n is not None]
                            if nums and nums[0] < args.min_font:
                                findings["type: font below minimum"].append((rel, i, snippet))
                for name, rx in visual_rules:
                    if rx.search(line):
                        findings[f"visual: {name}"].append((rel, i, snippet))
            if is_markup and tw_small.search(line):
                findings["type: small Tailwind text size"].append((rel, i, snippet))

            if is_style:
                continue
            if COMMENT_LINE.match(line):
                continue

            # Copy checks on content files
            for lang, rx in phrase_res:
                m = rx.search(line)
                if m:
                    findings[f"copy: generic phrase ({lang})"].append((rel, i, f"[{m.group(0)}] {snippet}"))
                    break
            if not args.allow_em_dash and "—" in line:
                findings["punct: em dash"].append((rel, i, snippet))
            for rx in cta_res:
                if rx.search(line):
                    findings["copy: generic CTA label"].append((rel, i, snippet))
                    break
            for rx in ph_res:
                if rx.search(line):
                    findings["copy: placeholder content"].append((rel, i, snippet))
                    break
            m = stats_re.search(line)
            if m and not re.search(r"\d+\s?[x×]\s?\d+|0x[0-9a-f]", line, re.I):
                findings["proof: stat needs a source"].append((rel, i, f"[{m.group(0)}] {snippet}"))

    if has_motion and not has_reduced:
        findings["motion: no prefers-reduced-motion handling"].append(
            (".", 0, "Animations/transitions found but no reduced-motion rule anywhere"))

    if args.json:
        out = {k: [{"file": f, "line": l, "text": t} for f, l, t in v]
               for k, v in sorted(findings.items())}
        json.dump({"files_scanned": files_scanned, "findings": out}, sys.stdout,
                  ensure_ascii=False, indent=2)
        print()
        return

    total = sum(len(v) for v in findings.values())
    print(f"slop_scan: {files_scanned} files scanned, {total} hits in {len(findings)} rules\n")
    for rule in sorted(findings):
        hits = findings[rule]
        print(f"## {rule}  ({len(hits)})")
        for f, l, t in hits[: args.max_per_rule]:
            print(f"  {f}:{l}  {t}")
        if len(hits) > args.max_per_rule:
            print(f"  ... {len(hits) - args.max_per_rule} more")
        print()
    if not findings:
        print("No mechanical tells found. Still do the visual and copy review by eye.")
    print("Reminder: hits are candidates, not verdicts. Triage each in context.")


if __name__ == "__main__":
    main()
