'use strict';
const $ = id => document.getElementById(id);
const DATA = [
 ['كلمات المرور', [
  ['كل حساب له كلمة مرور مختلفة', 'إعادة استخدام كلمة واحدة تفتح كل حساباتك إذا تسرّبت مرة واحدة.'],
  ['كلمات المرور 14 حرفًا أو أكثر', 'العبارات الطويلة أقوى وأسهل حفظًا من الرموز المعقدة القصيرة.'],
  ['أستخدم مدير كلمات مرور موثوقًا', 'يولّد كلمات مرور فريدة ويملؤها لك ويكشف المواقع المزيفة.'],
  ['فحصت بريدي في خدمات كشف التسريبات', 'ابحث عن بريدك في haveibeenpwned.com وغيّر ما ظهر فيه.']]],
 ['التحقق بخطوتين (2FA)', [
  ['فعّلت التحقق بخطوتين على البريد الإلكتروني', 'البريد مفتاح استعادة كل الحسابات، فابدأ به.'],
  ['فعّلت التحقق بخطوتين على البنوك والمحافظ', 'اختر تطبيق المصادقة أو مفتاح الأمان بدل الرسائل النصية.'],
  ['أستخدم تطبيق مصادقة أو مفتاح أمان', 'رسائل SMS قابلة للاعتراض عبر نسخ الشريحة.'],
  ['حفظت رموز الاسترداد في مكان آمن', 'اطبعها أو احفظها دون اتصال. لا تتركها في صور الشاشة.']]],
 ['الأجهزة والتحديثات', [
  ['أحدّث النظام والتطبيقات تلقائيًا', 'أغلب الاختراقات تستغل ثغرات سبق إصلاحها.'],
  ['قفل الشاشة مفعّل برمز قوي', 'ستة أرقام عشوائية على الأقل أو بصمة مع رمز احتياطي.'],
  ['تشفير القرص مفعّل في الهاتف والحاسوب', 'يحميك إذا ضاع الجهاز أو سُرق.'],
  ['أحذف التطبيقات التي لا أستخدمها', 'كل تطبيق إضافي مساحة هجوم وصلاحيات مفتوحة.']]],
 ['التصيّد والروابط', [
  ['لا أضغط روابط الرسائل المفاجئة', 'افتح الموقع بنفسك من المتصفح بدل الضغط على الرابط.'],
  ['لا أشارك رموز التحقق مع أي أحد', 'لا يطلبها موظف حقيقي، لا بنك ولا شركة اتصالات.'],
  ['أتحقق من اسم النطاق قبل إدخال بياناتي', 'انتبه للحروف المبدّلة مثل paypa1 وللنطاقات الفرعية المضللة.'],
  ['أراجع صلاحيات التطبيقات المتصلة بحساباتي', 'اسحب الوصول من أي تطبيق لا تعرفه.']]],
 ['الخصوصية والنسخ الاحتياطي', [
  ['أراجع إعدادات الخصوصية في مواقع التواصل', 'قلّل ما يظهر للعامة من بيانات وصور ومواقع.'],
  ['نسخة احتياطية منتظمة لملفاتي المهمة', 'قاعدة 3-2-1: ثلاث نسخ، على وسيطين، واحدة خارج المكان.'],
  ['أستخدم شبكة موثوقة وأتجنب الواي فاي العام للأمور الحساسة', 'استخدم بيانات الهاتف أو VPN موثوقًا عند الضرورة.'],
  ['أعرف خطواتي إذا اخترق حسابي', 'غيّر كلمة المرور، اسحب الجلسات، وأبلغ الخدمة، وأخبر جهات الاتصال.']]]
];
const KEY = 'wadjetix-checklist-v1';
let state = {};
try { state = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { state = {}; }
const list = $('list');
let total = 0;
DATA.forEach((cat, ci) => {
  const sec = document.createElement('section'); sec.className = 'cat';
  const h = document.createElement('h2'); h.textContent = cat[0]; sec.append(h);
  cat[1].forEach((it, ii) => {
    total++;
    const id = ci + '-' + ii;
    const lab = document.createElement('label'); lab.className = 'item';
    const cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = !!state[id];
    cb.addEventListener('change', () => { state[id] = cb.checked; save(); update(); });
    const d = document.createElement('div');
    const t = document.createElement('b'); t.textContent = it[0];
    const s = document.createElement('small'); s.textContent = it[1];
    d.append(t, s); lab.append(cb, d); sec.append(lab);
  });
  list.append(sec);
});
function save(){ try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
function update(){
  const done = Object.values(state).filter(Boolean).length;
  const p = Math.round(done / total * 100);
  $('ring').style.setProperty('--p', p); $('pct').textContent = p + '%';
  let v, s;
  if (p === 100){ v = 'حساباتك محصّنة'; s = 'أكملت كل الخطوات. راجعها كل ستة أشهر.'; }
  else if (p >= 70){ v = 'مستوى أمان جيد'; s = 'تبقّت خطوات قليلة. ابدأ بما يخص البريد والبنوك.'; }
  else if (p >= 35){ v = 'مستوى متوسط'; s = 'أمامك ثغرات مهمة. فعّل التحقق بخطوتين أولًا.'; }
  else if (p > 0){ v = 'بداية جيدة'; s = 'كل خطوة تقلّل الخطر. اتبع الترتيب من الأعلى.'; }
  else { v = 'ابدأ بتأمين حساباتك'; s = 'علّم كل خطوة نفّذتها. يُحفظ تقدمك على جهازك فقط.'; }
  $('verdict').textContent = v; $('sub').textContent = s;
}
$('reset').addEventListener('click', () => { state = {}; save(); document.querySelectorAll('.item input').forEach(c => c.checked = false); update(); });
$('print').addEventListener('click', () => window.print());
update();
