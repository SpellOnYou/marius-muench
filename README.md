# Marius Münch — personal site

Artist portfolio for **Marius Münch**. Static HTML/CSS for GitHub Pages. English copy. No commissions.

Public reference: [Cara @muench](https://cara.app/muench).

## Preview

Serve the folder with any static server, or open `index.html` in a browser.

## Pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| Work gallery | `work.html` |
| About | `about.html` |
| Contact | `contact.html` |

## Add artwork

The gallery shows image files from `assets/work/`. No HTML edit is needed when the file name matches the piece.

| Piece | File name |
| --- | --- |
| Locustboy | `locustboy.jpg` |
| Odonata Christus | `odonata-christus.jpg` |
| Schneckman | `schneckman.jpg` |
| Feverdream of a monk | `feverdream.jpg` |

`.jpeg`, `.png`, `.webp`, and `.gif` also work. Upload the files on GitHub: open `assets/work`, choose **Add file → Upload files**, then commit. The live site picks them up after GitHub Pages rebuilds.

Until a file is present, that slot stays a titled placeholder.

GitHub Pages allows artistic work, and can restrict graphic sexual depictions. Keep the public gallery within those rules.

## GitHub Pages

This site is plain files, so Pages can serve the repository root.

1. Create a **public** GitHub repository, for example `marius-muench`.
2. Push this folder to the `main` branch.
3. Repository **Settings → Pages → Build and deployment**: Deploy from a branch, `main`, folder `/ (root)`.
4. The site appears at `https://USERNAME.github.io/marius-muench/`.

## Custom domain (`mariusmuench.com`)

The repository root contains a `CNAME` file with `mariusmuench.com`.

1. At Porkbun, URL forwarding is removed and DNS points at GitHub:
   - Apex `mariusmuench.com`: four `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   - IPv6: `AAAA` records to `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.
   - `www`: `CNAME` to `spellonyou.github.io`.
2. In the repository, **Settings → Pages → Custom domain**, enter `mariusmuench.com` and save.
3. After DNS resolves, turn on **Enforce HTTPS** in Pages settings. The certificate can take up to a day.

GitHub then redirects `www` and the apex to each other. DNS can take minutes to 24 hours.
