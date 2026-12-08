import re, io

def patch(path, pairs):
    s = open(path, encoding='utf-8').read()
    for a, b in pairs:
        n = s.count(a)
        if n == 0:
            print('  MISS', path, a[:40])
        s = s.replace(a, b)
    open(path, 'w', encoding='utf-8').write(s)
    print('patched', path)

# A + B + D in the two data sources
for p in ['_src/data.mjs', '_src/tips.json']:
    patch(p, [
        ('جايزة', 'جائزة'),
        ('الجوايز', 'الجوائز'),
        ('وعمل 3 حاجات', 'واعمل 3 حاجات'),
        ('وعمل ٣ حاجات', 'واعمل ٣ حاجات'),
        ('وعملها على الحسابات', 'واعملها على الحسابات'),
        ('ده بيحصل في 3 خطوات', 'ده بيتعمل في 3 خطوات'),
        ('ده بيحصل في ٣ خطوات', 'ده بيتعمل في ٣ خطوات'),
    ])

# check.html sample strings (inside JS, so arabize skips them)
s = open('check.html', encoding='utf-8').read()
s = s.replace('مبروك! ربحت جايزة 50 ألف جنيه. حول 200 جنيه رسوم على فودافون كاش 01012345678 لاستلام الجايزة',
              'مبروك! ربحت جائزة ٥٠ ألف جنيه. حوّل ٢٠٠ جنيه رسوم على فودافون كاش 01012345678 لاستلام الجائزة')
s = s.replace('جايزة', 'جائزة')
open('check.html', 'w', encoding='utf-8').write(s)
print('patched check.html')

# C: home card dedupe
s = open('index.html', encoding='utf-8').read()
before = s.count('<li>الكود اللي بيطلبه هو مفتاح حسابك أنت</li>')
s = s.replace('          <li>الكود اللي بيطلبه هو مفتاح حسابك أنت</li>\n', '')
s = s.replace('<p>الكود اللي وصلك مش بتاعه. ده كود تفعيل حسابك على رقمك، وأول ما تبعته بيتفتح على موبايله ويخرّجك أنت.</p>',
              '<p>الكود ده بيفتح حسابك على رقمك. أول ما تبعته، بيتفتح على موبايله، ويخرّجك أنت من حسابك.</p>')
open('index.html', 'w', encoding='utf-8').write(s)
print('home card: removed bullet', before, '| rewritten paragraph:', 'بيتفتح على موبايله' in s)
