/* Builds the 15 tip pages from the text extracted out of the live site.
   The wording is untouched: paragraphs are only regrouped for typography. */
import fs from 'node:fs';
import path from 'node:path';
import { TIPS } from './data.mjs';

const RAW = JSON.parse(
  fs.readFileSync(path.resolve(new URL('.', import.meta.url).pathname, 'tips.json'), 'utf8')
);

const STEP = /^(الخطوة\s|الأولى:|التانية:|التالتة:|الرابعة:|الخامسة:)/;
const CLOSER = /^تابع واجيتكس/;

function group(paras) {
  const lead = paras[0] || '';
  const rest = paras.slice(1);
  const blocks = [];
  let buf = [];
  let run = [];

  const flushP = () => {
    if (buf.length) {
      blocks.push({ p: buf.join(' ') });
      buf = [];
    }
  };
  const flushRun = () => {
    if (run.length >= 3) blocks.push({ facts: run.slice() });
    else buf.push(...run);
    run = [];
  };

  for (const raw of rest) {
    const t = raw.trim();
    if (!t) continue;
    if (STEP.test(t)) {
      flushP();
      run.push(t);
      continue;
    }
    if (run.length) flushRun();
    if (t.length < 45) {
      run.push(t);
      continue;
    }
    buf.push(t);
    if (buf.join(' ').length > 170) flushP();
  }
  if (run.length) flushRun();
  flushP();
  return { lead, blocks };
}

const readTime = (chars) => (chars < 700 ? 'دقيقة' : chars < 1300 ? 'دقيقتين' : '3 دقايق');

const relatedFor = (n) => {
  const nums = [1, 2, 3].map((k) => ((Number(n) - 1 + k * 3) % 15) + 1);
  return [...new Set(nums)].filter((x) => x !== Number(n)).slice(0, 3)
    .map((x) => `tip-${String(x).padStart(2, '0')}.html`);
};

export const TIP_PAGES = RAW.map((t) => {
  const meta = TIPS.find((x) => x.n === t.n) || {};
  const { lead, blocks } = group(t.paras);
  const chars = t.paras.join(' ').length;
  return {
    file: t.slug,
    type: 'tip',
    current: 'tips.html',
    title: (meta.full || t.h1) + ' | WADJETIX واجيتكس',
    desc: t.desc || meta.desc || lead,
    canon: t.slug.replace('.html', ''),
    chip: meta.chip || 'نصيحة',
    n: String(Number(t.n)),
    read: readTime(chars),
    h1: meta.full || t.h1,
    lead,
    blocks,
    watch: ['شوف الفيديو على المنصة اللي بتتابعنا عليها', 'نفس النصيحة في 30 ثانية، تقدر تبعتها لحد محتاجها.'],
    related: relatedFor(t.n),
    paras: t.paras,
  };
});

export const TIPS_TEXT = RAW;
