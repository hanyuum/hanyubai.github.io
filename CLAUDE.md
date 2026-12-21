# hanyubai.github.io (repo) — live at hanyuum.github.io/hanyubai.github.io

Hanyu Bai's academic homepage. Static site, no build step, no framework.
Published with GitHub Pages from the root of `main` of the repo
`github.com/hanyuum/hanyubai.github.io`. Because the GitHub account is `hanyuum`,
the live address is **https://hanyuum.github.io/hanyubai.github.io/** —
`hanyubai.github.io` is a 404. canonical, og:url, JSON-LD, sitemap and robots
all use the live address; keep them in step if the repo is ever renamed.

```
index.html      all content, the SVG sprite (filters + icons), and two inline
                scripts (cat slideshow, like button)
styles.css      all styling; the few knobs are in :root at the top
worker/         Cloudflare Worker for a shared like counter — NOT DEPLOYED YET
assets/
  portrait.jpg      4:5, 560x700, U-M talk photo framed from head to the podium M logo; shown 180px wide
  cat/cat1-11.jpg   slideshow photos of Hello, 4:5, 800x1000, shown in colour
  CV.pdf            linked from the header
  (MICDE_resume.pdf  old, unreferenced résumé — removed from the package Dec 2026; delete it from the repo too)
googlecc84573782908441.html   Google Search Console verification — NEVER DELETE
```

## Page structure — one page, old school

One column, no tabs, no JS navigation (Dec 2026 redesign, at Hanyu's
request: "an old professor's website", interdisciplinary research made
explicit, black-and-white hand-drawn figures and icons). Top to bottom:

```
header     portrait · name · role · one-line interdisciplinary tagline · links
nav        plain anchor links, one line of small caps
#research      paragraph + Fig. 1 (Venn: batteries / ML / energy systems)
               + three questions, each with a small sketch and [J1]-style refs
#publications  Journal [J#] · Conference [C#] · Preprints [P#]
#talks · #experience · #service · #awards
#education     dated rows + Fig. 2, hand-drawn travel map (Beijing → Vancouver
               → Singapore → Ann Arbor), inline SVG built from rough outlines
#elsewhere     Hello (slideshow + like + quote) and six fun facts with icons
footer     "Last updated <month year>" — update it when content changes
```

The `[J1]…[P3]` refs in Research must match the tags in Publications. If
papers are added or reordered, fix both.

---

## Hard rules — breaking these causes real damage

**Never rename `KEY` in the like-button script, and never move the site to a
new domain.** `KEY` is `hellobai.likes` and the count lives in each visitor's
`localStorage`, scoped to key + origin. Rewriting the page does not reset it;
renaming the key does, instantly and irreversibly. If the key ever must change,
append the old name to `LEGACY_KEYS` instead of replacing it. If a custom
domain is ever added, every existing visitor's count is gone — warn first.

**Publication titles, author lists, venue names, volumes and pages must match
the published paper exactly.** Never shorten a title or trim an author list to
save space on the page. `assets/CV.pdf` is the source of truth, and the site
follows its citation format (`Bai, H.` with initials, not full first names).

**Keep `googlecc84573782908441.html`.** Deleting it breaks Search Console
verification. Same for a `CNAME` file if one is ever added.

---

## Design rules

**Ink drawings, coloured type, colour photos** (Dec 2026, Hanyu: "照片还是要彩色的，然后字体可以是不同颜色的"). Body text `--ink #1b1b1b`; name, tagline, section headings, sub-headings, `[J1]` tags, dates and notes in oxblood `--head #7b2d26`; links in old-school blue `--link #1f4e8c`, underlined, inverting on hover; `--soft #666` for captions. Photos are in colour. Figures and icons stay black ink; the travel map is the one drawing that uses oxblood (shaded countries, route, labels).

**Publications are title-first.** Each entry is `.pt` (title, bold, its own line), then `.pm` lines: authors, then venue + notes + links. Keep that shape when adding papers.

**One reading face: EB Garamond.** Section headings are small caps with a
1px rule under them. **Caveat** is used only for handwritten annotations
inside figures — never for body text.

**Hand-drawn drawings.** Every figure and icon is a plain monoline SVG
(round caps, 1.5–1.8px, no fills except dots and the hatch pattern) run
through one of two displacement filters in the sprite at the top of
`index.html`: `#rough` for figures, `#rough-s` for 24px icons. That filter is
what makes the lines look inked by hand — draw clean geometry and let the
filter wobble it. Pencil feel: trace big shapes twice, the second at
`opacity .35` and slightly rotated. Icons are `<symbol>`s used via
`<svg><use href="#i-…"/></svg>`; put stroke attributes on the symbol's `<g>`
(document CSS does not reach inside `<use>`). Text in figures sits outside
the filtered group so it stays crisp.

**Old-school density, not clutter.** Plain lists, dated rows, `[J1]` tags,
no cards, no thumbnails, no shadows. Keep the Research paragraph short; the
detail lives in the lists below it.

**Photos:** portrait and cat photos are 4:5, with a thin ink frame. Anything else gets cropped by CSS, usually badly.

---

## Open items

- **Travel map outlines are hand-simplified**, not real geodata: fine for a sketch, not for precision. The route starts in Beijing. Taiwan is deliberately left unshaded (Hanyu, Dec 2026). Adjust in the `.fig.map` SVG under #education.
- **Worker not deployed.** `var ENDPOINT = ''` in the like-button script keeps
  the like button in local-per-visitor mode. To switch on the shared count:
  `cd worker && wrangler deploy`, then paste the printed `*.workers.dev` URL
  into `ENDPOINT`. Add any custom domain to `ALLOWED_ORIGINS` in
  `worker/worker.js` or writes get a 403.
- **Two publications are deliberately omitted** — Hanyu said no; ask before
  adding either:
  - *Effect of Polyvinylpyrrolidone and Lithium Chloride Composite
    Desiccant-Coated Heat Exchangers on Dehumidification Studies*, Applied
    Thermal Engineering 123318 (2024).
  - Chinese Patent CN 203997968 U (2014).
- **P1 shows only the Research Square preprint.** Don't name the journal it is under review at — Hanyu asked to drop that note (Dec 2026). Everything in this repo, this file included, is public on the live site.
- **No guestbook.** A private Google-Sheet note form was built and then
  dropped at Hanyu's request (Nov 2026). Don't re-add one unasked.
- **Link still missing** (shown without a link, never `#`): the
  impedance-reconstruction manuscript [P2]. The ITEC paper and the U-M ECE story
  are linked (Dec 2026, taken from the CV).
- **Stale files confirmed live (Dec 2026)** — nothing references them; delete them
  from the repo (github.dev or git): `assets/paper1.svg` … `paper9.svg`,
  `assets/paper.svg`, `assets/portrait.svg`, `assets/portrait.svg.jpg`,
  `index(1).html`, `site-fixes.css`, `assets/MICDE_resume.pdf`.

---

## Deploying

Files go at the **root** of the repo — `index.html` must not sit inside a
folder. Uploading through the GitHub web UI overwrites same-named files and
adds new ones but **never deletes**; use git to remove anything.

After publishing, hard-refresh (Ctrl+Shift+R). `styles.css` has a `?v=`
query string; bump it whenever the CSS changes.

---

## Working style

Verify before claiming. Check HTML tag balance, that every `assets/` path
resolves, that the figures render (the filters need the sprite present), and
that both inline scripts run, before saying something is done. Never ship
an `href="#"`.

Say plainly when something is not possible rather than building a version that
looks like it works — the like counter being per-browser rather than global is
the standing example.
