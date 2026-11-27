# Personal homepage

Static site (HTML + CSS + a little vanilla JS, no build step, no external scripts) for GitHub Pages.
Fonts come from Google Fonts (IBM Plex Sans / IBM Plex Mono / Source Serif 4); everything else is local.

```
index.html                 Home: intro, publications, research cards, selected projects, CV tiles
projects.html              All projects (research first, then course and side projects)
projects/gs-ndn.html       GS-NDN paper page (IEEE IST 2026 poster): summary, idea, results, limits, poster, BibTeX
projects/carla-rl.html     UT-Car CARLA driving page: video, pipeline, reward lessons, results, my part
projects/vqa-boxing.html   Visual evidence boxing page: idea, design choices, grounding and VQA results
cv.html                    Full CV as a web page (no phone number); @media print = the PDF layout
teaching.html              Teaching and mentoring
papers/                    IST2026_GS-NDN.pdf (camera-ready), IST2026_GS-NDN_poster.pdf
cv/CV_Mahdi_Yaribaran.pdf  printed from cv.html
assets/style.css           theme tokens (dark / light) at the top, then components, print, reduced motion
assets/theme.js            applies the saved / system theme before first paint
assets/main.js             theme toggle, mobile menu, letter-by-letter headings, scroll reveal,
                           card spotlight, hero attention heat map, project-page TOC highlight, BibTeX copy
assets/media/              images and video used by the pages (see below)
```

## Media

| File | Used on | Source |
|---|---|---|
| gs-ndn-fig-scaling.png | home, projects, GS-NDN hero | `distributed-systems-projects/Final_Project/results/figures/fig_scaling.png` |
| gs-ndn-fig2.jpg | GS-NDN page | Fig. 2 cropped from the camera-ready PDF |
| gs-ndn-poster.jpg / -thumb.jpg | GS-NDN page | poster PDF rendered with the Windows PDF API (1500 px / 640 px wide) |
| carla-drive.mp4 / carla-drive-poster.jpg | CARLA page, cards | screen recording (placeholder until a recording of the latest run exists); poster = frame at 40 s |
| carla-sac-dashboard.png | CARLA page | `Carla-Integration-Modules/experiments/rl/sac/2026-07-07_02-54-05_Mehdi/plots.png` |
| vqa-*.png | VQA page | `visual-evidence-boxing/report/img/` |

To swap the CARLA video, replace `assets/media/carla-drive.mp4` (H.264 MP4, ideally under ~10 MB) and
`assets/media/carla-drive-poster.jpg` (a frame from the new clip). Nothing else needs to change.

Pathology and geochemistry stay at abstract level (no figures, numbers or data details) until they are published.

## Preview locally

```
python -m http.server 8765
```
then open http://localhost:8765

## Regenerate the CV PDF after editing cv.html

With the local server running (PowerShell). Link rows marked `no-print` are left out of the PDF.

```
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="cv\CV_Mahdi_Yaribaran.pdf" "http://localhost:8765/cv.html"
```

## Publish on GitHub Pages

1. Create a public repository named exactly `mahdiyari15.github.io`.
2. Push these files to `main`.
3. Settings -> Pages -> Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
4. After a minute the site is at https://mahdiyari15.github.io

## Keeping it up to date

- New paper: add an `<li>` under Publications in index.html and cv.html; badge classes are `b-acc`, `b-review`, `b-reg`, `b-prep`, `b-wip`; link buttons go in a `<ul class="pub-links">`.
- New project page: copy `projects/carla-rl.html`, keep the header/footer, and edit the hero, the `side-toc` list and the `<section id=...>` blocks (the TOC links must match the section ids). Add a card to projects.html (and index.html if it is a highlight).
- Components available on project pages: `.stats` (number tiles), `.flow` (numbered steps), `.fig` (figure + caption), `.tbl-wrap > .tbl` (scrollable table), `.note` (callout), `.two-col`, `.video-frame`, `.poster-wrap`, `.bib` (BibTeX with copy button).
