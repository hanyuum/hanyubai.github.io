# Starting a Claude Code session on this site

Open a terminal in this folder and run `claude`. Claude Code reads `CLAUDE.md`
automatically, so you do not need to explain the project — just say what you
want.

Paste this as your first message if you want it to orient itself first:

---

Read CLAUDE.md, then open index.html and styles.css and tell me:

1. anything in the page that now contradicts the rules in CLAUDE.md
2. the current visible word count
3. which of the open items you think is worth doing first, and why

Don't change anything yet.

---

## Things worth saying out loud in a session

- **"The like count is currently N."** Say this before asking for any redesign.
  Claude cannot read it — the number only exists in your browser, on the page.
- **"Don't touch the publication list."** Useful whenever you are asking for a
  visual change. Citations have been broken by well-meant shortening before.
- **"What does this replace?"** Ask it back whenever Claude proposes new copy.
  The page has a word budget and it only erodes in one direction.

## Asking for the things still open

- *Deploy the like counter:* "Walk me through deploying worker/, then wire the
  URL into ENDPOINT."
- *The two held-back publications:* "Add the Applied Thermal Engineering paper"
  or "Add a Patent block under Publications" — Claude has both citations in
  CLAUDE.md and will not add them unprompted.
- *Clean the repo:* "Check which of the stale files listed in CLAUDE.md are
  still in the repo and remove them."
