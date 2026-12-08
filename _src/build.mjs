/* Build the template pages from data. Shell comes from index.html, content from data.mjs.
   Run: node _src/build.mjs */
import fs from 'node:fs';
import path from 'node:path';
import { page, HEADER } from './shell.mjs';
import { renderTip, renderNews, renderTopic, renderTipsList, renderNewsList, PLAYER_JS } from './render.mjs';
import { TIP_PAGES } from './tipsgen.mjs';
import { renderServices, renderWeb, renderVideo, renderIdentity, renderDemo, renderContact, renderPrivacy } from './pages2.mjs';
import { NEWS, VIDEOS, vid } from './data.mjs';

const ROOT = path.resolve(new URL('.', import.meta.url).pathname, '..');

const tip01 = {
  file: 'tip-01.html',
  type: 'tip',
  current: 'tips.html',
  title: 'صاحبك بيطلب منك كود التفعيل؟ الحساب مش حسابه. | WADJETIX',
  desc: 'رسالة «الكود وصلك بالغلط، ابعتهولي بسرعة» جاية من حساب صاحبك، بس الحساب مسروق. إيه اللي بيحصل بالظبط، وإيه اللي تعمله في 3 خطوات.',
  canon: 'tip-01',
  chip: 'قصة نصب',
  n: '1',
  read: '3 دقايق',
  h1: 'صاحبك بيطلب منك كود التفعيل؟ الحساب مش حسابه.',
  lead: 'صاحبك بعتلك رسالة: «الكود وصلك بالغلط، ابعتهولي بسرعة». استنى. ده مش صاحبك.',
  demo: {
    av: 'ص', name: 'صاحبك', stamp: 'حساب مسروق', sub: 'رسالة على واتساب · 2:14 ص',
    msgs: ['الكود وصلك بالغلط، ابعتهولي بسرعة', 'محتاجه دلوقتي، أنا ورا الباب'],
    verdict: 'ده مش صاحبك — الحساب متسرب والنصاب شغّال منه',
  },
  blocks: [
    { p: 'بيبان كده إنه صاحبك، وده بالظبط اللي عايزك تصدقه. الرسالة جاية من حسابه فعلًا، بس اللي بيكتب مش هو.' },
    { h2: 'إيه اللي بيحصل بالظبط' },
    { facts: [
      'الرسالة فعلًا جاية من <b>حساب صاحبك</b>، بس النصاب سرق الحساب، وبيبعت نفس الرسالة لكل جهات الاتصال.',
      'الكود اللي وصلك <b>مش بتاع صاحبك</b>. ده كود تفعيل واتساب على <b>رقمك أنت</b>.',
      'النصاب بيحاول يفعّل حسابك على موبايله. أول ما تبعتله الكود، حسابك بيتفتح عنده، وبيخرجك أنت، وبعدها يبعت نفس الرسالة لأصحابك.',
    ] },
    { quote: 'أي كود بيوصلك هو مفتاح بيتك الرقمي. مفيش حد يستاهل تديله المفتاح.' },
    { h2: 'اعمل إيه' },
    { dos: [
      ['متبعتش أي كود لأي حد', 'حتى لو صاحبك، وحتى لو الرسالة فيها اسمه وصورته.'],
      ['كلّمه في تليفون وتأكد', 'مش رسالة ومش فويس نوت. مكالمة حقيقية بصوته.'],
      ['فعّل التحقق بخطوتين', 'حتى لو الكود وصل لحد، من غير الرقم التاني مش هيقدر يدخل.'],
    ] },
  ],
  watch: ['شوف الفيديو على المنصة اللي بتتابعنا عليها', 'نفس النصيحة في 30 ثانية، تقدر تبعتها لحد محتاجها.'],
  related: ['tip-02.html', 'tip-03.html', 'tip-04.html'],
};

const cyber = {
  file: 'cyber.html',
  type: 'topic',
  current: 'cyber.html',
  title: 'الأمن الرقمي | WADJETIX واجيتكس',
  desc: 'وقائع احتيال وإرشادات تطبيقية لحماية الحسابات والأموال والخصوصية.',
  canon: 'cyber',
  h1: 'الأمن الرقمي',
  sub: 'وقائع احتيال وإرشادات تطبيقية لحماية الحسابات والأموال والخصوصية.',
  igs: [3, 5],
  igHeading: 'تصاميم توعوية في الخصوصية وحماية الأسرة',
  igIntro: 'خصوصية واتساب وإعدادات موبايل الأطفال، بنفس هوية الموقع.',
  videoHeading: 'مقاطع الأمن الرقمي',
  videoIntro: 'مقاطع قصيرة تعرض الواقعة ثم الإجراء الصحيح.',
  videos: VIDEOS,
  extraScript: PLAYER_JS,
};


const hubs = [
  {
    file: 'ai.html', type: 'topic', current: '', canon: 'ai',
    title: 'الذكاء الاصطناعي | WADJETIX واجيتكس',
    desc: 'استخدام الأدوات بكفاءة، وفهم مخاطرها على الخصوصية.',
    h1: 'الذكاء الاصطناعي',
    sub: 'استخدام الأدوات بكفاءة، وفهم مخاطرها على الخصوصية.',
    igs: [1, 2],
    igHeading: 'إنفوجرافيك',
    igIntro: 'تصميمان عن كتابة الأوامر الجيدة وحماية بياناتك عند الاستخدام.',
    videoHeading: 'مقاطع عن الذكاء الاصطناعي',
    videoIntro: 'مقطعان عن أساليب الاحتيال التي تستخدم الذكاء الاصطناعي.',
    videos: ['v11', 'v20'].map(vid),
    extraScript: PLAYER_JS,
  },
  {
    file: 'tech.html', type: 'topic', current: '', canon: 'tech',
    title: 'أفكار تقنية | WADJETIX واجيتكس',
    desc: 'إعدادات واختصارات عملية في الهاتف والحاسوب.',
    h1: 'أفكار تقنية',
    sub: 'إعدادات واختصارات عملية في الهاتف والحاسوب.',
    igs: [4],
    igHeading: 'إنفوجرافيك',
    igIntro: 'تصميم عملي في عمر البطارية.',
    videoHeading: 'مقاطع نصائح',
    videoIntro: 'مقاطع قصيرة بإعدادات عملية تقدّر تجربها في دقيقة.',
    videos: ['v06', 'v14', 'v15', 'v23', 'v26'].map(vid),
    extraScript: PLAYER_JS,
  },
  {
    file: 'content.html', type: 'topic', current: 'content.html', canon: 'content',
    title: 'المحتوى والتوعية الرقمية | WADJETIX واجيتكس',
    desc: 'إنفوجرافيك ومقاطع توعوية بلغة واضحة.',
    h1: 'المحتوى والتوعية الرقمية',
    sub: 'إنفوجرافيك ومقاطع توعوية بلغة واضحة. جميع النماذج المعروضة تجريبية ومن إنتاجنا، ولا تمثّل أعمالًا لعملاء فعليين.',
    igs: [1, 2, 3, 4, 5],
    igHeading: 'الإنفوجرافيك',
    igIntro: 'خمسة تصاميم بنفس الهوية، كل واحد فكرة واحدة وإجراء واضح.',
    videoHeading: 'مقاطع التوعية',
    videoIntro: 'مقاطع قصيرة تعرض الواقعة ثم الإجراء الصحيح.',
    videos: ['v02', 'v03', 'v04', 'v05', 'v07', 'v08', 'v09', 'v12', 'v13', 'v16', 'v17', 'v21', 'v26', 'v27', 'v28'].map(vid),
    extraScript: PLAYER_JS,
  },
  {
    file: 'creative.html', type: 'topic', current: '', canon: 'creative',
    title: 'الإبداع والتصميم | WADJETIX واجيتكس',
    desc: 'هوية بصرية وإنتاج مرئي بمعايير احترافية.',
    h1: 'الإبداع والتصميم',
    sub: 'هوية بصرية وإنتاج مرئي بمعايير احترافية.',
    adsHeading: 'نماذج إعلانات القطاعات',
    adsIntro: 'أربعة إعلانات تجريبية بالهوية البصرية نفسها.',
    ads: [
      { src: 'ad6_clinic.mp4', label: 'نموذج إعلان: عيادة' },
      { src: 'ad6_rest.mp4', label: 'نموذج إعلان: مطعم' },
      { src: 'ad6_company.mp4', label: 'نموذج إعلان: شركة' },
      { src: 'ad6_factory.mp4', label: 'نموذج إعلان: مصنع' },
    ],
    igs: [1, 2, 3, 4, 5],
    igHeading: 'تصميم المعلومات',
    igIntro: 'تصاميم إنفوجرافيك بالهوية نفسها.',
  },
];

const tipPages = TIP_PAGES.filter((p) => p.file !== 'tip-01.html');

const listPages = [
  { file: 'tips.html', type: 'tipslist', current: 'tips.html', canon: 'tips',
    title: 'نصائح الأمان | WADJETIX واجيتكس',
    desc: 'خمسة عشر نصيحة قصيرة في أمان الحسابات والنصب الرقمي، بلغة واضحة.' },
  { file: 'news.html', type: 'newslist', current: 'news.html', canon: 'news',
    title: 'الأخبار | WADJETIX واجيتكس',
    desc: 'وقائع مسجّلة بمصادرها في الخصوصية والأمن الرقمي.' },
];


const contentPages = [
  { file: 'services.html', type: 'services', current: 'services.html', canon: 'services',
    title: 'الخدمات | WADJETIX واجيتكس', desc: 'أربع خدمات رقمية بالعربية: مواقع، فيديو، محتوى وتوعية، وهوية بصرية.' },
  { file: 'web.html', type: 'web', current: 'web.html', canon: 'web',
    title: 'تصميم وتطوير المواقع | WADJETIX واجيتكس', desc: 'نماذج حيّة تعمل مباشرة في المتصفح.' },
  { file: 'video.html', type: 'video', current: 'video.html', canon: 'video',
    title: 'إنتاج الفيديو | WADJETIX واجيتكس', desc: 'إعلانات تجريبية لقطاعات مختلفة، ومقاطع توعوية منشورة على قنواتنا.' },
  { file: 'identity.html', type: 'identity', current: 'identity.html', canon: 'identity',
    title: 'الهوية البصرية | WADJETIX واجيتكس', desc: 'شعار WADJETIX وعناصر هويته على المنصات.' },
  { file: 'demo.html', type: 'demo', current: '', canon: 'demo',
    title: 'نموذج تجريبي: صفحة هبوط عامة | WADJETIX', desc: 'نموذج تجريبي لأغراض العرض فقط: المحتوى افتراضي ولا يمثّل جهة فعلية.' },
  { file: 'contact.html', type: 'contact', current: 'contact.html', canon: 'contact',
    title: 'تواصل معنا | WADJETIX واجيتكس', desc: 'اترك اسمك وبريدك ورسالتك وسنرد عليك.' },
  { file: 'privacy.html', type: 'privacy', current: '', canon: 'privacy',
    title: 'سياسة الخصوصية | WADJETIX واجيتكس', desc: 'ما نجمعه من بيانات وما لا نجمعه.' },
];

const newsPages = NEWS.map((n) => ({
  file: n.slug,
  type: 'news',
  current: 'news.html',
  title: `${n.h1} | WADJETIX واجيتكس`,
  desc: n.lead.slice(0, 155),
  canon: n.canon,
  news: n,
}));

const all = [tip01, ...tipPages, ...listPages, ...contentPages, ...newsPages, cyber, ...hubs];

console.log('nav in shell:', [...HEADER.matchAll(/<a href="([^"]+)"/g)].map((m) => m[1]).join(' '));

let total = 0;
for (const p of all) {
  let body;
  if (p.type === 'tip') body = renderTip(p);
  else if (p.type === 'news') body = renderNews(p.news);
  else if (p.type === 'tipslist') body = renderTipsList();
  else if (p.type === 'newslist') body = renderNewsList();
  else if (p.type === 'services') body = renderServices();
  else if (p.type === 'web') body = renderWeb();
  else if (p.type === 'video') body = renderVideo();
  else if (p.type === 'identity') body = renderIdentity();
  else if (p.type === 'demo') body = renderDemo();
  else if (p.type === 'contact') body = renderContact();
  else if (p.type === 'privacy') body = renderPrivacy();
  else body = renderTopic(p);
  const html = page({
    title: p.title, desc: p.desc, canon: p.canon,
    ogType: p.type === 'topic' ? 'website' : 'article',
    body, current: p.current, extraScript: p.extraScript || '',
  });
  fs.writeFileSync(path.join(ROOT, p.file), html, 'utf8');
  const js = (html.match(/<script>[\s\S]*?<\/script>/g) || []).join('').length;
  console.log(`${p.file.padEnd(42)} ${String(Buffer.byteLength(html)).padStart(7)} B   inline js ${js} B`);
  total += Buffer.byteLength(html);
}
console.log('total html', total, 'B');
