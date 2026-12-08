/* Content pages that carry no infographic: services, the three service galleries,
   the demo landing sample, contact and privacy. */
import { VIDEOS, VIDEOS_EXTRA } from './data.mjs';
import { videoRow, crumbs } from './render.mjs';

const CTA = `<section class="sec cta">
  <div class="wrap">
    <h2>الحساب اللي بيتحصن النهاردة<br>مش بيتسرق بكرة.</h2>
    <p>افحص رسالة، أو ابدأ بخطوات تحصين حساباتك.</p>
    <div class="row" style="justify-content:center">
      <a class="btn fill" href="check.html">افحص رسالة</a>
      <a class="btn ghost" href="checklist/">تحصين الحسابات</a>
    </div>
  </div>
</section>`;

const hero = (eyebrow, h1, sub) => `<section class="hero hub">
  <div class="wrap">
    <span class="eyebrow"><img class="em" src="assets/mark.svg" width="40" height="40" alt="">${eyebrow}</span>
    <h1>${h1}</h1>
    <p class="sub">${sub}</p>
  </div>
</section>`;

const rows = (items) => `<div class="rows">
${items
  .map(
    (i) => `      <a class="lrow" href="${i.href}">
        <span class="lt"><small>${i.kicker}</small><b>${i.title}</b><span>${i.desc}</span></span>
        <span class="la" aria-hidden="true">←</span>
      </a>`
  )
  .join('\n')}
    </div>`;

export const renderServices = () => `${hero(
  'الخدمات',
  'خدمات WADJETIX',
  'أربع خدمات رقمية بالعربية. النماذج المعروضة في الموقع تجريبية من إنتاجنا ولا تمثل أعمال عملاء فعليين.'
)}

<section class="sec">
  <div class="wrap">
${rows([
  { href: 'web.html', kicker: 'خدمة', title: 'تصميم وتطوير المواقع', desc: 'مواقع عربية سريعة ومتجاوبة مع الموبايل، من صفحة تعريفية إلى موقع كامل. شاهد نماذج حيّة تعمل في المتصفح.' },
  { href: 'video.html', kicker: 'خدمة', title: 'إنتاج الفيديو', desc: 'إعلانات ومقاطع قصيرة وتوعوية بنفس هوية العلامة، جاهزة للنشر على المنصات.' },
  { href: 'content.html', kicker: 'خدمة', title: 'المحتوى والتوعية الرقمية', desc: 'إنفوجرافيك ومقاطع توعوية بلغة عربية واضحة عن النصب والأمن الرقمي.' },
  { href: 'identity.html', kicker: 'خدمة', title: 'الهوية البصرية', desc: 'شعار وعناصر هوية متناسقة على كل المنصات.' },
])}
  </div>
</section>

${CTA}`;

export const renderWeb = () => `${hero(
  'نماذج الأعمال',
  'تصميم وتطوير المواقع',
  'نماذج حيّة تعمل مباشرة في المتصفح. جميع النماذج المعروضة تجريبية ومن إنتاجنا، ولا تمثّل أعمالًا لعملاء فعليين.'
)}

<section class="sec">
  <div class="wrap">
${rows([
  { href: 'index.html', kicker: 'موقعنا', title: 'موقع WADJETIX الرسمي', desc: 'صفحة تعريفية متكاملة: بوابة دخول، مشغّل فيديو، معرض أعمال وتصميم عربي متجاوب.' },
  { href: 'demo.html', kicker: 'نموذج تجريبي', title: 'صفحة هبوط عامة', desc: 'صفحة هبوط عامة بمحتوى افتراضي، تعرض أسلوب البناء وترتيب الأقسام. للعرض فقط.' },
  { href: 'passguard/', kicker: 'أداة تعمل', title: 'PassGuard: فاحص كلمات السر', desc: 'أداة تقيس قوة كلمة السر محليًا في المتصفح دون إرسال أي بيانات.' },
  { href: 'linkscan/', kicker: 'أداة تعمل', title: 'LinkScan: فاحص الروابط', desc: 'أداة تحلل الرابط وتكشف علامات التصيّد الشائعة، محليًا ودون اتصال.' },
  { href: 'checklist/', kicker: 'أداة تعمل', title: 'قائمة الأمان الرقمي', desc: 'قائمة تفاعلية تقيس مستوى حماية حساباتك وأجهزتك.' },
])}
    <p class="note-src">الأدوات الثلاث متاحة بشيفرتها على صفحتنا في <a href="https://github.com/wadjetix" rel="noopener noreferrer">GitHub: wadjetix</a>.</p>
  </div>
</section>

${CTA}`;

export const renderVideo = () => `${hero(
  'معرض الفيديو',
  'إنتاج الفيديو',
  'إعلانات تجريبية لقطاعات مختلفة، ومقاطع توعوية منشورة على قنواتنا. جميع النماذج المعروضة تجريبية ومن إنتاجنا، ولا تمثّل أعمالًا لعملاء فعليين.'
)}

<section class="sec">
  <div class="wrap">
    <div class="sec-h">
      <div>
        <small>نماذج</small>
        <h2>نماذج إعلانات القطاعات</h2>
        <p>أربعة نماذج إعلانية تجريبية بمونتاج وموشن جرافيك وتعليق صوتي.</p>
      </div>
    </div>
    <div class="ads">
${[
  ['ad6_clinic.mp4', 'نموذج إعلان: عيادة'],
  ['ad6_rest.mp4', 'نموذج إعلان: مطعم'],
  ['ad6_company.mp4', 'نموذج إعلان: شركة'],
  ['ad6_factory.mp4', 'نموذج إعلان: مصنع'],
]
  .map(([src, label]) => `      <figure class="ad"><video controls playsinline preload="metadata" src="videos/${src}"></video><figcaption>${label}</figcaption></figure>`)
  .join('\n')}
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="sec-h">
      <div>
        <small>مقاطع</small>
        <h2>مقاطعنا المنشورة</h2>
        <p>مقاطع قصيرة من قناتنا، وتجدها على المنصات عبر الروابط أدناه.</p>
      </div>
    </div>
    <div class="vrows">
${[...VIDEOS, ...VIDEOS_EXTRA].map(videoRow).join('\n')}
    </div>
  </div>
</section>

${CTA}`;

export const renderIdentity = () => `${hero(
  'معرض الهوية',
  'الهوية البصرية',
  'شعار WADJETIX وعناصر هويته على المنصات. جميع النماذج المعروضة تجريبية ومن إنتاجنا، ولا تمثّل أعمالًا لعملاء فعليين.'
)}

<section class="sec">
  <div class="wrap">
    <div class="idgrid">
      <figure class="idcard">
        <img src="assets/media/logo.png" width="320" height="320" loading="lazy" decoding="async" alt="شعار واجيتكس: درع يحتضن عين حورس">
        <figcaption><b>الشعار الكامل</b><span>درع يحتضن عين حورس برسم رقمي، مع الاسم بالحرفين اللاتيني والعربي والشعار اللفظي «حارس عالمك الرقمي».</span></figcaption>
      </figure>
      <figure class="idcard">
        <img src="assets/media/avatar.png" width="320" height="320" loading="lazy" decoding="async" alt="الصورة الرمزية للحسابات">
        <figcaption><b>الصورة الرمزية للحسابات</b><span>الشعار وحده، مقروء في مقاس صغير.</span></figcaption>
      </figure>
    </div>

    <figure class="idwide">
      <img src="assets/media/banner.jpg" width="1200" height="675" loading="lazy" decoding="async" alt="غلاف القناة: حارسان ذهبيان وأشعة ذهبية حول الشعار">
      <figcaption><b>غلاف القناة</b><span>تصميم الغلاف على يوتيوب وفيسبوك: حارسان ذهبيان وأشعة ذهبية حول الشعار.</span></figcaption>
    </figure>

    <div class="idgrid">
      <figure class="idcard">
        <img src="assets/media/guard_anubis.webp" width="320" height="320" loading="lazy" decoding="async" alt="الحارس الأول">
        <figcaption><b>الحارسان</b><span>عنصران بصريان يميزان هويتنا في الموقع والأغلفة.</span></figcaption>
      </figure>
      <figure class="idcard">
        <img src="assets/media/guard_pharaoh.webp" width="320" height="320" loading="lazy" decoding="async" alt="الحارس الثاني">
        <figcaption><b>الحارس الثاني</b><span>نفس الرسم بأسلوب مختلف.</span></figcaption>
      </figure>
    </div>

    <div class="swatches">
      <div class="sw"><i style="background:#07080C"></i><b>#07080C</b><span>خلفية</span></div>
      <div class="sw"><i style="background:#E8B84A"></i><b>#E8B84A</b><span>ذهبي</span></div>
      <div class="sw"><i style="background:#FFF1B8"></i><b>#FFF1B8</b><span>ذهبي فاتح</span></div>
      <div class="sw"><i style="background:#B8862B"></i><b>#B8862B</b><span>ذهبي عميق</span></div>
      <div class="sw"><i style="background:#2F8FD8"></i><b>#2F8FD8</b><span>أزرق النيل</span></div>
    </div>
    <p class="note-src">الخطوط: Reem Kufi للعناوين وCairo للنصوص.</p>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="sec-h">
      <div>
        <small>تطبيق</small>
        <h2>تطبيق الهوية على الإعلانات</h2>
        <p>الهوية نفسها مطبّقة على نماذج إعلانات القطاعات.</p>
      </div>
    </div>
    <div class="ads">
${[
  ['ad6_clinic.mp4', 'نموذج إعلان: عيادة'],
  ['ad6_rest.mp4', 'نموذج إعلان: مطعم'],
  ['ad6_company.mp4', 'نموذج إعلان: شركة'],
  ['ad6_factory.mp4', 'نموذج إعلان: مصنع'],
]
  .map(([src, label]) => `      <figure class="ad"><video controls playsinline preload="metadata" src="videos/${src}"></video><figcaption>${label}</figcaption></figure>`)
  .join('\n')}
    </div>
  </div>
</section>

${CTA}`;

export const renderDemo = () => `${hero(
  'نموذج تجريبي',
  'صفحة هبوط عامة',
  'نموذج تجريبي لأغراض العرض فقط: المحتوى افتراضي ولا يمثّل جهة فعلية.'
)}

<section class="sec">
  <div class="wrap">
    <div class="demo">
      <p class="eyebrow"><i></i>الشركة النموذجية</p>
      <h2>عنوان رئيسي واضح يشرح القيمة في جملة واحدة</h2>
      <p class="sub">فقرة تعريفية موجزة تشرح ما تقدمه الصفحة ولمن تتوجه، بلغة مباشرة وسهلة القراءة.</p>
      <div class="row"><a class="btn fill" href="#mazaya">اعرف المزيد</a></div>

      <div class="sec-h" id="mazaya"><div><small>المزايا</small><h2>المزايا الرئيسية</h2></div></div>
      <div class="feats">
        <div><b>١</b><h3>ميزة أولى</h3><p>وصف مختصر للميزة وفائدتها للمستخدم في سطرين.</p></div>
        <div><b>٢</b><h3>ميزة ثانية</h3><p>وصف مختصر للميزة وفائدتها للمستخدم في سطرين.</p></div>
        <div><b>٣</b><h3>ميزة ثالثة</h3><p>وصف مختصر للميزة وفائدتها للمستخدم في سطرين.</p></div>
      </div>

      <div class="sec-h"><div><small>آلية العمل</small><h2>آلية العمل</h2></div></div>
      <ol class="steps4">
        <li><b>١</b>الخطوة الأولى</li>
        <li><b>٢</b>الخطوة الثانية</li>
        <li><b>٣</b>الخطوة الثالثة</li>
        <li><b>٤</b>الخطوة الرابعة</li>
      </ol>

      <div class="sec-h"><div><small>ختام</small><h2>جاهز للبدء؟</h2></div></div>
      <p>قسم ختامي يدعو الزائر إلى اتخاذ خطوة واحدة واضحة.</p>
      <div class="row"><a class="btn ghost" href="web.html">العودة إلى نماذج المواقع</a></div>
    </div>
  </div>
</section>`;

export const renderContact = () => `${hero(
  'تواصل',
  'تواصل معنا',
  'اترك اسمك وبريدك ورسالتك وسنرد عليك. الرسالة نص فقط، ولا تقبل الروابط.'
)}

<section class="sec">
  <div class="wrap narrow">
    <form class="cform" id="cf" novalidate>
      <label for="cname">الاسم</label>
      <input id="cname" name="name" type="text" autocomplete="name" required>

      <label for="cmail">بريدك الإلكتروني (للرد عليك)</label>
      <input id="cmail" name="email" type="email" autocomplete="email" dir="ltr" required>

      <label for="cmsg">الرسالة</label>
      <textarea id="cmsg" name="message" maxlength="1500" rows="6" required></textarea>

      <div class="hp" aria-hidden="true"><label for="cweb">لا تملأ هذا الحقل</label><input id="cweb" name="website" type="text" tabindex="-1" autocomplete="off"></div>

      <div class="cf-turnstile" data-sitekey="0x4AAAAAAGYuLjjMiHrIzBJO" data-callback="onTs" data-expired-callback="onTsX" data-error-callback="onTsX" data-language="ar"></div>
      <button class="btn fill" id="send" type="submit">إرسال</button>
      <div id="st" role="status" aria-live="polite"></div>
      <p class="note-src">الحد الأقصى ١٥٠٠ حرف. ممنوع الروابط والمرفقات. لا نعرض أي عنوان بريد على الموقع، وتصل رسالتك مباشرة إلينا. <a href="privacy.html">سياسة الخصوصية</a></p>
    </form>
    <script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>
    <script src="contact.js"></script>
  </div>
</section>`;

export const renderPrivacy = () => `${hero(
  'سياسة الخصوصية',
  'سياسة الخصوصية',
  'آخر تحديث: ٢٩ نوفمبر ٢٠٢٦. نكتب هنا بوضوح ما نجمعه من بيانات وما لا نجمعه.'
)}

<section class="sec">
  <div class="wrap narrow">
    <div class="body">
      <h2>ما الذي نجمعه</h2>
      <p>لا نطلب حسابًا ولا نجمع بيانات من الزوار إلا في حالة واحدة: عند استخدامك نموذج التواصل، نستلم الاسم الذي كتبته وبريدك الإلكتروني ونص رسالتك. نستخدمها للرد عليك فقط.</p>
      <h2>كيف تصلنا الرسالة</h2>
      <p>ترسل الرسالة بالبريد الإلكتروني إلى صاحب الموقع عبر خدمة إرسال بريد. لا نحفظ الرسائل في قاعدة بيانات على الموقع، ولا نبيع بياناتك ولا نشاركها مع أي جهة إعلانية.</p>
      <h2>الحماية من الإزعاج</h2>
      <p>نستخدم أداة Cloudflare Turnstile للتأكد أن المرسل إنسان، ونحسب عدد المحاولات من كل عنوان اتصال لمدة ساعتين فقط بصيغة مشفرة لا يمكن قراءتها، لمنع الرسائل المزعجة. بعدها يُحذف العداد.</p>
      <h2>الإحصاءات</h2>
      <p>نستخدم Cloudflare Web Analytics لمعرفة عدد الزيارات والصفحات الأكثر قراءة. هذه الأداة لا تستخدم ملفات تعريف الارتباط ولا تتبعك بين المواقع.</p>
      <h2>الروابط الخارجية</h2>
      <p>قد يحتوي الموقع على روابط لمواقع أخرى مثل يوتيوب وجهات رسمية. لكل موقع منها سياسته الخاصة.</p>
      <h2>حقوقك</h2>
      <p>إذا أردت حذف رسالة أرسلتها أو الاستفسار عن بياناتك، أرسل لنا من <a href="contact.html">نموذج التواصل</a> وسنرد عليك.</p>
    </div>
  </div>
</section>`;
