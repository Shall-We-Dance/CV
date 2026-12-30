"""Refresh static breadcrumbs and previous/next links from the archive catalog."""

from html import escape
import os
from pathlib import Path
import re

from playwright.sync_api import sync_playwright

PROTOCOLS = Path(__file__).resolve().parents[1] / "protocols"


def update_nav(source, css_class, body):
    pattern = rf'(<nav class="{css_class}"[^>]*>).*?(</nav>)'
    updated, count = re.subn(pattern, lambda m: m[1] + "\n" + body + "\n      " + m[2],
                             source, flags=re.DOTALL)
    if count != 1:
        raise ValueError(f"Expected exactly one {css_class} navigation block")
    return updated


def sync(catalog):
    entries = [(group, item) for group in catalog for item in group["available"]]
    archive = {"file": "index.html", "label": "All Protocols"}
    order = [archive, *(item for _, item in entries), archive]

    def link(item, direction):
        label = escape(item["label"].removesuffix(" →"))
        text = f"← {label}" if direction == "prev" else f"{label} →"
        return f'        <a rel="{direction}" href="{escape(item["file"])}">{text}</a>'

    for i, (group, item) in enumerate(entries, start=1):
        path = PROTOCOLS / item["file"]
        if path.parent != PROTOCOLS or path.suffix != ".html" or path.is_symlink():
            raise ValueError(f"Invalid protocol file: {path}")
        source = path.read_text(encoding="utf-8")
        crumbs = f'''        <a href="index.html">← Back to Protocols</a>
        <span>/</span>
        <a href="index.html#{escape(group["slug"])}">{escape(group["title"])}</a>
        <span>/</span>
        <span aria-current="page">{escape(item["title"])}</span>'''
        footer = link(order[i - 1], "prev") + "\n" + link(order[i + 1], "next")
        updated = update_nav(source, "proto-breadcrumb mono", crumbs)
        updated = update_nav(updated, "proto-footer-nav", footer)
        if updated != source:
            path.write_text(updated, encoding="utf-8")
            print(f"Updated {path.name}")


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
        page = browser.new_page()
        page.add_script_tag(path=PROTOCOLS / "catalog.js")
        sync(page.evaluate("window.PROTOCOLS_CATALOG"))
        browser.close()
