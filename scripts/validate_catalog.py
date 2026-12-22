#!/usr/bin/env python3
"""Validate the Decode lineup: 23 suite apps plus the launcher utility."""
import json
import re
import sys
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
CATALOG = ROOT / "data" / "software.json"
REQUIRED = {
    "number", "slug", "name", "icon", "hero", "category", "kind", "tagline",
    "description", "platforms", "installers", "license", "licenseUrl",
    "websiteUrl", "sourceUrl", "downloadUrl", "tags", "stage", "featured",
}
OPTIONAL = {"downloadWindows", "downloadWindowsExe", "downloadLinux", "downloadMacOS"}
EXPECTED_ORDER = [
    "decode-photo", "decode-vector", "decode-film", "decode-light",
    "decode-pdf", "decode-effect", "decode-design", "decode-fig",
    "decode-sound", "decode-word", "decode-deck", "decode-cad",
    "decode-grid", "decode-craft", "decode-craftx", "decode-clip",
    "decode-ani", "decode-texture", "decode-material", "decode-anything",
    "decode-loop", "decode-stencil", "decode-font", "decode-launcher",
]
# Apps compiled by .github/workflows/build-apps.yml (Linux + Windows packages
# published on the hub releases). The rest are source-only for now.
WITH_INSTALLERS = set(EXPECTED_ORDER[:13]) | {"decode-ani", "decode-texture", "decode-material", "decode-anything", "decode-loop", "decode-stencil", "decode-font"} | {"decode-launcher"}
SLUG_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")


def is_https(value):
    if not isinstance(value, str) or not value.strip():
        return False
    parsed = urlparse(value.strip())
    return parsed.scheme == "https" and bool(parsed.netloc)


def main():
    errors = []
    if not CATALOG.exists():
        print("ERRO: data/software.json não foi encontrado.")
        return 1
    try:
        items = json.loads(CATALOG.read_text(encoding="utf-8"))
    except Exception as exc:
        print(f"ERRO: {exc}")
        return 1
    if not isinstance(items, list):
        print("ERRO: raiz deve ser lista.")
        return 1
    if [item.get("slug") for item in items if isinstance(item, dict)] != EXPECTED_ORDER:
        errors.append(f"ordem do lineup deve ser {EXPECTED_ORDER}.")

    seen_slugs = set()
    for idx, item in enumerate(items, 1):
        prefix = f"Registro #{idx}"
        if not isinstance(item, dict):
            errors.append(f"{prefix}: deve ser um objeto.")
            continue
        missing = REQUIRED - set(item.keys())
        if missing:
            errors.append(f"{prefix}: campos obrigatórios ausentes: {sorted(missing)}.")
            continue
        extra = set(item.keys()) - REQUIRED - OPTIONAL
        if extra:
            errors.append(f"{prefix}: campos desconhecidos: {sorted(extra)}.")
        slug = item.get("slug", "")
        if not SLUG_RE.match(slug):
            errors.append(f"{prefix}: slug inválido: {slug!r}.")
        if slug in seen_slugs:
            errors.append(f"{prefix}: slug duplicado: {slug!r}.")
        seen_slugs.add(slug)
        if item.get("number") != f"{idx:02d}":
            errors.append(f"{prefix}: number deve ser {idx:02d}.")
        if bool(item.get("installers")) != (slug in WITH_INSTALLERS):
            errors.append(f"{prefix}: installers inconsistente com o workflow de build.")
        for asset_field in ("icon", "hero"):
            asset = item.get(asset_field) or ""
            if asset and not (ROOT / asset).is_file():
                errors.append(f"{prefix}: {asset_field} não existe no repo: {asset}.")
        external = {"decode-ani", "decode-texture", "decode-material",
                    "decode-anything", "decode-loop", "decode-stencil", "decode-font"}
        if slug not in external and slug != "decode-launcher" and not (ROOT / "apps" / slug).is_dir():
            errors.append(f"{prefix}: diretório apps/{slug} não existe.")
        for url_field in ("licenseUrl", "websiteUrl", "sourceUrl", "downloadUrl"):
            val = item.get(url_field)
            if not is_https(val):
                errors.append(f"{prefix}: {url_field} deve ser uma URL HTTPS válida.")
            elif "storytold" in val.lower() or "artcraft" in val.lower():
                errors.append(f"{prefix}: {url_field} contém referência não permitida: {val}.")

    if errors:
        print("Validação do catálogo Decode: FALHOU")
        for err in errors:
            print(f" - {err}")
        return 1

    print(f"Validação do catálogo Decode: OK — {len(items)} registros "
          "(23 aplicativos + Decode Launcher).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
