# Marius Münch — personal site

Artist portfolio for **Marius Münch** (horror illustrator, Germany). Static HTML/CSS for GitHub Pages. English copy. No commissions.

Public references used for the bio and titles: [Instagram @m.m.muench](https://www.instagram.com/m.m.muench/), [Cara @muench](https://cara.app/muench), [Maria Made of Wax — HS Mannheim](https://www.gestaltung.hs-mannheim.de/arbeiten/abschlussarbeiten/detail/maria-made-of-wax).

## Preview

If a local server is already running on port 4173, open http://127.0.0.1:4173/

Otherwise open `index.html` in a browser, or serve the folder with any static server.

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

`maria-made-of-wax.png` is already included (public thesis title card).

## Publish (GitHub Pages + domain)

Same pattern as a `username.github.io` user site:

1. Push this folder to a GitHub repository. For a root site, name it `YourUser.github.io`.
2. Settings → Pages → Deploy from branch `main`, folder `/ (root)`.
3. Custom domain: add a `CNAME` file with the domain only (e.g. `mariusmuench.com`), set it in Pages settings, point DNS at GitHub (`A` records `185.199.108.153`–`185.199.111.153`, `www` CNAME to `YourUser.github.io`).
