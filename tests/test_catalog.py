"""Tests for the Decode lineup: 23 suite apps plus the launcher entry."""
import json
import subprocess
import sys
import unittest
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data" / "software.json"
EXPECTED_ORDER = [
    "decode-photo", "decode-vector", "decode-film", "decode-light",
    "decode-pdf", "decode-effect", "decode-design", "decode-fig",
    "decode-sound", "decode-word", "decode-deck", "decode-cad",
    "decode-grid", "decode-craft", "decode-craftx", "decode-clip",
    "decode-ani", "decode-texture", "decode-material", "decode-anything",
    "decode-loop", "decode-stencil", "decode-font", "decode-launcher",
]
WITH_INSTALLERS = set(EXPECTED_ORDER[:13]) | {"decode-ani", "decode-texture", "decode-material", "decode-anything", "decode-loop", "decode-stencil", "decode-font"} | {"decode-launcher"}


class CatalogTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.items = json.loads(DATA.read_text(encoding="utf-8"))
        cls.by_slug = {item["slug"]: item for item in cls.items}

    def test_lineup_order_and_numbers(self):
        self.assertEqual(len(self.items), 24)
        self.assertEqual([item["slug"] for item in self.items], EXPECTED_ORDER)
        self.assertEqual([item["number"] for item in self.items],
                         [f"{i:02d}" for i in range(1, 25)])
        apps = [item for item in self.items if item["kind"] == "Aplicativo Decode"]
        self.assertEqual(len(apps), 23)
        self.assertEqual(self.by_slug["decode-launcher"]["kind"], "Launcher")

    def test_slugs_and_names_are_unique(self):
        self.assertEqual(len({item["slug"] for item in self.items}), len(self.items))
        self.assertEqual(len({item["name"].casefold() for item in self.items}), len(self.items))

    def test_source_links_point_to_real_code(self):
        for item in self.items:
            slug = item["slug"]
            with self.subTest(app=item["name"]):
                if slug == "decode-cad":
                    self.assertEqual(item["sourceUrl"],
                                     "https://github.com/Kaiqueaurelio/decodecad")
                elif slug in {"decode-ani", "decode-texture", "decode-material",
                              "decode-anything", "decode-loop", "decode-stencil",
                              "decode-font"}:
                    self.assertTrue(item["sourceUrl"].startswith(
                        "https://github.com/Kaiqueaurelio/"))
                    self.assertTrue(item["installers"])
                elif slug == "decode-launcher":
                    self.assertTrue(item["sourceUrl"].endswith("/tree/main/launcher"))
                else:
                    self.assertTrue(
                        item["sourceUrl"].endswith(f"/tree/main/apps/{slug}"))
                    self.assertTrue((ROOT / "apps" / slug).is_dir())

    def test_installers_match_build_workflow(self):
        for item in self.items:
            with self.subTest(app=item["name"]):
                self.assertEqual(bool(item["installers"]),
                                 item["slug"] in WITH_INSTALLERS)
                if item["installers"]:
                    self.assertTrue(item["downloadUrl"].endswith("/releases/latest"))

    def test_licenses_are_real(self):
        self.assertEqual(self.by_slug["decode-clip"]["license"], "AGPL-3.0")
        self.assertTrue(self.by_slug["decode-clip"]["licenseUrl"].endswith(
            "/apps/decode-clip/LICENSE"))
        # DecodeCraftX has no LICENSE file yet; do not link to a missing one.
        self.assertEqual(self.by_slug["decode-craftx"]["license"], "Ver repositório")
        self.assertTrue(self.by_slug["decode-craftx"]["licenseUrl"].endswith(
            "/apps/decode-craftx/README.md"))

    def test_assets_exist(self):
        for item in self.items:
            with self.subTest(app=item["name"]):
                self.assertTrue((ROOT / item["icon"]).is_file(), item["icon"])
                if item["hero"]:
                    self.assertTrue((ROOT / item["hero"]).is_file(), item["hero"])

    def test_stage_platforms_and_tags(self):
        for item in self.items:
            with self.subTest(app=item["name"]):
                self.assertTrue(item["stage"].strip())
                self.assertTrue(item["platforms"])
                self.assertEqual(len(item["platforms"]), len(set(item["platforms"])))
                self.assertTrue(all(isinstance(tag, str) and tag.strip()
                                    for tag in item["tags"]))

    def test_launcher_links_and_disclosure(self):
        item = self.by_slug["decode-launcher"]
        self.assertEqual(item["license"], "MIT OR Apache-2.0")
        self.assertIn("early alpha", item["description"])
        for key in ("licenseUrl", "websiteUrl", "sourceUrl", "downloadUrl"):
            parsed = urlparse(item[key])
            self.assertEqual(parsed.scheme, "https")
            self.assertTrue(parsed.netloc)

    def test_page_structure_and_controls(self):
        page = (ROOT / "index.html").read_text(encoding="utf-8")
        script = (ROOT / "app.js").read_text(encoding="utf-8")
        stylesheet = (ROOT / "styles.css").read_text(encoding="utf-8")
        for marker in ('id="view-grid"', 'id="view-table"', 'id="status-tabs"',
                       'id="reload-catalog"', 'id="software-grid"',
                       "Vinte e três apps.", "02 / A linha", "03 / Princípios",
                       'og:title" content="Decode Launcher — Open Source App Suite"'):
            self.assertIn(marker, page)
        self.assertNotIn('class="software-grid id=', page)
        # Static fallback cards cover the whole lineup without JavaScript.
        self.assertEqual(page.count('class="software-card app-'), 24)
        self.assertIn("function setView(", script)
        self.assertIn("function renderStatusTabs(", script)
        self.assertIn("assets/app-icons/", script)
        self.assertIn(".software-grid.table-view", stylesheet)
        self.assertIn(".status-tab", stylesheet)

    def test_root_readme_documents_lineup_and_launcher(self):
        readme = (ROOT / "README.md").read_text(encoding="utf-8")
        self.assertIn("Vinte e três apps. Uma suíte.", readme)
        self.assertIn("launcher/", readme)
        self.assertIn("cargo test --workspace --locked", readme)
        self.assertNotIn("release-package.tar.gz", readme)

    def test_catalog_has_offline_cache_fallback(self):
        script = (ROOT / "app.js").read_text(encoding="utf-8")
        self.assertIn("decode-catalog-cache", script)
        self.assertIn('cache: "no-cache"', script)
        self.assertIn("Sem conexão: exibindo o último catálogo salvo.", script)
        self.assertIn("Catálogo indisponível", script)

    def test_validator_passes(self):
        result = subprocess.run(
            [sys.executable, str(ROOT / "scripts" / "validate_catalog.py")],
            cwd=ROOT, capture_output=True, text=True, check=False,
        )
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)


if __name__ == "__main__":
    unittest.main()
