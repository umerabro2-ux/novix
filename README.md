# NOVIX

NOVIX is a fast, responsive, browser-based creator toolkit with 100 distinct writing, planning, branding, video, and discovery tools. The tools use local templates and JavaScript; they do not require an account, external AI API, or paid service.

## Run it

Open `index.html` in a modern browser, or serve this folder with any static web server. For example, from this folder run `python -m http.server 8000` and open `http://localhost:8000`.

## Tool directory

Open `tools.html` to search all 100 tools, filter by category, and use an inline builder. Each tool has a focused workflow and output format. Results are generated locally and can be copied individually or together. The separate `*-generator.html` pages remain available for the original standalone tools.

## Hashtag notes

Hashtag ideas are matched from a small set of built-in niche vocabularies with broad and community tags. The tool does not scrape platforms or claim to rank live popularity. Review tags for relevance and platform rules.

## Before publishing

1. Replace `https://www.example.com` in canonical links, Open Graph URLs, `robots.txt`, and `sitemap.xml` with the real domain.
2. Confirm the Contact page's email address spelling and deliverability.
3. Review the draft legal pages for the site operator, location, and applicable law.
4. Newsletter UI is a preview only; it does not subscribe or save addresses.
5. Bootstrap Icons and Google Fonts load from third-party CDNs. Self-host assets if desired.
6. Ad placement is reserved only. No AdSense script is included, and approval is not claimed.

## Project structure

- `index.html`: homepage
- `tools.html`: searchable 100-tool directory and builder
- `*-generator.html`: standalone caption, hashtag, title, description, bio, TikTok, and idea pages
- `assets/js/catalog.js`: the 100 tool definitions
- `assets/js/toolbox.js`: search, category filters, tool workflows, and copy actions
- `assets/js/tools.js`: standalone generator logic
- `assets/js/main.js`: mobile navigation, footer credit, newsletter preview
- `assets/css/style.css`: responsive theme
- `assets/css/toolbox.css`: searchable directory and interactive builder styles
- `assets/icons/favicon.svg`: NOVIX mark
- `about.html`, `contact.html`, `privacy.html`, `terms.html`, `disclaimer.html`: site information

## Check the tool directory

Run `node tests/toolbox-smoke.cjs` to verify the catalog has 100 unique tools, all 10 categories render, filters work, and every tool produces readable output.

## Deploy

Upload the site files to a static host with HTTPS. Use this folder as the published root, then update the domain placeholders in metadata, `robots.txt`, and `sitemap.xml`.
