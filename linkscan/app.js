'use strict';
const $ = id => document.getElementById(id);
const BRANDS = ['google','facebook','instagram','whatsapp','paypal','amazon','apple','microsoft','netflix','youtube','tiktok','twitter','linkedin','github','dropbox','telegram','binance','fawry','vodafone','etisalat','banquemisr','cibeg','nbe','aramex','dhl','fedex','ebay','outlook','icloud'];
const SHORTENERS = ['bit.ly','tinyurl.com','t.co','goo.gl','is.gd','ow.ly','buff.ly','cutt.ly','rebrand.ly','shorturl.at','tiny.cc','rb.gy'];
const BAD_TLD = ['zip','mov','xyz','top','click','link','work','gq','tk','ml','cf','ga','icu','rest','support','cam','country','kim','loan','men','date','download','review','stream'];
const LURE = ['login','signin','verify','secure','account','update','confirm','password','wallet','bonus','gift','prize','free','suspend','locked','billing','invoice','recover','unlock','support','otp','security'];
function lev(a, b){
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({length: n + 1}, (_, i) => i);
  for (let i = 1; i <= m; i++){
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j-1] + 1, prev[j-1] + (a[i-1] === b[j-1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
function regDomain(host){
  const p = host.split('.');
  if (p.length <= 2) return host;
  const two = ['co.uk','com.eg','org.eg','gov.eg','edu.eg','com.au','co.in','com.sa','co.il'];
  const last2 = p.slice(-2).join('.');
  return two.includes(last2) ? p.slice(-3).join('.') : last2;
}
function analyze(raw){
  const flags = []; let score = 0;
  const add = (lvl, pts, t) => { flags.push({lvl, t}); score += pts; };
  let s = raw.trim();
  if (!s) return null;
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(s)) s = 'http://' + s;
  let u;
  try { u = new URL(s); } catch (e) { return {error: 'تعذّر فهم الرابط. تأكد من كتابته كاملًا.'}; }
  const host = u.hostname.toLowerCase();
  if (u.protocol !== 'https:') add('warn', 12, 'الرابط لا يستخدم HTTPS، فلا حماية للاتصال');
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host) || /^\[/.test(host)) add('bad', 40, 'يستخدم عنوان IP بدل اسم نطاق، وهذا نادر في المواقع الشرعية');
  if (u.username || u.password || /@/.test(s.split('?')[0].replace(/^[a-z]+:\/\//i, '').split('/')[0])) add('bad', 40, 'يحتوي على علامة @ لإخفاء الوجهة الحقيقية');
  if (host.split('.').some(l => l.startsWith('xn--'))) add('bad', 35, 'نطاق مشفّر (Punycode) قد يحمل حروفًا مموّهة تشبه اللاتينية');
  if (/[^\u0000-\u007f]/.test(decodeURIComponent(u.hostname))) add('bad', 30, 'اسم النطاق يحتوي على حروف غير لاتينية');
  const labels = host.split('.');
  if (labels.length > 4) add('warn', 15, `عدد كبير من النطاقات الفرعية (${labels.length - 2})`);
  const tld = labels[labels.length - 1];
  if (BAD_TLD.includes(tld)) add('warn', 15, `امتداد النطاق .${tld} كثير الاستخدام في الاحتيال`);
  if (SHORTENERS.includes(regDomain(host))) add('warn', 25, 'رابط مختصر يخفي الوجهة الحقيقية');
  const reg = regDomain(host); const core = reg.split('.')[0];
  const coreN = core.replace(/0/g,'o').replace(/1/g,'l').replace(/3/g,'e').replace(/5/g,'s').replace(/4/g,'a').replace(/-/g,'');
  for (const b of BRANDS){
    if (core === b) continue;
    if (coreN === b || (b.length >= 5 && lev(coreN, b) <= 1)){ add('bad', 55, `اسم النطاق يقلّد «${b}» بتبديل حروف (${core})`); break; }
    if (b.length >= 5 && lev(coreN, b) === 2){ add('bad', 35, `اسم النطاق يشبه «${b}» مع تغيير بسيط (${core})`); break; }
    if (coreN.includes(b)){ add('bad', 40, `يحتوي اسم النطاق على «${b}» لكنه ليس نطاقها الرسمي`); break; }
    if (labels.slice(0, -2).some(l => l === b)){ add('bad', 40, `«${b}» تظهر كنطاق فرعي فقط، والنطاق الحقيقي هو ${reg}`); break; }
  }
  if ((core.match(/-/g) || []).length >= 2) add('warn', 12, 'شرطات كثيرة في اسم النطاق');
  const full = (u.pathname + u.search).toLowerCase();
  const hit = LURE.filter(w => full.includes(w) || labels.slice(0, -2).join('.').includes(w) || core.includes(w));
  if (hit.length) add('warn', Math.min(25, 8 * hit.length), `كلمات استدراج شائعة: ${hit.slice(0, 4).join('، ')}`);
  if (/%[0-9a-f]{2}/i.test(u.pathname) && (u.pathname.match(/%[0-9a-f]{2}/gi) || []).length > 4) add('warn', 10, 'ترميز مفرط في المسار لإخفاء المحتوى');
  if (/[?&](url|redirect|next|return|goto|continue)=https?/i.test(u.search)) add('warn', 20, 'يمرّر رابطًا آخر كمعامل: قد يكون إعادة توجيه خبيثة');
  if (u.port && !['80','443'].includes(u.port)) add('warn', 12, `منفذ غير معتاد: ${u.port}`);
  if (s.length > 120) add('warn', 8, 'رابط طويل بشكل غير معتاد');
  if (!flags.length) flags.push({lvl:'ok', t:'لم تظهر علامات مشبوهة في شكل الرابط'});
  return {host, reg, flags, score: Math.min(100, score)};
}
function render(r){
  const box = $('res'); box.hidden = false;
  const ul = $('flags'); ul.textContent = '';
  if (r.error){ $('verdict').textContent = r.error; $('verdict').style.color = '#ef8a5b'; $('bar').style.width = '0'; $('host').textContent = '-'; $('score').textContent = '-'; return; }
  let name, color;
  if (r.score >= 60){ name = 'خطر مرتفع: لا تفتح الرابط'; color = '#ef5b5b'; }
  else if (r.score >= 30){ name = 'مشبوه: تحقق قبل المتابعة'; color = '#f0b429'; }
  else if (r.score >= 12){ name = 'تنبيهات بسيطة'; color = '#9bd35a'; }
  else { name = 'يبدو سليمًا من حيث الشكل'; color = '#4cc38a'; }
  $('verdict').textContent = name; $('verdict').style.color = color;
  $('bar').style.width = Math.max(6, r.score) + '%'; $('bar').style.background = color;
  $('host').textContent = r.host; $('score').textContent = r.score + ' / 100';
  for (const f of r.flags){
    const li = document.createElement('li'); li.className = f.lvl;
    const tag = document.createElement('span'); tag.className = 'tag ' + f.lvl;
    tag.textContent = f.lvl === 'bad' ? 'خطر' : f.lvl === 'warn' ? 'تنبيه' : 'جيد';
    li.append(tag, document.createTextNode(f.t)); ul.append(li);
  }
}
$('go').addEventListener('click', () => { const r = analyze($('u').value); if (r) render(r); });
$('u').addEventListener('keydown', e => { if (e.key === 'Enter') $('go').click(); });
$('demo').addEventListener('click', () => { $('u').value = 'http://secure-paypa1.account-verify.login.example.xyz/update?next=https://evil.test'; $('go').click(); });
