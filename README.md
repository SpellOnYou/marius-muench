# Marius Münch — personal site

Artist portfolio for **Marius Münch** (horror illustrator, Germany). Static HTML/CSS for GitHub Pages. English copy. No commissions.

Public references: [Instagram @m.m.muench](https://www.instagram.com/m.m.muench/), [Cara @muench](https://cara.app/muench).

## Preview

Serve the folder with any static server, or open `index.html` in a browser.

## Pages

| Page | File |
| --- | --- |
| Home (full-bleed hero) | `index.html` |
| Work gallery | `work.html` |
| About | `about.html` |
| Contact | `contact.html` |

## Add real artwork

1. Export images from Instagram / your archive.
2. Put them in `assets/work/` (e.g. `locustboy.jpg`).
3. In `index.html` and `work.html`, replace the matching `.placeholder` block with an `<img src="assets/work/...">`.

## Publish (GitHub Pages + domain)

1. Push this folder to a GitHub repository. For a root site, name it `YourUser.github.io`.
2. Settings → Pages → Deploy from branch `main`, folder `/ (root)`.
3. Custom domain: add a `CNAME` file with the domain only (e.g. `mariusmuench.com`), set it in Pages settings, point DNS at GitHub (`A` records `185.199.108.153`–`185.199.111.153`, `www` CNAME to `YourUser.github.io`).
