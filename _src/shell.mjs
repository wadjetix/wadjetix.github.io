/* The shell is extracted from index.html so the home page stays the single source of truth.
   If a marker disappears the build fails loudly instead of shipping a broken page. */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(new URL('.', import.meta.url).pathname, '..');
const home = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

function cut(startMark, endMark) {
  const i = home.indexOf(startMark);
  if (i < 0) throw new Error('shell marker missing (start): ' + startMark.slice(0, 60));
  const j = home.indexOf(endMark, i);
  if (j < 0) throw new Error('shell marker missing (end): ' + endMark.slice(0, 60));
  return home.slice(i, j + endMark.length);
}

export const SPRITE = cut('<svg width="0" height="0"', '</defs></svg>');
export const HEADER = cut('<header class="top">', '</header>');
export const FOOTER = cut('<footer class="foot">', '</footer>');
export const TAIL = cut('<audio id="amb"', '</body>').replace('</body>', '');

export function navWith(current) {
  return HEADER.replace(/<a href="([^"]+)"([^>]*)>/g,
    (m, href, rest) => (href === current && !/aria-current/.test(rest))
      ? `<a href="${href}"${rest} aria-current="page">`
      : m);
}

export function page(o) {
  const { title, desc, canon, ogType = 'website', body, current = '', extraScript = '' } = o;
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#0A0A0C">
<link rel="icon" href="assets/logo.opt.svg" type="image/svg+xml">
<link rel="canonical" href="https://wadjetix.cc.cd/${canon}">
<meta property="og:type" content="${ogType}">
<meta property="og:locale" content="ar_AR">
<meta property="og:site_name" content="WADJETIX">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="https://wadjetix.cc.cd/banner.jpg">
<meta property="og:url" content="https://wadjetix.cc.cd/${canon}">
<link rel="preload" href="assets/fonts/Cairo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/style.css">
</head>
<body>
<a class="skip" href="#main">تخطَّ إلى المحتوى</a>

${SPRITE}

${navWith(current)}

<main id="main">
${body}
</main>

${FOOTER}

${TAIL}${extraScript}
</body>
</html>
`;
}
