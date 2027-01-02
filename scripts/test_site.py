"""Run with python3 scripts/test_site.py. No external page requests or live writes."""

from pathlib import Path
import os
import re
import shutil
from tempfile import TemporaryDirectory
import unittest
from urllib.parse import unquote, urlsplit

from playwright.sync_api import sync_playwright
from pypdf import PdfReader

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
        groups, count = p.evaluate("""[PROTOCOLS_CATALOG.length,
            PROTOCOLS_CATALOG.flatMap(g => g.available).length]""")
        self.assertEqual(p.locator(".protocol-card").count(), groups)
        self.assertEqual(p.locator(".assay-chip").count(), 0)
        archive_btn.click()
        p.wait_for_url(f"{self.origin}/protocols/index.html")
        self.assertEqual(p.locator("#archive-sections .archive-section").count(), groups)
        self.assertEqual(p.locator("#archive-sections article.archive-row").count(), count)
        self.assertEqual(p.locator("section#how-to").count(), 0)
        self.assertEqual(p.locator("[data-status-filter]").count(), 0)
        self.assertEqual(p.locator(".archive-upcoming-chip").count(), 0)
        # Search filters to matching protocols and restores when cleared.
        search = p.locator("#archive-search")
        search.fill("SPRI")
        titles = p.locator("#archive-sections .archive-row-title").all_inner_texts()
        self.assertEqual(p.locator("#archive-sections article.archive-row").count(), 3)
        self.assertIn("SPRI / AMPure XP Beads Purification", titles)
        self.assertIn("Native ATAC-seq", titles)
        self.assertIn("Error-Prone PCR", titles)
        p.locator("#archive-search-clear").click()
        self.assertEqual(p.locator("#archive-sections article.archive-row").count(), count)
        # Left-side category rail jumps to matching section while keeping all sections visible.
        p.locator('#archive-side-rail a[data-cat="buffers"]').click()
        p.wait_for_selector("section#buffers.is-target")
        self.assertEqual(p.locator("#archive-sections .archive-section").count(), groups)
        self.assertTrue(p.locator("section#buffers").is_visible())
        self.assertEqual(p.locator('#archive-side-rail a[data-cat="buffers"].active').count(), 1)
        self.assertEqual(p.locator('[data-cat="top"]').count(), 0)
        # Mobile horizontal overflow check on archive.
        p.set_viewport_size({"width": 360, "height": 800})
        self.assertFalse(p.locator("#archive-side-rail").is_visible())
        self.assertTrue(p.locator("#archive-cat-pills").is_visible())
        self.assertTrue(p.evaluate("document.documentElement.scrollWidth <= innerWidth"))
        # Spot-check protocol footer parity, guide separation, and 3-level breadcrumbs.
        self.visit("protocols/dna-fish.html")
        self.assertEqual(p.locator("footer.site-footer").count(), 1)
        self.assertEqual(p.locator('.proto-breadcrumb a[href="index.html"]').count(), 1)
        self.visit("protocols/buffers.html")
        self.assertEqual(p.locator(".proto-breadcrumb a").count(), 2)
        self.assertEqual(p.locator('.brand a.brand-name[href="../index.html"]').count(), 1)
        self.assertEqual(p.locator('.brand a.brand-sub[href="index.html"]').count(), 1)
        self.visit("protocols/guideline.html")
        self.assertEqual(p.locator('.proto-breadcrumb a[href="../index.html#how-to"]').count(), 1)

    def test_catalog_consistency(self):
        p = self.page
        self.visit()
        groups = p.evaluate("window.PROTOCOLS_CATALOG")
        guide, = p.evaluate("window.HOWTO_GUIDES")
        self.assertEqual(p.locator(".howto-title").inner_text(), guide["title"])
        entries = [(c, item) for c in groups for item in c["available"]]
        files = [item["file"] for _, item in entries]
        self.assertCountEqual(files + [guide["file"]], [
            f.name for f in (ROOT / "protocols").glob("*.html") if f.name != "index.html"])
        self.assertEqual(len(files), len(set(files)))
        self.assertCountEqual([i["pdf"] for _, i in entries] + [guide["pdf"]],
                              [f.name for f in (ROOT / "files/protocols").glob("*.pdf")])
        self.visit("protocols/index.html")
        self.assertEqual(p.locator(".archive-row-title a").evaluate_all(
            "links => links.map(a => a.getAttribute('href'))"), files)
        self.assertEqual(p.locator("article.archive-row a").count(), 2 * len(files))
        self.assertEqual(p.locator(".archive-pdf-btn").evaluate_all(
            "links => links.map(a => a.pathname.split('/').pop())"), [i["pdf"] for _, i in entries])

        order = ["index.html", *files, "index.html"]
        for k, (group, item) in enumerate(entries + [(None, guide)]):
            with self.subTest(file=item["file"]):
                self.visit("protocols/" + item["file"])
                self.assertEqual(p.locator("h1").inner_text(), item["title"])
                self.assertEqual(p.locator(".proto-meta-pill").all_inner_texts()[:2],
                                 [item["rev"], "Updated " + item["updated"]])
                self.assertEqual(p.locator('a[href^="../files/protocols/"]').get_attribute("href"),
                                 "../files/protocols/" + item["pdf"])
                self.assertEqual(p.locator('.proto-breadcrumb [aria-current="page"]').inner_text(),
                                 item["title"])
                if not group:
                    continue
                category = p.locator('.proto-breadcrumb a[href^="index.html#"]')
                self.assertEqual(category.get_attribute("href"), "index.html#" + group["slug"])
                self.assertEqual(category.inner_text(), group["title"])
                self.assertEqual(p.locator(".proto-footer-nav a").evaluate_all(
                    "links => links.map(a => a.getAttribute('href'))"), [order[k], order[k+2]])
                for pill in p.locator(".proto-meta-pill").all():
                    if "TIMING" in pill.inner_text().upper():
                        self.assertIn("timing", pill.get_attribute("class").split())
                        self.assertRegex(pill.inner_text(), r"^(OVERALL|SYNTHESIS) TIMING ")
                        self.assertNotRegex(pill.inner_text(), r"\d(?:min|h|d|wk)\b")

    def test_archive_category_focus_and_highlight(self):
        p = self.page
        self.visit("protocols/index.html#core-benchwork")
        groups = p.evaluate("PROTOCOLS_CATALOG.length")
        p.wait_for_selector("section#core-benchwork.is-target")
        head = p.locator("section#core-benchwork .archive-section-head")
        active_h = head.evaluate("el => el.getBoundingClientRect().height")
        p.wait_for_selector("section#core-benchwork.is-target", state="detached")
        idle_h = head.evaluate("el => el.getBoundingClientRect().height")
        self.assertEqual(active_h, idle_h)
        category = p.locator('#archive-side-rail a[data-cat="chromatin-3d-genome"]')
        category.press("Enter")
        p.wait_for_selector("section#chromatin-3d-genome.is-target")
        self.assertTrue(category.evaluate("el => document.activeElement === el"))
        self.assertEqual(category.get_attribute("aria-current"), "location")
        self.assertEqual(p.locator("#archive-sections .archive-section").count(), groups)
        p.locator("#archive-search").fill("no-such-entry")
        self.assertTrue(p.locator("#archive-empty").is_visible())
        self.assertEqual(p.locator(".archive-section").count(), 0)
        p.locator("#archive-reset-btn").click()
        self.assertTrue(p.locator("#archive-empty").is_hidden())
        self.assertEqual(p.locator("#archive-sections .archive-section").count(), groups)

    def test_mobile_export_and_anchor(self):
        p = self.page
        self.visit("protocols/spri-beads.html")
        toggle = p.locator(".proto-export-btn")
        menu = p.locator(".proto-export-menu")
        for width in (320, 360, 390, 720, 721):
            with self.subTest(width=width):
                p.set_viewport_size({"width": width, "height": 844})
                toggle.click()
                self.assertTrue(menu.is_visible())
                self.assertTrue(menu.evaluate("""m => {
                    const r = m.getBoundingClientRect();
                    return r.left >= 0 && r.right <= innerWidth && m.scrollWidth <= m.clientWidth
                        && document.documentElement.scrollWidth <= innerWidth;
                }"""))
                buttons = p.locator(".proto-header-actions :is(button.btn-secondary, a.btn-primary)")
                self.assertEqual(buttons.count(), 3)
                self.assertTrue(buttons.evaluate_all("""buttons => buttons.every(b =>
                    b.getBoundingClientRect().top === buttons[0].getBoundingClientRect().top &&
                    b.scrollWidth <= b.clientWidth)"""))
                p.keyboard.press("Escape")
                self.assertTrue(menu.is_hidden())
        p.set_viewport_size({"width": 390, "height": 844})
        toggle.press("ArrowDown")
        self.assertEqual(p.locator(":focus").get_attribute("data-export"), "html-copy")
        p.keyboard.press("ArrowUp")
        self.assertEqual(p.locator(":focus").get_attribute("data-export"), "md-download")
        p.keyboard.press("Tab")
        self.assertTrue(menu.is_hidden())
        self.assertTrue(p.locator(".proto-header-actions a:focus").is_visible())
        p.locator(".proto-toc-summary").click()
        p.locator('.proto-toc a[href="#single-sided"]').click()
        p.wait_for_selector('.proto-toc a.active[href="#single-sided"]', state="attached")
        gap = p.evaluate("""() => document.querySelector(location.hash).getBoundingClientRect().top -
            document.querySelector('.site-header').getBoundingClientRect().bottom""")
        self.assertTrue(0 <= gap <= 24, gap)

    def test_timer_restore_and_pause(self):
        p = self.page
        p.clock.install(time="2026-01-01T00:00:00Z")
        p.clock.pause_at("2026-01-01T00:01:00Z")
        self.visit("protocols/buffers.html")
        toggle = p.locator("[data-timer-toggle]")
        display = p.locator("[data-timer-display]")
        stopwatch = p.locator('[data-timer-mode="stopwatch"]')
        countdown = p.locator('[data-timer-mode="countdown"]')
        p.locator('[data-timer-preset="300"]').click()
        stopwatch.click()
        p.reload()
        countdown.click()
        self.assertEqual(p.locator("[data-timer-min]").input_value(), "5")
        self.assertEqual(display.inner_text(), "05:00")
        toggle.click()
        p.clock.fast_forward(2000)
        toggle.click()
        p.locator("[data-timer-sec]").press("Tab")
        self.assertEqual(display.inner_text(), "04:58")
        self.assertEqual(toggle.inner_text(), "Resume")
        stopwatch.click()
        toggle.click()
        p.clock.fast_forward(3000)
        p.reload()
        self.assertEqual(display.inner_text(), "00:03")
        countdown.click()
        self.assertEqual(display.inner_text(), "04:58")
        toggle.click()
        p.clock.fast_forward(1000)
        p.reload()
        self.assertEqual(display.inner_text(), "04:57")
        p.clock.fast_forward(297000)
        self.assertEqual(toggle.inner_text(), "Restart")
        stopwatch.click()
        self.assertEqual(display.inner_text(), "00:03")
        countdown.click()
        self.assertEqual(toggle.inner_text(), "Restart")
        p.locator("[data-timer-min]").fill("2")
        p.locator("[data-timer-min]").press("Tab")
        self.assertEqual(display.inner_text(), "02:00")

    def test_protocol_downloads(self):
        p = self.page
        self.visit()
        files = p.evaluate("PROTOCOLS_CATALOG.flatMap(g => g.available.map(item => item.file))")

        def normalize(text):
            return re.sub(r"[\W_]", "", text).casefold()

        for name in files:
            self.visit("protocols/" + name)
            # Closed disclosures must export their body, too.
            p.locator(".proto-content details").evaluate_all("nodes => nodes.forEach(n => n.open = false)")
            headings = p.locator(".proto-content :is(h2,h3,summary)").evaluate_all("""nodes =>
                nodes.filter(n => !n.closest('.cc-calc,.sb-calc,.s2-calc')).map(n => {
                    const clone = n.cloneNode(true);
                    clone.querySelectorAll('button,svg').forEach(c => c.remove());
                    return clone.textContent;
                })""")
            photos = p.locator(".proto-content figure img").evaluate_all("imgs => imgs.map(i => i.alt)")
            figures = p.locator(".proto-content figure").count()
            for ext in ("md", "html"):
                with self.subTest(file=name, format=ext):
                    p.locator(".proto-export-btn").click()
                    with p.expect_download(timeout=15000) as event:
                        p.locator(f'[data-export="{ext}-download"]').click()
                    download = event.value
                    self.assertTrue(download.suggested_filename.endswith("." + ext))
                    data = download.path().read_text(encoding="utf-8")
                    self.assertNotIn("127.0.0.1", data)
                    if ext == "html":
                        text, images = p.evaluate("""data => {
                            const doc = new DOMParser().parseFromString(data, 'text/html');
                            return [doc.body.textContent, [...doc.images].map(img => [
                                img.alt, img.src.startsWith('data:image/png;base64,')])];
                        }""", data)
                        self.assertGreaterEqual(len(images), figures)
                        self.assertTrue(all(embedded for _, embedded in images))
                        self.assertTrue(set(photos) <= {alt for alt, _ in images})
                    else:
                        text = data
                    cleaned = normalize(text)
                    missing = [title for title in headings if normalize(title) not in cleaned]
                    self.assertEqual(missing, [])
                    if name == "phenol-chloroform.html":
                        # A heading-only export would still lose the disclosure's list.
                        sample = p.locator("#phase-lock ol li").first.evaluate(
                            "li => [...li.childNodes].map(n => n.textContent.trim()).sort((a,b) => b.length-a.length)[0]")
                        self.assertGreater(len(sample), 20)
                        self.assertTrue(normalize(sample) in cleaned)

    def check_pdf_links(self, pdf, expected, ids):
        reader = PdfReader(pdf)
        actual = set()
        for page in reader.pages:
            for ref in page.get("/Annots", []):
                link = ref.get_object()
                if link.get("/Subtype") != "/Link":
                    continue
                action = link.get("/A", {})
                dest = link.get("/Dest") or action.get("/D")
                if dest:
                    self.assertIn(dest, reader.named_destinations)
                    self.assertGreaterEqual(reader.get_destination_page_number(
                        reader.named_destinations[dest]), 0)
                    actual.add("#" + str(dest).lstrip("/"))
                    continue
                uri = action["/URI"]
                target = urlsplit(uri)
                self.assertIn(target.scheme, ("http", "https", "mailto"), uri)
                self.assertNotIn(target.hostname, ("127.0.0.1", "localhost", "::1"), uri)
                if target.hostname == "liuhj.org":
                    self.assertTrue(uri.startswith("https://liuhj.org/"), uri)
                    actual.add(uri.removeprefix("https://liuhj.org"))
                    self.assertIn(target.path, ids, uri)
                    if target.fragment:
                        self.assertIn(unquote(target.fragment), ids[target.path], uri)
        # Comparing with printable HTML also catches links silently disappearing.
        self.assertEqual(actual, expected, pdf.name)

    def printable_targets(self):
        p = self.page
        p.emulate_media(media="print", color_scheme="light")
        expected, ids = {}, {}
        for filename, source in protocol_files(ROOT).items():
            path = "/protocols/" + source.name
            self.visit(path[1:])
            ids[path] = set(p.locator("[id]").evaluate_all("nodes => nodes.map(n => n.id)"))
            expected[filename] = set(p.evaluate("""() => Array.from(document.links)
                .filter(a => a.getClientRects().length && a.origin === location.origin)
                .map(a => a.pathname === location.pathname && a.hash
                    ? a.hash : a.pathname + a.search + a.hash)"""))
        return expected, ids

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
            targets, ids = self.printable_targets()
            for base in (root, ROOT):
                folder = base / "files/protocols"
                self.assertCountEqual([f.name for f in folder.glob("*.pdf")], targets)
                for name, links in targets.items():
                    with self.subTest(pdf=name, committed=base == ROOT):
                        self.check_pdf_links(folder / name, links, ids)
            (root / "protocols/bad.html").write_text(
                '<a href="../files/protocols/../Hongjiang_Liu_CV.pdf">PDF</a>')
            with self.assertRaises(ValueError):
                protocol_files(root)


if __name__ == "__main__":
    unittest.main(verbosity=2)
