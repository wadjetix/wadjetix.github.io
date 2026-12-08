/* Page renderers. One function per page type; the shell (head/header/footer/scripts) comes from shell.mjs. */
import { TIPS, NEWS } from './data.mjs';
import { infoBlock } from './infographic.mjs';

const arNum = (v) => String(v).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);

const PLATFORMS = [
  ['https://www.youtube.com/@wadjetix', 'يوتيوب'],
  ['https://www.tiktok.com/@wadjetix', 'تيك توك'],
  ['https://www.facebook.com/reel/1055046870952345/', 'فيسبوك'],
  ['https://www.instagram.com/wadjetix.eg/', 'إنستجرام'],
];

export const crumbs = (list) => `<nav class="crumbs" aria-label="مسار التنقل">
      ${list.map((c, i) => i < list.length - 1
        ? `<a href="${c[1]}">${c[0]}</a>
      <svg width="14" height="14" aria-hidden="true" style="stroke:currentColor;fill:none;stroke-width:2"><use href="#i-left"/></svg>`
        : `<span>${c[0]}</span>`).join('\n      ')}
    </nav>`;

export const demo = (d) => `<div class="chat" style="margin-block:var(--sp-6)">
      <div class="hd">
        <span class="av">${d.av}</span>
        <div>
          <b>${d.name} <span class="stamp">${d.stamp}</span></b>
          <small>${d.sub}</small>
        </div>
      </div>
      <div class="msgs">
        ${d.msgs.map((m, i) => `<div class="b${i ? ' two' : ''}">${m}</div>`).join('\n        ')}
      </div>
      <p class="verdict"><svg width="18" height="18" aria-hidden="true" style="stroke:currentColor;fill:none;stroke-width:2"><use href="#i-x"/></svg>${d.verdict}</p>
    </div>`;

export const watch = (heading, sub) => `<div class="watch" style="margin-block:var(--sp-8)">
        <b>${heading}</b>
        <small>${sub}</small>
        <div class="row">
          ${PLATFORMS.map(([u, t]) => `<a href="${u}">${t}</a>`).join('\n          ')}
        </div>
      </div>`;

export function blocks(list) {
  return list.map((b) => {
    if (b.h2) return `<h2 class="h2s">${b.h2}</h2>`;
    if (b.p) return `<p>${b.p}</p>`;
    if (b.facts) return `<div class="facts">
        ${b.facts.map((f, i) => `<div class="fact"><span class="n">${arNum(i + 1)}</span><p>${f}</p></div>`).join('\n        ')}
      </div>`;
    if (b.quote) return `<blockquote class="quote">${b.quote}</blockquote>`;
    if (b.dos) return `<div class="dos">
        ${b.dos.map((d, i) => `<div class="do"><span class="k">${i + 1}</span><div><b>${d[0]}</b><span class="d">${d[1]}</span></div></div>`).join('\n        ')}
      </div>`;
    if (b.caveat) return `<p class="caveat"><b>خد بالك:</b> ${b.caveat}</p>`;
    throw new Error('unknown block ' + JSON.stringify(b).slice(0, 40));
  }).join('\n\n      ');
}

const tipCard = (t) => `      <a class="tip rv" href="${t.slug}">
        <span class="chip">${t.chip}</span>
        <b>${t.full}</b>
        <small>${t.desc || t.chip}</small>
      </a>`;

const newsCard = (n) => `      <a class="tip rv" href="${n.slug}">
        <span class="chip">خبر</span>
        <b>${n.h1}</b>
        <small>${n.date}</small>
      </a>`;

export function relatedTips(slugs) {
  const items = slugs.map((s) => TIPS.find((t) => t.slug === s));
  return `<section class="sec">
  <div class="wrap">
    <div class="sec-h">
      <div>
        <small>نصايح تانية</small>
        <h2>اقرا اللي بعدها</h2>
      </div>
      <a href="tips.html">كل النصائح (15)</a>
    </div>
    <div class="tips">
${items.map(tipCard).join('\n')}
    </div>
  </div>
</section>`;
}

export function relatedNews(slugs) {
  const items = slugs.map((s) => NEWS.find((n) => n.slug === s));
  return `<section class="sec">
  <div class="wrap">
    <div class="sec-h">
      <div>
        <small>أخبار تانية</small>
        <h2>اقرا كمان</h2>
      </div>
      <a href="news.html">كل الأخبار</a>
    </div>
    <div class="tips">
${items.map(newsCard).join('\n')}
    </div>
  </div>
</section>`;
}

export function renderTip(p) {
  return `<article class="art">
  <div class="wrap">
    ${crumbs([['واجيتكس', 'index.html'], ['نصائح الأمان', 'tips.html'], [p.chip]])}

    <h1>${p.h1}</h1>
    <div class="meta">
      <span>${p.chip}</span><span>·</span><span>نصيحة ${arNum(p.n)} من ١٥</span><span>·</span><span>قراية ${p.read}</span>
    </div>

    <p class="lead">${p.lead}</p>

    ${p.demo ? demo(p.demo) : ''}

    <div class="body">
      ${blocks(p.blocks)}

      ${p.watch ? watch(p.watch[0], p.watch[1]) : ''}
    </div>
  </div>
</article>

${relatedTips(p.related)}`;
}

export function renderNews(p) {
  return `<article class="art">
  <div class="wrap">
    ${crumbs([['واجيتكس', 'index.html'], ['الأخبار', 'news.html'], [p.short]])}

    <h1>${p.h1}</h1>
    <div class="meta"><span>خبر</span><span>·</span><span>${p.date}</span></div>

    <p class="lead">${p.lead}</p>

    ${p.ig ? infoBlock(p.ig) : ''}

    ${p.body.length ? `<div class="body">\n      ${p.body.map((t) => `<p>${t}</p>`).join('\n      ')}\n    </div>` : ''}

    <div class="src">
      <span class="k">المصدر الرسمي</span>
      <a href="${p.source.url}" target="_blank" rel="noopener">${p.source.name}</a>
      <span class="k">${p.date}</span>
    </div>

    <div class="row">
      <a class="btn fill" href="check.html">افحص رسالة</a>
      <a class="btn ghost" href="news.html">كل الأخبار</a>
    </div>
  </div>
</article>

${relatedNews(NEWS.filter((n) => n.slug !== p.slug).map((n) => n.slug))}`;
}

export const videoRow = (v) => `      <div class="vrow" data-v="videos/${v.id}.mp4">
        <button class="vplay" type="button" aria-label="شغّل: ${v.title}">
          <picture>
            <source type="image/webp" srcset="assets/media/${v.id}.webp">
            <img class="vt" src="assets/media/${v.id}.jpg" width="160" height="284" loading="lazy" decoding="async" alt="">
          </picture>
          <span class="pg"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z"/></svg></span>
        </button>
        <div><small>${v.label}</small><h3>${v.title}</h3></div>
      </div>`;

export function renderTopic(p) {
  const igs = (p.igs || []).map((n) => infoBlock(n)).join('\n      ');
  const vids = (p.videos || []).map(videoRow).join('\n');
  const ads = (p.ads || []).map((a) => `<figure class="ad">
        <video controls playsinline preload="metadata" src="videos/${a.src}"></video>
        <figcaption>${a.label}</figcaption>
      </figure>`).join('\n      ');
  return `<section class="hero hub">
  <div class="wrap">
    <span class="eyebrow"><img class="em" src="assets/mark.svg" width="40" height="40" alt="">محور ${p.h1}</span>
    <h1>${p.h1}</h1>
    <p class="sub">${p.sub}</p>
  </div>
</section>
${igs ? `<section class="sec">
  <div class="wrap">
    <div class="sec-h">
      <div>
        <small>إنفوجرافيك</small>
        <h2>${p.igHeading || 'تصاميم توعوية في الخصوصية وحماية الأسرة'}</h2>
        ${p.igIntro ? `<p>${p.igIntro}</p>` : ''}
      </div>
    </div>
    <div class="igs">
      ${igs}
    </div>
  </div>
</section>` : ''}
${vids ? `<section class="sec">
  <div class="wrap">
    <div class="sec-h">
      <div>
        <small>مقاطع</small>
        <h2>${p.videoHeading || 'مقاطع'}</h2>
        ${p.videoIntro ? `<p>${p.videoIntro}</p>` : ''}
      </div>
    </div>
    <div class="vrows">
${vids}
    </div>
  </div>
</section>` : ''}
${ads ? `<section class="sec">
  <div class="wrap">
    <div class="sec-h">
      <div>
        <small>نماذج</small>
        <h2>${p.adsHeading}</h2>
        <p>${p.adsIntro || ''}</p>
      </div>
    </div>
    <div class="ads">
      ${ads}
    </div>
  </div>
</section>` : ''}
<section class="sec cta">
  <div class="wrap">
    <h2>الحساب اللي بيتحصن النهاردة<br>مش بيتسرق بكرة.</h2>
    <p>افحص رسالة، أو ابدأ بخطوات تحصين حساباتك.</p>
    <div class="row" style="justify-content:center">
      <a class="btn fill" href="check.html">افحص رسالة</a>
      <a class="btn ghost" href="checklist/">تحصين الحسابات</a>
    </div>
  </div>
</section>`;
}


export function renderTipsList() {
  return `<section class="hero hub">
  <div class="wrap">
    <span class="eyebrow"><img class="em" src="assets/mark.svg" width="40" height="40" alt="">توعية رقمية</span>
    <h1>نصائح الأمان</h1>
    <p class="sub">خمسة عشر نصيحة قصيرة، كل واحدة واقعة حقيقية وإجراء واضح تعمله النهاردة.</p>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="rows">
${TIPS.map((t) => `      <a class="lrow" href="${t.slug}">
        <span class="ln">${arNum(t.n)}</span>
        <span class="lt"><small>${t.chip}</small><b>${t.full}</b><span>${t.desc}</span></span>
        <span class="la" aria-hidden="true">←</span>
      </a>`).join('\n')}
    </div>
  </div>
</section>

<section class="sec cta">
  <div class="wrap">
    <h2>الحساب اللي بيتحصن النهاردة<br>مش بيتسرق بكرة.</h2>
    <p>افحص رسالة، أو ابدأ بخطوات تحصين حساباتك.</p>
    <div class="row" style="justify-content:center">
      <a class="btn fill" href="check.html">افحص رسالة</a>
      <a class="btn ghost" href="checklist/">تحصين الحسابات</a>
    </div>
  </div>
</section>`;
}

export function renderNewsList() {
  return `<section class="hero hub">
  <div class="wrap">
    <span class="eyebrow"><img class="em" src="assets/mark.svg" width="40" height="40" alt="">الأخبار</span>
    <h1>الأخبار</h1>
    <p class="sub">وقائع مسجّلة بمصادرها، من غير تهويل ومن غير أرقام من غير مصدر.</p>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="rows">
${NEWS.map((n) => `      <a class="lrow" href="${n.slug}">
        <span class="lt"><small>${n.date}</small><b>${n.h1}</b><span>${n.lead}</span></span>
        <span class="la" aria-hidden="true">←</span>
      </a>`).join('\n')}
    </div>
  </div>
</section>

<section class="sec cta">
  <div class="wrap">
    <h2>الحساب اللي بيتحصن النهاردة<br>مش بيتسرق بكرة.</h2>
    <p>افحص رسالة، أو ابدأ بخطوات تحصين حساباتك.</p>
    <div class="row" style="justify-content:center">
      <a class="btn fill" href="check.html">افحص رسالة</a>
      <a class="btn ghost" href="checklist/">تحصين الحسابات</a>
    </div>
  </div>
</section>`;
}

export const PLAYER_JS = `
<script>
(function(){
  document.querySelectorAll('.vrow').forEach(function(r){
    r.addEventListener('click',function(e){ if(e.target.closest('video')) return; var b=r.querySelector('.vplay'); if(b) b.click(); });
  });
  document.querySelectorAll('.vplay').forEach(function(b){
    b.addEventListener('click',function(e){
      e.stopPropagation();
      var row=b.closest('.vrow'); if(!row||row.querySelector('video')) return;
      var v=document.createElement('video');
      v.src=row.getAttribute('data-v'); v.controls=true; v.autoplay=true; v.playsInline=true;
      v.setAttribute('preload','metadata');
      var box=document.createElement('div'); box.className='vplayer'; box.appendChild(v);
      row.appendChild(box); b.remove();
      var pr=v.play(); if(pr&&pr.catch) pr.catch(function(){});
    });
  });
})();
</script>`;
