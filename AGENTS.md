## Statistical Learning slides (Slidev)
CWD: ~/Università/stat_lear/lectures

- Branch `slidev` uses Slidev (installed globally via yay, v53.5.2); `master`
  keeps an old org-re-reveal + reveal.js 6 setup.
- Each lecture is a directory `LX/` (`L1/`, `L2/`, …) with `LX/slides.md` (entry).
- Shared CSS: `addon/styles.css`, loaded via `"slidev": { "addons": ["./addon"] }`
  in `package.json`. There is no root `styles.css`.
  Lecture-specific CSS: `<style>` block inside that lecture's `slides.md`.
  Slidev compiles per-slide `<style>` blocks scoped to the slide they appear in,
  so a style block only applies to that slide.
- First slide's frontmatter is the deck headmatter; copy `L1/slides.md`'s
  headmatter and keep it identical across lectures except title/info/lecture
  number.
- Slides are separated by `---`. Use `layout: section` for section/title slides
  (replaces org `*` headings + `data-name`). Slidev has no vertical slide
  stacks: flatten org `***` levels into linear slides.
- `lectures.org` is the course outline (planning only), not slides.
- Checking slides headlessly:
  - Slide route `http://localhost:PORT/N` uses 1-based slide order (no `#/`).
  - Chromium: `chromium --headless=new --no-sandbox --disable-gpu
    --user-data-dir=/tmp/prof --virtual-time-budget=8000
    --screenshot=out.png --window-size=980,552 URL` (user-data-dir avoids
    sandbox errors); `--dump-dom` works too.
  - Firefox `--headless --screenshot` captures before async rendering finishes
    (blank); use geckodriver WebDriver instead (POST /session, POST /url,
    sleep, GET /screenshot, POST /execute/sync).
  - Measure layout via `getBoundingClientRect()`; CSS px are scaled by the
    slide (~0.886 at a 980px window).
- If you learn something useful for future agents, or notice that the file is stale,
  ask the user to add or update it in this AGENTS.md.
