#!/usr/bin/env python3
"""SkyTel QA crawler: sitemap URLs -> status, empty sections, duplicate
links inside cards, missing alt/aria names. Stdlib only.
Usage: python3 qa_crawler.py [base_url]  (default http://localhost:4321)
"""
import json
import re
import sys
import urllib.error
import urllib.request
from html.parser import HTMLParser
from urllib.parse import urljoin, urlparse

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:4321").rstrip("/")


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "skytel-qa/1.0"})
    with urllib.request.urlopen(req, timeout=15) as r:
        return r.status, r.read().decode("utf-8", "replace")


def sitemap_urls():
    urls, seen = [], set()
    try:
        _, xml = fetch(BASE + "/sitemap-index.xml")
        for loc in re.findall(r"<loc>([^<]+)</loc>", xml):
            loc = BASE + "/" + loc.rsplit("/", 1)[-1] if loc.endswith(".xml") else loc
            if loc.endswith(".xml"):
                _, sub = fetch(loc)
                pages = re.findall(r"<loc>([^<]+)</loc>", sub)
            else:
                pages = [loc]
            for p in pages:
                p = BASE + urlparse(p).path if "://" in p else BASE + p
                if p not in seen:
                    seen.add(p)
                    urls.append(p)
    except Exception as e:
        print(f"sitemap fetch failed: {e}", file=sys.stderr)
    return urls


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []          # (tag, attrs, text_parts, hrefs)
        self.sections = []       # (text_len, has_media)
        self.cards = []          # href lists per card element
        self.img_no_alt = []
        self.no_name = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        rec = [tag, a, [], []]   # tag, attrs, text, hrefs
        self.stack.append(rec)
        if tag == "a" and a.get("href"):
            for t, at, _txt, hrefs in self.stack:
                if "card" in at.get("class", ""):
                    hrefs.append(a["href"])
        if tag == "img" and "alt" not in a and "aria-label" not in a:
            self.img_no_alt.append(a.get("src", "?")[:80])
        if tag in ("img", "svg", "video"):
            for r in self.stack:
                r[2].append(" media ")

    def handle_data(self, data):
        for r in self.stack:
            r[2].append(data)

    def handle_endtag(self, tag):
        # pop to the matching open tag (tolerates minor malformation)
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                rec = self.stack.pop(i)
                break
        else:
            return
        t, a, text_parts, hrefs = rec
        text = "".join(text_parts)
        if t == "section":
            self.sections.append((len(text.strip()), "media" in text or bool(hrefs)))
        if "card" in a.get("class", "") and hrefs:
            self.cards.append(hrefs)
        if t in ("button", "a", "input"):
            named = bool(text.strip()) or a.get("aria-label") or a.get("aria-labelledby") \
                or a.get("value") or a.get("title")
            if not named:
                self.no_name.append(f"<{t} class={a.get('class','')[:40]}>")


def main():
    report = {"base": BASE, "pages": 0, "non_200": [], "empty_sections": [],
              "duplicate_card_links": [], "images_missing_alt": [],
              "elements_missing_name": []}
    urls = sitemap_urls()
    print(f"{len(urls)} URLs from sitemap")
    for url in urls:
        try:
            status, html = fetch(url)
        except urllib.error.HTTPError as e:
            report["non_200"].append(f"{url} -> HTTP {e.code}")
            continue
        except Exception as e:
            report["non_200"].append(f"{url} -> {type(e).__name__}: {e}")
            continue
        report["pages"] += 1
        p = PageParser()
        try:
            p.feed(html)
        except Exception:
            pass
        for text_len, has_media in p.sections:
            if text_len == 0 and not has_media:
                report["empty_sections"].append(url)
                break
        for hrefs in p.cards:
            dupes = sorted({h for h in hrefs if hrefs.count(h) > 1})
            for d in dupes:
                report["duplicate_card_links"].append(f"{url} :: {d}")
        report["images_missing_alt"] += [f"{url} :: {s}" for s in p.img_no_alt]
        report["elements_missing_name"] += [f"{url} :: {s}" for s in p.no_name]

    with open("qa_crawler_report.json", "w") as f:
        json.dump(report, f, indent=2)
    print(f"pages OK: {report['pages']}  non-200: {len(report['non_200'])}  "
          f"empty sections: {len(report['empty_sections'])}  "
          f"dup card links: {len(report['duplicate_card_links'])}  "
          f"img alt: {len(report['images_missing_alt'])}  "
          f"no-name els: {len(report['elements_missing_name'])}")
    for k in ("non_200", "duplicate_card_links"):
        for item in report[k][:15]:
            print(f"  [{k}] {item}")


if __name__ == "__main__":
    main()
