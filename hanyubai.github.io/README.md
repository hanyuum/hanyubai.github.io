# Hanyu Bai — Academic Website

One-page, old-school academic site: one serif in a few ink colours, colour
photos, hand-drawn black figures and icons, and a hand-drawn travel map. Plain HTML + CSS + two small scripts. No build step.

```
index.html   ← all content, plus the SVG sprite (hand-drawn filters + icons)
styles.css   ← all styling (the few knobs are in :root at the top)
assets/
  portrait.jpg     portrait, 4:5
  cat/cat1–11.jpg  slideshow photos of Hello, 4:5, 800×1000
  CV.pdf
```

## Editing

- **Add a publication** — copy an `<li>` in the right `.pubs` list and give it
  the next tag (`[J6]`, `[C3]`, `[P4]`). Tags are typed by hand; if you
  renumber, update the `[J1, …]` references in the Research section too.
  Copy the citation from the CV exactly.
- **Add a talk, job, award** — copy a `<div class="row">` in that section.
- **Change the date in the footer** ("Last updated …") whenever you edit.
- **Hand-drawn look** — figures and icons are ordinary SVG lines; the
  `#rough` / `#rough-s` filters at the top of `index.html` make them wobble
  like ink. To add an icon, copy a `<symbol>` there and use it with
  `<svg><use href="#i-name"/></svg>`.
- **Cat slideshow** — drop a photo in `assets/cat/` and add one `<img>` to
  `#catShow`. The dots and the timer adjust themselves. Change the interval by
  editing `DELAY` (milliseconds) in the script at the bottom of `index.html`.
  Crop photos to 4:5 or they will be cropped for you.
- **Like button** — two modes, switched by one line in the script at the
  bottom of `index.html`:

  ```js
  var ENDPOINT = '';   // '' = local only; paste your Worker URL for a shared count
  ```

  **Local mode (default).** The tally is stored with `localStorage` under
  `hellobai.likes` — each visitor's own count, in their own browser. Nothing is
  sent anywhere, and no one else, including you, can see it.

  **Never rename that key.** The local count is tied to the key and the domain,
  not to the files. Replacing every file in this repo does not reset it;
  renaming the key does, instantly and irreversibly. If the key ever has to
  change, add the old name to `LEGACY_KEYS` instead of replacing it.

## A real, shared like counter

`worker/` holds a Cloudflare Worker that keeps one number for everybody. Free
tier is far more than this needs. Deploy takes about five minutes:

```bash
npm install -g wrangler
cd worker
wrangler login
wrangler deploy
```

`wrangler deploy` prints a URL like `https://hellobai-likes.<you>.workers.dev`.
Paste it into `ENDPOINT` in `index.html`, push, and the button switches to the
shared total. The local tally still drives the button's on/off state and is the
fallback if the Worker is ever unreachable.

**Why a Durable Object and not KV.** The count is stored in a single Durable
Object, so simultaneous likes are serialised and none are lost. A plain KV
read-modify-write would silently drop one of two concurrent writes.

**If you add a custom domain**, add it to `ALLOWED_ORIGINS` at the top of
`worker/worker.js` and redeploy, or writes from the new domain get a 403.

Costs nothing to leave `ENDPOINT` empty — the page works either way.

## Colours & fonts

`styles.css`, `:root`:

```css
--ink:  #1b1b1b;   /* body text, drawings, icons */
--head: #7b2d26;   /* oxblood: name, headings, tags, dates */
--link: #1f4e8c;   /* links */
```

One reading face, EB Garamond; Caveat only for handwriting inside figures.

## Publish

Push to the `hanyuum/hanyubai.github.io` repo, root of `main`. Live at
https://hanyuum.github.io/hanyubai.github.io/.
Settings → Pages → Source = `main` / `(root)`.
Keep `googlecc84573782908441.html` (Search Console verification), and the
`CNAME` file if you ever add a custom domain.
