/* Infographics as live HTML instead of burned-in images.
   Same look and colours as the original artwork; text stays editable and auditable. */

const AR = (s) => String(s).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

export const INFO = {
  1: {
    kind: 'steps',
    title: ['عايز رد أدق من الذكاء الاصطناعي؟'],
    gold: 0,
    sub: 'اكتب الأمر صح بـ ٤ خطوات',
    items: [
      ['حدد الدور', 'قوله يتصرف كأنه مدرس أو محاسب أو مصمم'],
      ['اشرح المطلوب بالتفصيل', 'قول الهدف والجمهور والطول اللي عايزه'],
      ['اديله مثال', 'وريه شكل الرد اللي عايزه عشان يقلده'],
      ['حدد الشكل', 'نقاط أو جدول أو فقرة قصيرة'],
    ],
    ask: 'بتستخدم أنهي أداة ذكاء اصطناعي؟',
  },
  2: {
    kind: 'steps',
    title: ['متقولش للذكاء الاصطناعي', 'كل أسرارك'],
    gold: 0,
    sub: 'اللي بتكتبه في الشات ممكن يتخزن',
    items: [
      ['الباسوردات وأكواد التحقق', 'عمرك ما تكتبها في أي شات'],
      ['الرقم القومي وصور البطاقة', 'بيانات هويتك تفضل عندك بس'],
      ['العقود والأوراق السرية', 'شيل الأسماء والأرقام قبل ما تلصقها'],
      ['حالتك الصحية بالتفصيل', 'اسأل بشكل عام ومتكتبش اسمك وبياناتك'],
    ],
    ask: 'كتبت حاجة شخصية لشات ذكاء اصطناعي قبل كده؟',
  },
  3: {
    kind: 'steps',
    title: ['خصوصية واتساب', 'في دقيقة واحدة'],
    gold: 1,
    sub: '٤ إعدادات تقفل بيها الباب',
    items: [
      ['آخر ظهور وصورتك', 'خليها لجهات اتصالك بس'],
      ['مين يضيفك في الجروبات', 'اختار جهات اتصالي بدل الكل'],
      ['الرسائل المؤقتة', 'فعّلها للمحادثات الحساسة'],
      ['قفل التطبيق', 'فعّل قفل واتساب بالبصمة من إعدادات الخصوصية'],
    ],
    ask: 'راجعت إعدادات خصوصيتك قبل كده؟',
  },
  4: {
    kind: 'steps',
    title: ['بطاريتك بتخلص بسرعة؟', 'جرب الحيل دي'],
    gold: 1,
    sub: 'إعدادات بسيطة بتفرق',
    items: [
      ['خفض السطوع', 'استخدم السطوع التلقائي أو قلله شوية'],
      ['وضع توفير الطاقة', 'شغله لما البطارية تنزل'],
      ['قفل تطبيقات الخلفية', 'اقفل تحديث الخلفية للتطبيقات اللي مش بتستخدمها'],
      ['اقفل اللوكيشن والبلوتوث', 'شغلهم بس وقت ما تحتاجهم'],
    ],
    ask: 'شحنت موبايلك كام مرة النهارده؟',
  },
  5: {
    kind: 'steps',
    title: ['احمي ولادك', 'على النت'],
    gold: 1,
    sub: '٤ إعدادات محكمة في موبايلهم',
    items: [
      ['حساب خاص بالطفل', 'فعّل الرقابة الأبوية من إعدادات الموبايل'],
      ['حدد وقت الشاشة', 'ساعات محددة للاستخدام وللنوم'],
      ['قيّد المحتوى على يوتيوب', 'فعّل الوضع المقيّد أو استخدم تطبيق الأطفال'],
      ['اقفل الشراء جوه الألعاب', 'اطلب كلمة سر قبل أي عملية دفع'],
    ],
    ask: 'ولادك بيستخدموا الموبايل كام ساعة؟',
  },
  6: {
    kind: 'stats',
    kicker: 'تسريب بيانات في بلجيكا',
    big: '١٫٢',
    bigUnit: 'مليون شخص بياناتهم اتسرقت',
    stats: [['٨٢', 'بلدية'], ['٥', 'مقاطعات']],
    bar: {
      cap: 'أكثر من ٥٨٠٠ أمر للذكاء الاصطناعي',
      val: 41,
      max: 5800,
      label: 'رفض منها ٤١ أمر بس',
    },
    line: 'المسروق: أسماء، وعناوين، وتواريخ ميلاد، وأرقام السجل الوطني (الرقم القومي)، وبطاقات هوية، وأرقام حسابات بنكية (IBAN)، وفي بعض البلديات أرقام لوحات سيارات.',
    src: ['المصدر: Secutec و VRT NWS', '٢٥ نوفمبر ٢٠٢٦'],
    note: 'الأرقام من شركة الأمن، والمركز البلجيكي ما أكدهاش',
  },
  7: {
    kind: 'policy',
    kicker: 'مصر · الذكاء الاصطناعي الحكومي',
    title: ['ضوابط جديدة لاستخدام الذكاء الاصطناعي', 'في الجهات الحكومية'],
    gold: 0,
    sub: 'أقرتها وزارة الاتصالات وتكنولوجيا المعلومات',
    items: [
      ['لا بوتات ولا روبوتات محادثة دون موافقات مسبقة', ''],
      ['قيود على ربط التطبيقات بقواعد البيانات الحكومية', 'بموافقة رئيس الجهة'],
      ['مراجعة بشرية لمخرجات الأنظمة قبل الاعتماد الرسمي', ''],
      ['أربعة مستويات لتصنيف مخاطر الاستخدام', 'من الممارسات غير المقبولة إلى المحدودة المخاطر'],
    ],
    src: ['المصدر: تقرير سكاي نيوز عربية'],
  },
};

const header = `<div class="ig-hd"><span>واجيتكس</span><span class="lat">WADJETIX</span></div>`;

const title = (lines, gold) => `<p class="ig-t">${lines
  .map((l, i) => (i === gold ? `<span class="g">${esc(l)}</span>` : esc(l)))
  .join('<br>')}</p>`;

const cards = (items) => `<ol class="ig-cards">${items
  .map(
    ([t, d], i) =>
      `<li><span class="n">${AR(i + 1)}</span><span class="t"><b>${esc(t)}</b>${
        d ? `<span>${esc(d)}</span>` : ''
      }</span></li>`
  )
  .join('')}</ol>`;

const bar = (b) => {
  const pct = (b.val / b.max) * 100;
  const shown = pct < 1 ? '٠٫٧٪' : AR(pct.toFixed(0)) + '٪';
  return `<div class="ig-bar">
      <p class="cap">${esc(b.cap)}</p>
      <div class="track"><span class="fill" style="width:${Math.max(pct, 0.7).toFixed(2)}%"></span></div>
      <p class="lbl"><b>${esc(b.label)}</b><span>${shown} من الأوامر</span></p>
    </div>`;
};

const foot = `<p class="ig-foot"><span>حارس عالمك الرقمي</span><span class="lat">@wadjetix</span></p>`;

export function infoBlock(n, { figcaption = '' } = {}) {
  const ig = INFO[n];
  if (!ig) return '';
  let inner = header;
  if (ig.kicker) inner += `<p class="ig-kick">${esc(ig.kicker)}</p>`;
  if (ig.big) {
    inner += `<p class="ig-big"><b>${esc(ig.big)}</b><span>${esc(ig.bigUnit)}</span></p>`;
    inner += `<div class="ig-stats">${ig.stats
      .map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`)
      .join('')}</div>`;
  }
  if (ig.title) inner += title(ig.title, ig.gold);
  if (ig.sub) inner += `<p class="ig-sub">${esc(ig.sub)}</p>`;
  if (ig.items) inner += cards(ig.items);
  if (ig.bar) inner += bar(ig.bar);
  if (ig.line) inner += `<p class="ig-line">${esc(ig.line)}</p>`;
  if (ig.ask) inner += `<p class="ig-cta"><b>${esc(ig.ask)}</b> قول لي في التعليقات.</p>`;
  if (ig.src) inner += `<p class="ig-src">${[].concat(ig.src).map((l) => `<span>${esc(l)}</span>`).join('')}</p>`;
  if (ig.note) inner += `<p class="ig-note">${esc(ig.note)}</p>`;
  inner += foot;

  return `<figure class="ig" id="info${n}">
  <div class="ig-in">
    ${inner}
  </div>
  ${figcaption ? `<figcaption>${esc(figcaption)}</figcaption>` : ''}
</figure>`;
}
