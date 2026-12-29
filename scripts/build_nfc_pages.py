#!/usr/bin/env python3
"""Generate clean GitHub Pages static routes (/01/index.html .. /19/index.html)
and nfc-urls.csv for writing onto NTAG215 NFC tags."""

from __future__ import annotations

import csv
import html
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_PATH = ROOT / "data" / "cadets.json"


def build_redirect_html(cadet: dict, info: dict) -> str:
    cid = html.escape(str(cadet["id"]))
    code = html.escape(str(cadet["code"]))
    name = html.escape(str(cadet["name"]))
    cohort = html.escape(str(info["cohort"]))
    school = html.escape(str(info["school"]))
    program = html.escape(str(info["program"]))
    base_url = info["baseUrl"].rstrip("/")
    og_image = f"{base_url}/assets/og-badge.jpg"
    canonical = f"{base_url}/{cid}/"
    target = f"../?id={cid}"
    title = f"{code} — {name} | {cohort} {program}"
    desc = f"{school}, {program}, {cohort} — албаны үнэмлэхний NFC дижитал хуудас (OPSEC хамгаалалттай)."

    return f"""<!doctype html>
<html lang="mn">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{title}</title>
  <meta name="description" content="{desc}">
  <meta property="og:title" content="{title}">
  <meta property="og:description" content="{desc}">
  <meta property="og:image" content="{og_image}">
  <meta property="og:url" content="{canonical}">
  <meta name="theme-color" content="#0d0f12">
  <meta http-equiv="refresh" content="0; url={target}">
  <link rel="icon" type="image/png" href="../assets/favicon.png">
  <style>
    body {{
      margin: 0;
      min-height: 100svh;
      display: grid;
      place-items: center;
      background: #0d0f12;
      color: #d5dae2;
      font-family: system-ui, -apple-system, sans-serif;
      text-align: center;
      padding: 1.5rem;
    }}
    a {{ color: #dfb972; }}
  </style>
  <script>location.replace({json.dumps(target)});</script>
</head>
<body>
  <p><strong>{code}</strong> — хуудас нээгдэж байна…<br><a href="{target}">Энд дарж үргэлжлүүлнэ үү</a></p>
</body>
</html>
"""


def main() -> None:
    data = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    info = data["classInfo"]
    base_url = info["baseUrl"].rstrip("/")
    cadets = data["cadets"]

    rows = []
    for cadet in cadets:
        cid = str(cadet["id"]).strip()
        folder = ROOT / cid
        folder.mkdir(parents=True, exist_ok=True)
        (folder / "index.html").write_text(
            build_redirect_html(cadet, info), encoding="utf-8"
        )
        short_url = f"{base_url}/{cid}"
        rows.append((cid, cadet["code"], cadet["name"], cadet["role"], short_url))

    csv_path = ROOT / "nfc-urls.csv"
    with csv_path.open("w", encoding="utf-8-sig", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(["ID", "Code", "Name", "Role", "NFC_URL"])
        writer.writerows(rows)

    print(f"Generated {len(rows)} cadet redirect pages and {csv_path.name}.")


if __name__ == "__main__":
    main()
