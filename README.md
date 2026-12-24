# Danantara Indonesia homepage clone

A static rebuild of https://www.danantaraindonesia.co.id/ (English homepage). No build step is needed to view it.

## Run

```
node tools/serve.js 4173
```

Then open http://localhost:4173. You can also open `index.html` directly, but the hero video streams more reliably through the server.

## Files

| Path | What it holds |
|---|---|
| `index.html` | Generated page. Don't edit it by hand; run `node tools/build.js` instead |
| `tools/build.js` | Generator: header, footer, popup and report-book markup, plus the source's homepage sections (`tools/source-main.html`) with asset URLs rewritten to local files |
| `css/base.css` | Fonts, header with mega-menus, search bar, mobile menu, footer |
| `css/home.css` | The source's homepage section styles, scoped to `.home` |
| `css/popup.css`, `css/book.css` | Annual report popup and the opening-book overlay |
| `js/main.js` | Behaviors: hero intro and parallax, word-by-word fact reveal and counters, pinned five-phase SOE timeline, framework line drawings, portfolio scroll-spy, pinned governance window, popup, book |
| `js/gsap.min.js`, `js/ScrollTrigger.min.js` | GSAP 3.12.5 |
| `assets/` | Images, hero video, logos and fonts downloaded from the source |

## Links

Every other page on the source site (About, Our Ecosystem, Media Center, news articles, search results, language versions) is outside this clone, so those links still go to danantaraindonesia.co.id.
