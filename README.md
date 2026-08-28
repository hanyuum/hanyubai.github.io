# Hanyu Bai — Academic Website

Single-page academic site. Plain HTML + CSS + ~30 lines of JS. No build step.

```
index.html   ← all content
styles.css   ← all styling (colours / fonts / layout in :root at the top)
assets/
  portrait.jpg     portrait, 4:5
  cat/cat1–11.jpg  slideshow photos of Hello Bai, 4:5, 800×1000
  paper1–8.svg     publication thumbnails, monoline, one ink colour
  CV.pdf
```

## Before you publish

Google Scholar and LinkedIn in the sidebar are still `href="#"`.
Search `TODO` in `index.html`.

## Editing

**Keep it short.** The whole page is ~620 words on purpose — a professor
scanning it should get the point in fifteen seconds. Every time you add a
sentence, ask what it replaces.

- **Highlight a keyword** — wrap it in `<span class="kw">…</span>`.
  One or two per sentence, never more; the colour only works while it is rare.
- **Add a publication** — copy an `<li class="pub">` block. Numbering is a CSS
  counter, so you never renumber by hand. Each needs a 200 × 136 thumbnail in
  `assets/`, stroke-only, one colour, no text.
- **`chip-alt`** is the maroon award label. Two on the page. Adding a third
  makes all three worth less.
- **Add a news item / a row** — copy an `<li>` in `.newslist` or a
  `<div class="row">`.
- **Cat slideshow** — drop a photo in `assets/cat/` and add one `<img>` to
  `#catShow`. The dots and the timer adjust themselves. Change the interval by
  editing `DELAY` (milliseconds) in the script at the bottom of `index.html`.
  Crop photos to 4:5 or they will be cropped for you.
- **Like button** — the tally is stored with `localStorage` under the key
  `hellobai.likes`, so it is *each visitor's own* count in *their own browser*.
  Nothing is sent anywhere and no one else can see it. A shared, cross-visitor
  counter is impossible on plain GitHub Pages: it needs somewhere to write to.
  If you want a real one, the least work is a hosted counter API or a small
  serverless function (Cloudflare Workers / Vercel) that the button POSTs to.

## Colours & fonts

`styles.css`, `:root`. The whole palette is two accents:

```css
--accent: #17365c;   /* ink blue: headings, links, rules, icons */
--seal:   #8a2b2b;   /* maroon: awards only */
```

Two fonts: Source Serif 4 for anything you read, Inter for anything you scan,
IBM Plex Mono for dates and numbers.

## Publish

Push to the `hanyubai.github.io` repo, root of `main`.
Settings → Pages → Source = `main` / `(root)`.
Keep `googlecc84573782908441.html` (Search Console verification), and the
`CNAME` file if you ever add a custom domain.
