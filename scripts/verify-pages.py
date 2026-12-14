"""Check the Pages export using only Python's standard library."""

import os
import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit


ROOT = Path("out")
PREFIX = os.environ.get("NEXT_PUBLIC_BASE_PATH", "/portfolio")
SITE = "https://pages.invalid"


class Document(HTMLParser):
    def __init__(self, file):
        super().__init__()
        self.ids = set()
        self.links = []
        self.feed(file.read_text(encoding="utf-8"))
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.ids.add(attrs["id"])
        for key in ("href", "src", "poster"):
            if attrs.get(key):
                self.links.append(attrs[key])
        if attrs.get("srcset"):
            self.links.extend(item.strip().split()[0] for item in attrs["srcset"].split(","))


def public_url(file):
    relative = file.relative_to(ROOT).as_posix()
    if file.name == "index.html":
        relative = relative[:-len("index.html")]
    return f"{SITE}{PREFIX}/{relative}"


def verify_link(source, link, documents):
    url = urlsplit(urljoin(public_url(source), link))
    if url.scheme != "https" or url.netloc != "pages.invalid":
        return
    pathname = unquote(url.path)
    if not pathname.startswith(PREFIX + "/"):
        raise ValueError(f"{source}: {link} escapes the configured base path {PREFIX!r}")
    target = ROOT / pathname[len(PREFIX) + 1:]
    if target.is_dir():
        target = target / "index.html"
    if not target.is_file():
        raise ValueError(f"{source}: {link} points to a missing file")
    if url.fragment and target in documents and unquote(url.fragment) not in documents[target].ids:
        raise ValueError(f"{source}: {link} points to a missing section")


def main():
    for required in ("index.html", "404.html"):
        if not (ROOT / required).is_file():
            raise SystemExit(f"Missing required Pages file: out/{required}")

    documents = {file: Document(file) for file in ROOT.rglob("*.html")}
    for file, doc in documents.items():
        for link in doc.links:
            verify_link(file, link, documents)

    for css in ROOT.rglob("*.css"):
        for match in re.finditer(r"""url\(\s*['"]?([^)'"]+?)['"]?\s*\)""", css.read_text()):
            verify_link(css, match[1], documents)
    print(f"Verified {len(documents)} HTML files, local assets, CSS URLs and anchors at {PREFIX}/")


if __name__ == "__main__":
    main()
