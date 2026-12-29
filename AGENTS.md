## Statistical Learning slides (Slidev)
CWD: ~/Università/stat_lear/lectures

- Branch `slidev` uses Slidev (installed globally via yay, v53.5.2); `master`
  keeps an old org-re-reveal + reveal.js 6 setup.
- Each lecture is a directory `LX/` (`L1/`, `L2/`, …) with `LX/slides.md` (entry).
- Shared CSS: `styles.css` at repo root (auto-loaded by Slidev; no reveal rules).
  Lecture-specific CSS: `<style>` block in that lecture's slides.md.
- First slide's frontmatter is the deck headmatter; keep it identical across
  lectures except title/info/lecture number:
    theme: none      # no theme package installed by the yay/global install
    title: Statistical Learning
    info: ...
    transition: fade
    class: text-center
- Slides are separated by `---`. Use `layout: section` for section/title slides
  (replaces org `*` headings + `data-name`). Slidev has no vertical slide
  stacks: flatten org `***` levels into linear slides.
- `lectures.org` is the course outline (planning only), not slides.
- If you learn something useful for future agents, ask the user to add or update it in this AGENTS.md.
