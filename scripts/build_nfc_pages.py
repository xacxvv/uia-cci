#!/usr/bin/env python3
"""Generate clean GitHub Pages static routes (/01/index.html .. /19/index.html),
offline vector QR codes (assets/qr/01.svg .. 19.svg), and nfc-urls.csv.

The physical NFC URLs NEVER contain the changing cohort number (319/329/339/349),
so the same tags and QR codes stay valid all 4 years until graduation!
"""

from __future__ import annotations

import csv
import html
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_PATH = ROOT / "data" / "cadets.json"
QR_DIR = ROOT / "assets" / "qr"


def get_cohort_code(info: dict) -> str:
    year = str(info.get("currentYear", 1))
    mapping = info.get("cohortByYear", {})
    return str(mapping.get(year, "319"))


def build_redirect_html(cadet: dict, info: dict, cohort_code: str) -> str:
    cid = html.escape(str(cadet["id"]))
    code = html.escape(f"{cohort_code}-{cid}")
    name = html.escape(str(cadet["name"]))
    cohort = html.escape(f"{cohort_code}-р дамжаа")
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
  <meta name="theme-color" content="#0c0e11">
  <meta http-equiv="refresh" content="0; url={target}">
  <link rel="icon" type="image/png" href="../assets/favicon.png">
  <style>
    body {{
      margin: 0;
      min-height: 100svh;
      display: grid;
      place-items: center;
      background: #0c0e11;
      color: #d5dae2;
      font-family: system-ui, -apple-system, sans-serif;
      text-align: center;
      padding: 1.5rem;
    }}
    a {{ color: #ecd194; }}
  </style>
  <script>location.replace({json.dumps(target)});</script>
</head>
<body>
  <p><strong>{code}</strong> — хуудас нээгдэж байна…<br><a href="{target}">Энд дарж үргэлжлүүлнэ үү</a></p>
</body>
</html>
"""


def generate_qr_svg(url: str, out_path: Path) -> bool:
    try:
        import segno
    except ImportError:
        return False

    qr = segno.make(url, error="m")
    qr.save(
        str(out_path),
        scale=6,
        border=2,
        dark="#0d1014",
        light="#f5f0e6",
        svgclass="qr-svg",
        xmldecl=False,
    )
    return True


def main() -> None:
    data = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    info = data["classInfo"]
    cohort_code = get_cohort_code(info)
    base_url = info["baseUrl"].rstrip("/")
    cadets = data["cadets"]

    QR_DIR.mkdir(parents=True, exist_ok=True)
    qr_count = 0
    rows = []

    for cadet in cadets:
        cid = str(cadet["id"]).strip()
        code = f"{cohort_code}-{cid}"
        folder = ROOT / cid
        folder.mkdir(parents=True, exist_ok=True)
        (folder / "index.html").write_text(
            build_redirect_html(cadet, info, cohort_code), encoding="utf-8"
        )
        short_url = f"{base_url}/{cid}"
        if generate_qr_svg(short_url, QR_DIR / f"{cid}.svg"):
            qr_count += 1
        rows.append((cid, code, cadet["name"], cadet["role"], short_url))

    csv_path = ROOT / "nfc-urls.csv"
    with csv_path.open("w", encoding="utf-8-sig", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(["ID", "CurrentCode", "Name", "Role", "Permanent_NFC_URL"])
        writer.writerows(rows)

    print(
        f"Generated {len(rows)} cadet redirect pages (cohort {cohort_code}), "
        f"{qr_count} QR SVGs, and {csv_path.name}."
    )
    if qr_count == 0:
        print("Note: install 'segno' (pip install segno) to regenerate QR SVGs.")


if __name__ == "__main__":
    main()
