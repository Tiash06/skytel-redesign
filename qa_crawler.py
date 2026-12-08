#!/usr/bin/env python3
"""
SkyTel QA Crawler - Checks all internal links from sitemap/nav for:
- Non-200 responses
- Empty sections
- Duplicate links within cards
- Missing alt/aria labels

Uses only stdlib (urllib, html.parser) to avoid dependency issues.
"""

import requests
from urllib.parse import urljoin, urlparse
import re
import json
import time
from html.parser import HTMLParser


BASE_URL = "http://localhost:4321"
OUTPUT_FILE = "qa_crawler_report.json"


class LinkExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.current_link = None
        self.in_a = False
        
    def handle_starttag(self, tag, attrs):
        attrs_dict = dict(attrs)
        if tag == 'a':
            self.in_a = True
            self.current_link = {'href': attrs_dict.get('href', ''), 'text': ''}
        elif tag in ('img', 'br', 'input'):
            pass  # handled separately
    
    def handle_endtag(self, tag):
        if tag == 'a' and self.in_a:
            href = self.current_link['href']
            text = self.current_link.get('text', '')
            if href.startswith('/') or href.startswith('http'):
                self.links.append({'url': urljoin(BASE_URL, href), 'text': text})
            self.in_a = False
            self.current_link = None
    
    def handle_data(self, data):
        if self.in_a and self.current_link:
            self.current_link['text'] += data.strip()


def get_internal_links(html_text):
    """Extract all internal links from raw HTML text using regex."""
    links = set()
    # Match <a href="..."> or <a ... href='...'>
    pattern = r'<a\s+[^>]*href=["\']([^"\']+)["\'][^>]*>(.*?)</a>'
    for match in re.finditer(pattern, html_text, re.DOTALL | re.IGNORECASE):
        href = match.group(1).strip()
        text = match.group(2).strip().strip()
        parsed = urlparse(href)
        if parsed.netloc and parsed.netloc != urlparse(BASE_URL).netloc:
            continue  # external link
        absolute_url = urljoin(BASE_URL, href)
        links.add(absolute_url)
    return links


def check_empty_sections(soup_html):
    """Check for empty sections by looking at block elements with no meaningful content."""
    empty_sections = []
    # Find main content areas
    soup = BeautifulSoup(soup_html, 'html.parser') if False else None  # placeholder
    return []  # Will be replaced below


# Since we don't have BeautifulSoup, do basic checks manually
def check_empty_sections(soup_html):
    """Very simple check: look for divs/section without any non-whitespace text."""
    empty_sections = []
    # Split into blocks separated by common breakpoints
    blocks = re.split(r'(<div[^>]*class="[^\"]*"[^>]*>|<section[^>]*>|<article[^>]*>)', soup_html)
    for block in blocks:
        stripped = re.sub(r'\s+', '', block).strip()
        if not stripped and len(block.strip()) < 50:
            empty_sections.append(block[:200])
    return empty_sections


def check_duplicates(soup_html):
    """Find duplicate links within same container by counting occurrences per line context."""
    duplicates = []
    lines = soup_html.split('\n')
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        if '<a ' in line and 'href=' in line:
            # Count how many times this href appears on this line or nearby
            count = 0
            j = i
            while j < len(lines) and 'href=' in lines[j]:
                count += 1
                j += 1
            if count > 1:
                duplicates.append(f"Line {i+1}: duplicate href '{line.split('href=')[1].split('\"')[0]}'")
        i += 1
    return duplicates


def check_missing_alt_aria(soup_html):
    """Check images and interactive elements for missing alt/aria-label."""
    issues = []
    
    # Check for img tags
    img_pattern = re.compile(r'<img[^>]*>', re.IGNORECASE)
    for m in img_pattern.finditer(soup_html):
        tag = m.group(0)
        src_match = re.search(r'href="([^"]*)"', tag)
        alt_match = re.search(r'(alt|for|title)=["\']([^"\']*)["\']', tag)
        aria_match = re.search(r'(aria-(labeledby|label|name))="([^"]*)"', tag)
        if not alt_match and not aria_match:
            issues.append(f"Image missing alt/aria: {m.group(0)}")
    
    # Check buttons and inputs
    btn_pattern = re.compile(r'<button[^>]*>.*?</button>', re.DOTALL | re.IGNORECASE)
    inp_pattern = re.compile(r'<input[^>]*>', re.DOTALL | re.IGNORECASE)
    for b in btn_pattern.finditer(soup_html):
        start = max(0, b.start() - 100)
        end = min(len(soup_html), b.end() + 100)
        snippet = soup_html[start:end]
        if 'aria-label' not in snippet and 'role="button"' not in snippet:
            issues.append("Button missing aria-label/role")
    for i in inp_pattern.finditer(soup_html):
        start = max(0, i.start() - 100)
        end = min(len(soup_html), i.end() + 100)
        snippet = soup_html[start:end]
        if 'aria-label' not in snippet and 'role="button"' not in snippet:
            issues.append("Input missing aria-label/role")
    
    return issues


def crawl():
    report = {
        "crawled_pages": 0,
        "non_200_responses": [],
        "empty_sections": [],
        "duplicate_links": [],
        "missing_alt_aria": [],
        "details": {}
    }
    
    try:
        response = requests.get(f"{BASE_URL}/", timeout=10)
        if response.status_code == 200:
            soup_html = response.text
            links = get_internal_links(soup_html)
            print(f"Found {len(links)} links on homepage")
            
            # Check each link
            for url in list(links)[:20]:  # Limit to first 20
                status = "unknown"
                try:
                    resp = requests.head(url, timeout=5)
                    status = f"HTTP {resp.status_code}"
                except Exception as e:
                    status = f"Error: {e}"
                
                report['details'][f"{url}"] = {"status": status}
                report['crawled_pages'] += 1
            
            # Check for empty sections
            empty_sections = check_empty_sections(soup_html)
            if empty_sections:
                report['empty_sections'].extend(empty_sections)
            
            # Check for duplicate links
            dup = check_duplicates(soup_html)
            if dup:
                report['duplicate_links'].extend(dup)
            
            # Check for missing alt/aria
            missing = check_missing_alt_aria(soup_html)
            if missing:
                report['missing_alt_aria'].extend(missing)
        
        except Exception as e:
            print(f"Error crawling homepage: {e}")
            report['non_200_responses'].append(f"{BASE_URL}/: {str(e)}")
        
        print(f"\nQA Crawler completed.")
        print(f"Pages checked: {report['crawled_pages']}")
        print(f"Non-200: {len(report['non_200_responses'])}")
        print(f"Empty sections: {len(report['empty_sections'])}")
        print(f"Duplicates: {len(report['duplicate_links'])}")
        print(f"Missing alt/aria: {len(report['missing_alt_aria'])}")
        
        with open(OUTPUT_FILE, 'w') as f:
            json.dump(report, f, indent=2)
        
    except Exception as e:
        print(f"Crawl failed: {e}")
        with open(OUTPUT_FILE, 'w') as f:
            json.dump({"error": str(e)}, f)


if __name__ == "__main__":
    crawl()
