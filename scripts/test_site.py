"""Run with python3 scripts/test_site.py. No external page requests or live writes."""

from pathlib import Path
import os
import shutil
from tempfile import TemporaryDirectory
import unittest

from playwright.sync_api import sync_playwright

from build_pdfs import ROOT, build, local_site, protocol_files


class SiteTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.origin = cls.enterClassContext(local_site(ROOT))
        pw = sync_playwright().start()
        cls.addClassCleanup(pw.stop)
        cls.browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
        cls.addClassCleanup(cls.browser.close)

    def setUp(self):
        self.page = self.browser.new_page(viewport={"width": 1440, "height": 900})
        self.addCleanup(self.page.close)
        self.page.set_default_timeout(5000)
        self.page.route("**/*", lambda r: r.continue_() if r.request.url.startswith(
            ("http://127.0.0.1:", "data:")) else r.abort())
        self.errors = []
        self.page.on("pageerror", lambda error: self.errors.append(str(error)))
        self.page.on("response", lambda r: self.errors.append(r.url) if r.status >= 400 else None)

    def tearDown(self):
        self.assertEqual(self.errors, [])

    def visit(self, path=""):
        self.page.goto(f"{self.origin}/{path}")
        self.page.add_style_tag(content="html {scroll-behavior: auto !important}")

    def check_menu(self, selector):
        links = self.page.locator(selector)
        self.assertGreater(links.count(), 1)
        for link in links.all():
            target = link.get_attribute("href")
            link.click()
            self.page.wait_for_function("""([selector, target]) => {
              const active = document.querySelectorAll(selector + '.active');
              return location.hash === target && active.length === 1 &&
                active[0].hash === target && active[0].ariaCurrent === 'location';
            }""", arg=[selector, target])

    def test_home_navigation(self):
        for width, height in [(1440, 900), (1920, 1080), (2560, 1440),
                              (1600, 2300), (1600, 2560), (2160, 3840)]:
            with self.subTest(width=width, height=height):
                self.page.set_viewport_size({"width": width, "height": height})
                self.visit()
                self.check_menu(".side-rail-link")
                # No click or hash updates during this sweep.
                seen = self.page.evaluate("""async () => {
                  const seen = [];
                  const end = document.documentElement.scrollHeight - innerHeight;
                  for (let y = 0; y < end + 100; y += 100) {
                    scrollTo(0, y);
                    await new Promise(requestAnimationFrame);
                    const hash = document.querySelector('.side-rail-link.active').hash;
                    const header = document.querySelector('.nav-link.active').hash;
                    if (header !== (hash === '#links' ? '#skills' : hash)) {
                      throw new Error('Header and rail disagree at ' + y);
                    }
                    if (seen.at(-1) !== hash) seen.push(hash);
                  }
                  return seen;
                }""")
                self.assertEqual(seen, ["#about", "#publications", "#software",
                                        "#protocols", "#experience", "#skills", "#links"])

    def test_deep_link_and_repeat_click(self):
        p = self.page
        p.set_viewport_size({"width": 1920, "height": 1080})
        self.visit("#skills")
        p.wait_for_function("scrollY + innerHeight >= document.documentElement.scrollHeight - 1")
        p.wait_for_selector('.side-rail-link.active[href="#skills"]')
        p.evaluate("scrollBy(0,-100)")
        p.wait_for_function("scrollY + innerHeight < document.documentElement.scrollHeight")
        p.evaluate("() => new Promise(requestAnimationFrame)")
        p.evaluate("scrollTo(0,document.documentElement.scrollHeight)")
        p.wait_for_selector('.side-rail-link.active[href="#links"]')
        p.locator('.nav-link[href="#skills"]').click()
        p.wait_for_selector('.side-rail-link.active[href="#skills"]')

    def test_protocol_navigation(self):
        for source in sorted((ROOT / "protocols").glob("*.html")):
            if source.name == "index.html":
                continue
            with self.subTest(page=source.name):
                self.visit(f"protocols/{source.name}")
                last = self.page.locator(".proto-toc a").last
                last.click()
                target = last.get_attribute("href")
                self.page.wait_for_selector(f'.proto-toc a.active[href="{target}"]')
                self.page.evaluate("scrollTo(0,0)")
                self.page.wait_for_selector(".proto-toc a:first-child.active")
                self.page.evaluate("scrollTo(0, document.documentElement.scrollHeight)")
                self.page.wait_for_selector(f'.proto-toc a.active[href="{target}"]')
        self.visit("protocols/guideline.html")
        self.check_menu(".proto-toc a")

    def test_smooth_scroll(self):
        p = self.page
        p.set_viewport_size({"width": 1600, "height": 2300})
        p.goto(self.origin)
        for target in ["experience", "skills", "links", "skills"]:
            p.locator(f'.side-rail-link[href="#{target}"]').click()
            p.wait_for_function("""id => {
                const top = document.getElementById(id).getBoundingClientRect().top;
                const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
                const remaining = document.documentElement.scrollHeight - innerHeight - scrollY;
                return Math.abs(Math.min(top - padding, remaining)) <= 1;
            }""", arg=target)
            p.wait_for_selector(f'.side-rail-link.active[href="#{target}"]')

    def test_mobile(self):
        for width in [360, 390]:
            self.page.set_viewport_size({"width": width, "height": 800})
            self.visit()
            self.assertTrue(self.page.evaluate("document.documentElement.scrollWidth <= innerWidth"))
            self.check_menu(".nav-link")
            self.visit("protocols/guideline.html")
            self.assertFalse(self.page.locator(".proto-toc").is_visible())
            self.page.locator(".proto-toc-summary").click()
            self.page.locator(".proto-toc a").last.click()
            self.assertFalse(self.page.locator(".proto-toc").is_visible())

    def test_publications(self):
        self.visit()
        p = self.page
        toggle = p.locator("#pub-toggle-btn")
        papers = p.locator("#pub-list .pub-item")
        self.assertEqual(papers.count(), 2)
        for title, repo in [("ONT-LibQC", "ONT-LibQC"),
                            ("Genetically encoded chemical", "GRIP-seq_smk")]:
            link = papers.filter(has_text=title).get_by_role("link", name="GitHub")
            self.assertEqual(link.get_attribute("href"), f"https://github.com/Shall-We-Dance/{repo}")
        toggle.click()
        self.assertEqual(papers.count(), 9)
        self.assertEqual(p.locator(".pub-links button").count(), 0)
        toggle.click()
        self.assertEqual(papers.count(), 2)
        p.locator('[data-pub-filter="first"]').click()
        self.assertEqual(papers.count(), 1)
        self.assertFalse(toggle.is_visible())
        p.locator('[data-pub-filter="all"]').click()
        self.assertTrue(toggle.is_visible())
        self.assertEqual(papers.count(), 9)

    def test_email_copy_fallback(self):
        self.visit()
        self.page.evaluate("Object.defineProperty(navigator,'clipboard',{value:undefined})")
        for result, message in [("false", "Copy failed"), ("true", "Copied")]:
            self.page.evaluate(f"document.execCommand = () => {result}")
            self.page.locator("#copy-email-btn").click()
            self.assertIn(message, self.page.locator("#toast").inner_text())

    def test_protocols_archive(self):
        p = self.page
        self.visit()
        archive_btn = p.locator('a.btn-primary.protocols-archive-link[href="protocols/index.html"]')
        self.assertEqual(archive_btn.count(), 1)
        self.assertEqual(p.locator(".protocol-card-head-link").count(), 0)
        self.assertEqual(p.locator(".protocol-card").count(), 6)
        self.assertEqual(p.locator(".assay-chip").count(), 0)
        archive_btn.click()
        p.wait_for_url(f"{self.origin}/protocols/index.html")
        self.assertEqual(p.locator("#archive-sections .archive-section").count(), 6)
        self.assertEqual(p.locator("#archive-sections article.archive-row").count(), 19)
        self.assertEqual(p.locator("section#how-to").count(), 0)
        self.assertEqual(p.locator("[data-status-filter]").count(), 0)
        self.assertEqual(p.locator(".archive-upcoming-chip").count(), 0)
        # Search filters to matching protocols and restores when cleared.
        search = p.locator("#archive-search")
        search.fill("SPRI")
        self.assertEqual(p.locator("#archive-sections article.archive-row").count(), 1)
        self.assertIn("SPRI / AMPure XP", p.locator("#archive-sections .archive-row-title").inner_text())
        p.locator("#archive-search-clear").click()
        self.assertEqual(p.locator("#archive-sections article.archive-row").count(), 19)
        # Category pill filtering.
        p.locator('.archive-cat-pill[data-cat="buffers"]').click()
        self.assertEqual(p.locator("#archive-sections .archive-section").count(), 1)
        self.assertTrue(p.locator("section#buffers").is_visible())
        p.locator('.archive-cat-pill[data-cat="all"]').click()
        # Mobile horizontal overflow check on archive.
        p.set_viewport_size({"width": 360, "height": 800})
        self.assertTrue(p.evaluate("document.documentElement.scrollWidth <= innerWidth"))
        # Spot-check protocol footer parity, guide separation, and 3-level breadcrumbs.
        self.visit("protocols/dna-fish.html")
        self.assertEqual(p.locator("footer.site-footer").count(), 1)
        self.assertEqual(p.locator('.proto-breadcrumb a[href="index.html"]').count(), 1)
        self.assertEqual(p.locator('.brand a.brand-name[href="../index.html"]').count(), 1)
        self.assertEqual(p.locator('.brand a.brand-sub[href="index.html"]').count(), 1)
        self.visit("protocols/buffers.html")
        self.assertEqual(p.locator(".proto-breadcrumb > span:not(:has-text('/'))").count(), 2)
        self.visit("protocols/guideline.html")
        self.assertEqual(p.locator('.proto-breadcrumb a[href="../index.html#how-to"]').count(), 1)

    def test_protocol_exports_leave_cv_untouched(self):
        with TemporaryDirectory() as folder:
            root = Path(folder)
            for directory in ("protocols", "assets"):
                shutil.copytree(ROOT / directory, root / directory)
            for filename in ("styles.css", "section-nav.js"):
                shutil.copy(ROOT / filename, root)
            (root / "files").mkdir()
            cv = root / "files/Hongjiang_Liu_CV.pdf"
            cv.write_bytes(b"preserve this CV")
            build(root, self.page)
            self.assertEqual(cv.read_bytes(), b"preserve this CV")
            generated = list((root / "files/protocols").glob("*.pdf"))
            expected = [f for f in (root / "protocols").glob("*.html") if f.name != "index.html"]
            self.assertEqual(len(generated), len(expected))
            for pdf in generated:
                self.assertTrue(pdf.read_bytes().startswith(b"%PDF-"))
                self.assertTrue((ROOT / "files/protocols" / pdf.name).exists())
            (root / "protocols/bad.html").write_text(
                '<a href="../files/protocols/../Hongjiang_Liu_CV.pdf">PDF</a>')
            with self.assertRaises(ValueError):
                protocol_files(root)


if __name__ == "__main__":
    unittest.main(verbosity=2)
