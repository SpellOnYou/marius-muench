# Marius Münch — personal site

Artist portfolio for **Marius Münch**. Static HTML/CSS for GitHub Pages. English copy. No commissions.

Public references: [Instagram @m.m.muench](https://www.instagram.com/m.m.muench/), [Cara @muench](https://cara.app/muench).

## Preview

Serve the folder with any static server, or open `index.html` in a browser.

## Pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| Work gallery | `work.html` |
| About | `about.html` |
| Contact | `contact.html` |

## Add real artwork

1. Export images from Instagram / your archive.
2. Put them in `assets/work/` (e.g. `locustboy.jpg`).
3. In `index.html` and `work.html`, replace the matching `.placeholder` block with an `<img src="assets/work/...">`.

GitHub Pages allows artistic work, and can restrict graphic sexual depictions. Keep the public gallery within those rules.

## GitHub Pages

This site is plain files, so Pages can serve the repository root.

1. Create a **public** GitHub repository, for example `marius-muench`.
2. Push this folder to the `main` branch.
3. Repository **Settings → Pages → Build and deployment**: Deploy from a branch, `main`, folder `/ (root)`.
4. The site appears at `https://USERNAME.github.io/marius-muench/`.

Do not add a `CNAME` file until the custom domain is registered and you are ready to point DNS at GitHub. A `CNAME` makes GitHub redirect the github.io address to that domain.

## Custom domain (`mariusmuench.com`)

Buy the domain first. Then:

1. In the repository, **Settings → Pages → Custom domain**, enter `mariusmuench.com` and save. GitHub adds a `CNAME` file with that domain only.
2. At the registrar, DNS:
   - Apex `mariusmuench.com`: four `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   - Optional IPv6: `AAAA` records to `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.
   - `www`: `CNAME` to `USERNAME.github.io` (username only, no repository name).
3. After DNS resolves, turn on **Enforce HTTPS** in Pages settings. The certificate can take up to a day.

GitHub then redirects `www` and the apex to each other. DNS can take minutes to 24 hours.
