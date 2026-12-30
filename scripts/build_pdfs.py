"""Render the PDF linked by each protocol page, keeping the compiled CV separate."""

from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import re
from tempfile import TemporaryDirectory
from threading import Thread

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


@contextmanager
def local_site(root):
    handler = partial(QuietHandler, directory=str(root))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            yield f"http://127.0.0.1:{server.server_port}"
        finally:
            server.shutdown()
            thread.join()


def protocol_files(root):
    jobs = {}
    for source in sorted((root / "protocols").glob("*.html")):
        if source.name == "index.html":
            continue
        # Accept only one local filename, never a path supplied by page content.
        links = re.findall(r'''href=["']\.\./files/protocols/([\w.-]+\.pdf)["']''',
                           source.read_text(encoding="utf-8"))
        if len(links) != 1 or links[0] in jobs:
            raise ValueError(f"{source.name} needs a unique protocol PDF link")
        jobs[links[0]] = source
    if not jobs:
        raise ValueError("No protocol pages found")
    return jobs


def build(root, page):
    jobs = protocol_files(root)
    output = root / "files" / "protocols"
    output.mkdir(parents=True, exist_ok=True)
    if output.is_symlink():
        raise ValueError("Expected a directory for protocol PDFs")
    # Render the whole set successfully before replacing any existing exports.
    with local_site(root) as origin, TemporaryDirectory(dir=output) as tmp:
        page.emulate_media(media="print", color_scheme="light")
        for name, source in jobs.items():
            response = page.goto(f"{origin}/protocols/{source.name}")
            if not response.ok:
                raise RuntimeError(f"Cannot load {source.name}")
            page.evaluate("document.fonts.ready")
            if page.locator("img").evaluate_all("images => images.some(img => !img.naturalWidth)"):
                raise RuntimeError(f"Missing image in {source.name}")
            # Keep same-document fragments as PDF destinations. Chromium otherwise
            # resolves cross-page links against the temporary loopback server.
            page.evaluate("""() => {
                for (const a of document.querySelectorAll('a[href]')) {
                    const url = new URL(a.getAttribute('href'), document.baseURI);
                    if (url.origin !== location.origin) continue;
                    if (url.pathname === location.pathname && url.search === location.search
                            && url.hash) continue;
                    a.href = 'https://liuhj.org' + url.pathname + url.search + url.hash;
                }
            }""")
            page.pdf(path=Path(tmp) / name, prefer_css_page_size=True, print_background=True)
        for name in jobs:
            (Path(tmp) / name).replace(output / name)
            print(f"Generated {name}")


if __name__ == "__main__":
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
        build(ROOT, browser.new_page())
        browser.close()
