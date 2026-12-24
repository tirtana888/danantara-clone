// Builds index.html from the source page's server-rendered homepage markup.
// Usage: node tools/build.js <path-to-source-main.html>
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const src = process.argv[2] || path.join(__dirname, 'source-main.html');
let main = fs.readFileSync(src, 'utf8');

const SITE = 'https://www.danantaraindonesia.co.id';
const CDN = 'https://d19ypesdspgr78.cloudfront.net';
const assetMap = {
  '981/home-bpi-v2-hero-poster.jpg': 'home-bpi-v2-hero-poster.jpg',
  '982/home-bpi-v2-soe-1.webp': 'home-bpi-v2-soe-1.webp',
  '983/home-bpi-v2-soe-2.webp': 'home-bpi-v2-soe-2.webp',
  '984/home-bpi-v2-soe-3.webp': 'home-bpi-v2-soe-3.webp',
  '985/home-bpi-v2-soe-4.webp': 'home-bpi-v2-soe-4.webp',
  '986/home-bpi-v2-soe-5.webp': 'home-bpi-v2-soe-5.webp',
  '1000/home-bpi-v2-chandra.webp': 'home-bpi-v2-chandra.webp',
  '998/home-bpi-v2-qia.webp': 'home-bpi-v2-qia.webp',
  '999/home-bpi-v2-psel.webp': 'home-bpi-v2-psel.webp',
  '786/Hajj_Village.webp': 'Hajj_Village.webp',
  '997/home-bpi-v2-jbs.webp': 'home-bpi-v2-jbs.webp',
  '1002/home-bpi-v2-gov.webp': 'home-bpi-v2-gov.webp',
  '1013/Cover_Annual_Report_2025__1_.webp': 'Cover_Annual_Report_2025.webp',
  '1037/Cover_Artikel_CX100__2500x1667.webp': 'Cover_Artikel_CX100__2500x1667.webp',
  '1033/TAZ04827.JPG__1_.webp': 'TAZ04827.webp',
  '1029/DSC03313.JPG__1___1_.webp': 'DSC03313.webp',
};
for (const [k, v] of Object.entries(assetMap)) main = main.split(`${CDN}/${k}`).join(`assets/img/${v}`);
main = main.replace(/--hero-bg-(d|m):url\(assets\//g, '--hero-bg-$1:url(../assets/');
main = main.split(`${CDN}/1011/Video-Banner-Danantara.mp4`).join('assets/video/hero.mp4');
// Inline <script> tags are re-implemented in js/main.js
main = main.replace(/<script>[\s\S]*?<\/script>/g, '');
main = main.replace(/<!-- -->/g, '');
main = main.replace(/HomeV2ReportBook_trigger__9qVbf/g, 'rb-trigger').replace('class="rep-book rb-trigger"', 'class="rep-book rb-trigger" id="bookTrigger"');
main = main.replace(/playsInline=""/g, 'playsinline').replace(/preload="none"/, 'preload="auto" autoplay');
if (/cloudfront/.test(main)) throw new Error('unmapped CDN asset left: ' + main.match(/https:\/\/d19[^"')]*/)[0]);

const arrow = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3.125 10H16.875" stroke-width="1.5" stroke="currentColor"/><path d="M11.25 4.375L16.875 10L11.25 15.625" stroke-width="1.5" stroke="currentColor"/></svg>';
const chev = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.3"/></svg>';
const chevR = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 4l4 4-4 4" stroke="currentColor" stroke-width="1.5"/></svg>';
const ukFlag = '<svg class="flag" viewBox="0 0 60 30" aria-hidden="true"><clipPath id="uk"><path d="M0 0v30h60V0z"/></clipPath><g clip-path="url(#uk)"><path d="M0 0v30h60V0z" fill="#012169"/><path d="M0 0l60 30m0-30L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30m0-30L0 30" stroke="#C8102E" stroke-width="4"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#C8102E" stroke-width="6"/></g></svg>';
const idFlag = '<svg class="flag" viewBox="0 0 3 2" aria-hidden="true"><path fill="#fff" d="M0 0h3v2H0z"/><path fill="#ce1126" d="M0 0h3v1H0z"/></svg>';
const cnFlag = '<svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><path fill="#de2910" d="M0 0h30v20H0z"/><path fill="#ffde00" d="M5 2l1.2 3.6H10L7 7.8l1.1 3.6L5 9.2l-3.1 2.2L3 7.8 0 5.6h3.8z"/></svg>';
const li = '<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M17.04 17.04h-2.96v-4.64c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.77 1.2-1.77 2.44v4.72H7.8V7.5h2.84v1.3h.04c.4-.75 1.36-1.54 2.8-1.54 3 0 3.56 1.97 3.56 4.54v5.24zM4.46 6.2a1.72 1.72 0 110-3.44 1.72 1.72 0 010 3.44zm1.49 10.84H2.98V7.5h2.97v9.54zM18.52 0H1.48C.66 0 0 .65 0 1.44v17.12C0 19.35.66 20 1.48 20h17.04c.82 0 1.48-.65 1.48-1.44V1.44C20 .65 19.34 0 18.52 0z"/></svg>';
const ig = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="1.75" y="1.75" width="16.5" height="16.5" rx="4.5"/><circle cx="10" cy="10" r="3.75"/><circle cx="14.9" cy="5.1" r=".9" fill="currentColor" stroke="none"/></svg>';
const searchIco = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>';
const x = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const L = (p) => SITE + p;
const LI = 'https://www.linkedin.com/company/danantaraindonesia/';
const IG = 'https://www.instagram.com/danantara.indonesia/';

const menus = {
  about: { label: 'About', main: [['Overview', L('/about')], ['Our People', null, 'people']],
    subs: { people: [['Overview', L('/about/our-people')], ['Supervisory Board', L('/about/our-people/supervisory-board')], ['BPI Danantara', L('/about/our-people/bpi-danantaras')], ['Danantara Asset Management', L('/about/our-people/structure-danantara-asset-management')], ['Danantara Investment Management', L('/about/our-people/danantara-investment-managementx')], ['Danantara Development Management Fund', L('/about/our-people/danantara-development-management-fund')]] } },
  eco: { label: 'Our Ecosystem', main: [['Overview', L('/our-ecosystem')], ['Danantara Asset Management', null, 'dam'], ['Danantara Investment Management', null, 'dim'], ['Danantara Development Management Fund', null, 'ddmf']],
    subs: { dam: [['Overview', L('/dam')], ['Strategic Agenda', L('/dam/strategic-agenda')], ['Portfolio', L('/dam/portfolio')]], dim: [['Overview', L('/dim')], ['Investment Strategy', L('/dim/investment-strategy')]], ddmf: [['Overview', L('/ddmf')], ['Investment Strategy', L('/ddmf/investment-strategy')]] } },
  gov: { label: 'Corporate Governance', main: [['Corporate Governance', L('/corporate-governance/corp-law-regulation-bpi')], ['Whistleblowing System', L('/corporate-governance/wbs')], ['Annual Reports', L('/corporate-governance/annual-report')]], subs: {} },
};

const megaHtml = Object.entries(menus).map(([k, m]) => `
    <div class="mega" id="mega-${k}" data-mega="${k}">
      <span class="eb">${m.label}</span>
      <div class="mega-cols">
        <div class="mega-main">${m.main.map(([t, h, s]) => h ? `<a href="${h}">${t}</a>` : `<button type="button" data-sub="${s}">${t} ${chevR}</button>`).join('')}</div>
        ${Object.entries(m.subs).map(([s, items]) => `<div class="mega-sub" data-subpanel="${s}">${items.map(([t, h]) => `<a href="${h}">${t}</a>`).join('')}</div>`).join('')}
      </div>
      <div class="mega-soc"><a href="${LI}" aria-label="LinkedIn">${li}</a><a href="${IG}" aria-label="Instagram">${ig}</a></div>
    </div>`).join('');

const mobileHtml = Object.values(menus).map(m => `
    <div class="mm-g"><span class="eb">${m.label}</span>${m.main.map(([t, h, s]) => h ? `<a href="${h}">${t}</a>` : `<a href="${m.subs[s][0][1]}">${t}</a>${m.subs[s].filter(([st], i) => !(s !== 'people' && i === 0)).map(([st, sh]) => `<a class="sub" href="${sh}">${st}</a>`).join('')}`).join('')}</div>`).join('') + `
    <div class="mm-g"><a href="${L('/media-center')}">Media Center</a><a href="${L('/help-center')}">Help Center</a></div>
    <div class="mm-lang"><a class="cur" href="${SITE}/">English</a><a href="${SITE}/id">Bahasa Indonesia</a><a href="${SITE}/zh">中文</a></div>`;

const header = `
<header class="nav" id="nav">
  <div class="nav-bar">
    <a class="nav-logo" href="./" aria-label="Danantara Indonesia home">
      <img class="lg-l" src="assets/img/img_logo-light.webp" alt="Danantara Indonesia" width="148" height="48">
      <img class="lg-d" src="assets/img/img_logo-dark.webp" alt="" width="148" height="48">
    </a>
    <ul class="nav-links">
      <li><button type="button" class="nl" data-menu="about" aria-expanded="false" aria-controls="mega-about">About ${chev}</button></li>
      <li><button type="button" class="nl" data-menu="eco" aria-expanded="false" aria-controls="mega-eco">Our Ecosystem ${chev}</button></li>
      <li><button type="button" class="nl" data-menu="gov" aria-expanded="false" aria-controls="mega-gov">Corporate Governance ${chev}</button></li>
      <li><a class="nl" href="${L('/media-center')}">Media Center</a></li>
      <li><a class="nl" href="${L('/help-center')}">Help Center</a></li>
      <li><button type="button" class="nl" data-menu="lang" aria-expanded="false" aria-controls="langMenu">${ukFlag} English ${chev}</button></li>
    </ul>
    <div class="nav-right">
      <button type="button" class="nav-search" id="searchBtn" aria-label="Search" aria-expanded="false">${searchIco}</button>
      <button type="button" class="nav-burger" id="burger" aria-label="toggle mobile menu"><span></span></button>
    </div>
  </div>${megaHtml}
  <div class="lang" id="langMenu" data-mega="lang">
    <a class="cur" href="${SITE}/">${ukFlag} English</a><a href="${SITE}/id">${idFlag} Bahasa Indonesia</a><a href="${SITE}/zh">${cnFlag} 中文</a>
  </div>
  <form class="srch" id="srch" action="${L('/result')}" method="get" role="search">
    ${searchIco}<input type="search" name="q" placeholder="Search..." aria-label="Search" autocomplete="off"><input type="hidden" name="type" value="all">
    <button type="button" class="clr" id="srchClr" aria-label="Clear search">${x}</button>
  </form>
</header>
<div class="mm" id="mm" aria-hidden="true">
  <div class="mm-top"><a class="nav-logo" href="./"><img class="lg-l" src="assets/img/img_logo-light.webp" alt="Danantara Indonesia"></a><button type="button" id="mmClose" aria-label="Close menu">${x}</button></div>${mobileHtml}
</div>`;

const fcol = (t, items) => `<div><span class="lb">${t}</span><ul>${items.map(([a, h]) => `<li><a href="${h}">${a}</a></li>`).join('')}</ul></div>`;
const footer = `
<footer class="foot">
  <div class="foot-top">
    <a class="foot-cu" href="${L('/help-center')}">Contact Us <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 19L19 5M8 5h11v11"/></svg></a>
    <div class="foot-addr"><span class="lb">Address</span><p>Wisma Danantara Indonesia<br>Jl. Jend. Gatot Subroto Kav. 36-38, South Jakarta, Indonesia 12190</p></div>
  </div>
  <div class="foot-cols">
    ${fcol('Main Sites', [['BPI Danantara', './'], ['Danantara Asset Management', L('/dam')], ['Danantara Investment Management', L('/dim')], ['Danantara Development Management Fund', L('/ddmf')]])}
    ${fcol('Media Center', [['Press Releases', L('/media-center/press-releases')], ['Announcements', L('/media-center/announcement')], ['Media Assets', L('/media-center/asset')]])}
    ${fcol('Other Links', [['Investor Relations', L('/investor-relations')], ['Whistleblowing System', L('/corporate-governance/wbs')], ['Vulnerability Disclosure Program', 'https://vdp.danantaraindonesia.com/']])}
    ${fcol('Social Media', [['Instagram', IG], ['Linkedin', LI]])}
  </div>
  <div class="foot-bot">© 2026 Badan Pengelola Investasi Daya Anagata Nusantara (BPI Danantara)</div>
</footer>`;

const popup = `
<div class="pop-pop" id="pop" role="dialog" aria-modal="true" aria-labelledby="popT">
  <div class="pop-bg" data-close></div>
  <div class="pop-card" tabindex="-1">
    <button type="button" class="pop-close" data-close aria-label="Close">${x.replace('viewBox', 'width="24" height="24" viewBox')}</button>
    <img class="pop-book" src="assets/img/annual-report-2025-front.webp" width="832" height="900" alt="Danantara Indonesia Annual Report 2025: Energy for the Future">
    <h2 class="pop-title" id="popT">A Commitment to Transparency</h2>
    <p class="pop-desc">Our 2025 Annual Report, <i>Energy for the Future</i>, sets out how we managed state investments and state-owned enterprise assets in our first year.</p>
    <a class="pop-btn pop-btnPrimary" href="${L('/corporate-governance/annual-report')}">Read More ${arrow}</a>
  </div>
</div>`;

const contents = ['Institutional Overview', 'Economic and Market Analysis', 'Achievements', 'SOE Transformation through Danantara Asset Management', 'Strategic Investments through DIM', 'Organizational and HR Development', 'Value and Impact for Indonesia'];
const figures = [['IDR 203.4 trillion', 'Profitability in the first year of operations'], ['8.7%', 'Return on Equity (12-month pro forma performance)'], ['IDR 11,607 trillion', 'Consolidated total assets']];
const book = `
<div class="rb-ov" id="bookOv" role="dialog" aria-modal="true" aria-label="Annual Report 2025" hidden>
  <div class="rb-bg"></div>
  <button type="button" class="rb-close" id="bookClose">Close ${x}</button>
  <div class="rb-stage">
    <div class="rb-book" id="book">
      <img class="rb-poster" src="assets/img/Cover_Annual_Report_2025.webp" alt="">
      <div class="rb-sheets">
        <div class="rb-paper"><div class="rb-in">
          <h3 class="rb-head">Key figures</h3><i class="rb-rule"></i>
          <dl class="rb-figures">${figures.map(([v, d]) => `<div><dt>${v}</dt><dd>${d}</dd></div>`).join('')}</dl>
          <a class="rb-more" href="${L('/corporate-governance/annual-report')}">Download Report <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M10 3v12M5 10l5 5 5-5"/></svg></a>
          <small class="rb-note">Our inaugural Annual Report covers Danantara Indonesia's first year, including highlights of our audited consolidated financial statements, governance, strategic achievements, global partnerships, and social initiatives.</small>
        </div></div>
        <div class="rb-cover">
          <div class="rb-front" style="--cover:url(../assets/img/Cover-Transition.webp)"></div>
          <div class="rb-inside"><div class="rb-in">
            <img class="rb-logo" src="assets/img/img_logo-light.webp" alt="Danantara Indonesia">
            <h3 class="rb-title">Annual Report 2025</h3><p class="rb-tag">Energy for the Future</p><i class="rb-rule"></i>
            <ol class="rb-contents">${contents.map((c, i) => `<li><span>${c}</span><span>${String(i + 1).padStart(2, '0')}</span></li>`).join('')}</ol>
          </div></div>
        </div>
      </div>
    </div>
  </div>
</div>`;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Danantara Indonesia</title>
<meta name="description" content="Danantara Indonesia is the government’s investment arm, optimizing state assets to support economic growth.">
<link rel="icon" href="assets/img/favicon-32x32.png">
<link rel="preload" href="assets/fonts/4f11357dfbf1285b-s.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/b7b48f57943a0d31-s.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/base.css">
<link rel="stylesheet" href="css/home.css">
<link rel="stylesheet" href="css/popup.css">
<link rel="stylesheet" href="css/book.css">
<script>try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('hv2-intro');setTimeout(function(){document.documentElement.classList.remove('hv2-intro')},4000)}}catch(e){}</script>
</head>
<body>
${header}
<main class="home" id="home">
${main}
</main>
${footer}
${popup}
${book}
<script src="js/gsap.min.js"></script>
<script src="js/ScrollTrigger.min.js"></script>
<script src="js/main.js"></script>
</body>
</html>
`;
fs.writeFileSync(path.join(root, 'index.html'), html);
console.log('index.html written', html.length, 'bytes');
