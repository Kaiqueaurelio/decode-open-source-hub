#!/usr/bin/env python3
"""Regenerate the static fallback cards in index.html from data/software.json.

The page renders cards from the catalog with JavaScript; the static copies
keep the lineup visible (and crawlable) before/without that fetch.
Run from anywhere: python3 scripts/update_static_cards.py
"""
import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ACCENTS = {
    "decode-photo": "#3b82f6", "decode-vector": "#ff6b4a", "decode-film": "#a855f7",
    "decode-light": "#f59e0b", "decode-pdf": "#00d2ff", "decode-effect": "#ff3b88",
    "decode-design": "#8b5cf6", "decode-fig": "#00e599", "decode-sound": "#38bdf8",
    "decode-word": "#60a5fa", "decode-deck": "#f43f5e", "decode-cad": "#14b8a6",
    "decode-grid": "#22c55e", "decode-craft": "#a855f7", "decode-craftx": "#ec4899",
    "decode-clip": "#06b6d4", "decode-launcher": "#fbbf24",
}
ICON_BG = {
    "decode-photo": "#0f2042", "decode-vector": "#3d1e15", "decode-film": "#2d1645",
    "decode-light": "#382305", "decode-pdf": "#062b36", "decode-effect": "#3b0c1e",
    "decode-design": "#231545", "decode-fig": "#053322", "decode-sound": "#082838",
    "decode-word": "#112242", "decode-deck": "#380d17", "decode-cad": "#092e29",
    "decode-grid": "#093315", "decode-craft": "#2e1065", "decode-craftx": "#500724",
    "decode-clip": "#083344", "decode-launcher": "#382905",
}


def esc(value):
    return html.escape(str(value), quote=True)


def card(item):
    slug = item["slug"]
    accent = ACCENTS.get(slug, "#2d81ff")
    clean = item["name"].replace("Decode ", "").replace("Decode", "")
    if item.get("hero"):
        media = (f'<img class="card-hero-img" src="{esc(item["hero"])}" '
                 f'alt="Tela do {esc(item["name"])}" loading="lazy">')
    else:
        media = (f'<span class="card-hero-fallback" style="background:{ICON_BG.get(slug, "#112242")};">'
                 f'<img class="card-hero-icon" src="{esc(item["icon"])}" alt="" loading="lazy"></span>')
    platforms = "".join(
        f'<span class="card-platform">{esc(p)}</span>' for p in item["platforms"])
    availability = "Instaladores prontos" if item.get("installers") else "Código-fonte"
    return f'''      <article class="software-card app-{slug}" id="card-{slug}" data-slug="{slug}">
        <div class="card-eyebrow"><span class="card-number" style="background:{accent};">{esc(item["number"])}</span><span class="card-category">{esc(item["category"])}</span><a class="card-github-link" href="{esc(item["sourceUrl"])}" target="_blank" rel="noopener noreferrer">GITHUB ↗</a></div>
        <button type="button" class="card-media" data-open-modal="{slug}" aria-label="Explorar {esc(item["name"])}">{media}</button>
        <div class="card-main-content">
          <div class="card-icon-box" style="background:{ICON_BG.get(slug, "#112242")}; border-color:{accent}33;"><img class="card-app-icon-img" src="{esc(item["icon"])}" alt="" loading="lazy"></div>
          <div class="card-title-group">
            <h3 class="card-title"><span class="brand-prefix">Decode</span><span class="craft-suffix" style="color:{accent};">{esc(clean)}</span></h3>
            <p class="card-tagline">{esc(item["tagline"])}</p>
          </div>
        </div>
        <p class="card-meta-line"><span class="card-stage">{esc(item["stage"])}</span><span class="card-availability">{availability}</span>{platforms}</p>
        <div class="card-action-bar"><button type="button" class="card-btn-explore" data-open-modal="{slug}">Explorar {esc(item["name"])} →</button></div>
      </article>'''


def main():
    catalog = json.loads((ROOT / "data" / "software.json").read_text(encoding="utf-8"))
    cards = "\n".join(card(item) for item in catalog)
    index = ROOT / "index.html"
    page = index.read_text(encoding="utf-8")
    pattern = r"(<!-- static-cards:start -->).*?(<!-- static-cards:end -->)"
    if not re.search(pattern, page, flags=re.S):
        raise SystemExit("static-cards markers not found in index.html")
    page = re.sub(pattern, lambda m: f"{m.group(1)}\n{cards}\n      {m.group(2)}",
                  page, count=1, flags=re.S)
    index.write_text(page, encoding="utf-8")
    print(f"Static fallback cards updated: {len(catalog)} apps.")


if __name__ == "__main__":
    main()
