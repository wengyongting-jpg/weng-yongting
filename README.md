# Weng Yongting — portfolio

[![CI](https://github.com/wengyongting-jpg/weng-yongting/actions/workflows/ci.yml/badge.svg)](https://github.com/wengyongting-jpg/weng-yongting/actions/workflows/ci.yml)

Live site: **https://wengyongting-jpg.github.io/weng-yongting/**

A portfolio built around one argument: **deterministic gates before probabilistic
generation, verified with measurements, with a human in the loop.** The four case
studies are evidence for that method, not four unrelated projects.

## The method and its proofs

| Case | Deterministic gate | Checkable result |
|---|---|---|
| Policy RAG | Retrieval thresholds choose answer / clarify / abstain before the model runs | 22/22 routing, 17/17 grounding, 10/12 answers; two failures published |
| Text-to-SQL | BFS over a table-correlation graph builds JOIN paths | Model cannot invent JOIN keys; standalone repo |
| Sales agent | Kernel owns scoring, state, escalation and cost caps | 354 backend + 283 frontend tests (team project, attributed) |
| Period | Keyword extraction + confirmation before memory is written | 12 unit tests over extraction and the urgent-symptom card |

The homepage presents these as four cards; Period is framed as a small experiment,
not a clinical product.

## Run locally

Node.js 20+.

```bash
npm ci
npm run dev      # local dev server
npm run lint     # oxlint, expected 0 warnings
npm run build    # production build
npm run preview  # serve the build
```

Deploy to GitHub Pages with `npm run deploy` (the `predeploy` script builds with
`--base /weng-yongting/`).

## Performance notes

- 159 slide images converted from PNG to WebP: **92.5 MB → 16.1 MB** in `public/`.
- Route-level code splitting: the entry bundle dropped from **826 KB to 251 KB**;
  case-study data (43 KB chunk) loads only on a case page.
- three.js is a lazy chunk (~506 KB raw / 127 KB gzip) used only by the hero
  artwork, so it stays out of the first bundle.
- Gallery images keep native lazy loading; the first screen is well under 2 MB.
- Routes use hash navigation (`/#/resume`) so every deep link stays HTTP 200 on
  GitHub Pages. `/resume/` is a static, crawlable summary with the same core
  content, for scrapers that do not execute JavaScript.

## Structure

```text
src/pages/        route-level pages (case study and secondary pages lazy-loaded)
src/components/   hero artwork, cards, navigation
src/data/         profile, project registry, case-study content
public/projects/  WebP slide galleries per case
```

All external links use HTTPS. The former unauthenticated SalesPilot admin/customer
HTTP links have been removed from the site; the case links to the repository and the
recorded demo instead.

## Contact

- LinkedIn: https://www.linkedin.com/in/yongting-c
- GitHub: https://github.com/wengyongting-jpg
- Email: wengyongting@gmail.com

## License

MIT — see [LICENSE](LICENSE).
