## Statistical Learning slides (org-re-reveal + reveal.js 6)
CWD: ~/Università/stat_lear/lectures

- Each lecture is a directory `LX/` (`L1/`, `L2/`, …) with `LX/slides.org`
  (source) and optional `LX/extra.css` (lecture-specific CSS).
- Generated output: `LX/export/slides.html` — never edit by hand; edit org/CSS and re-export.
- Shared CSS: `styles.css` at repo root (no uppercase headings, hidden section numbers).
- Preamble is identical across lectures; use relative paths (relative to
  `LX/export/slides.html`, multiple lines are all emitted). Only TITLE/SUBTITLE differ:
    #+REVEAL_EXTRA_CSS: ../../styles.css
    #+REVEAL_EXTRA_CSS: ../extra.css
- `num:t` gives stable slide ids (`#/slide-2-1-1`); keep it (`num:nil` gives content
  hashes that change every recompile). `reveal_history:t` updates URL; `toc:nil`, `email:t`.
- `REVEAL_HLEVEL: 2`: level-2 headings are horizontal slides; deeper headings become
  vertical slides inside the same stack.
- `REVEAL_PLUGINS` replaces the default list; keep `(markdown notes search zoom)`.
- Inline raw HTML needs `@@html:...@@`; multi-line HTML uses `#+begin_export html`.
- Code blocks use org htmlize; reveal highlight.js was tried and reverted. If ever
  re-enabled, `REVEAL_HIGHLIGHT_CSS` is treated as a literal path (`%r/...` or URL),
  not a theme name.
- Re-export from `LX/`:
  emacs --batch -Q --eval '(progn (package-initialize) (require (quote org-re-reveal)) (find-file "slides.org") (org-re-reveal-export-to-html))'
  Batch `-Q` does not load the init.el hook that adds `data-name` to level-1 headings:
  add `:REVEAL_EXTRA_ATTR: data-name="..."` manually on them or replicate the hook.
  Don't create temp `.org` files in `LX/` with the same `EXPORT_FILE_NAME` (overwrites `slides.html`).
- `lectures.org` is the course outline, not slides. reveal.js 6.0.2 and
  reveal.js-simplemenu are in `node_modules` (no network needed).
- If you learn something useful for future agents, ask the user to add or update it in this AGENTS.md.
