import re, json

def ar(s):
    return s.translate(str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩'))

def patch(path, pairs, must=True):
    s = open(path, encoding='utf-8').read()
    for a, b in pairs:
        n = s.count(a)
        if n == 0 and must:
            print('  MISS', path, repr(a[:60]))
        s = s.replace(a, b)
    open(path, 'w', encoding='utf-8').write(s)
    print('patched', path)

# 1 + 2 + 3: data.mjs
patch('_src/data.mjs', [
    ('"chip": "شرح 3 خطوات"', '"chip": "شرح ٣ خطوات"'),
    ('"chip": "تنبيه 30 ثانية"', '"chip": "تنبيه ٣٠ ثانية"'),
    ('التحقق بخطوتين في 30 ثانية', 'التحقق بخطوتين في ٣٠ ثانية'),
    ('إيه اللي بيحصل في أول 60 ثانية', 'إيه اللي بيحصل في أول ٦٠ ثانية'),
    ('1.2 مليون', '١٫٢ مليون'),
    ("date: '٢٥ نوفمبر ٢٠٢٦'", "date: '٢٥ نوفمبر ٢٠٢٦'"),
])

# tip-02 chip: neutral, no number clash with «بخطوتين»
s = open('_src/data.mjs', encoding='utf-8').read()
i = s.index('"n": "02"')
j = s.index('}', i)
seg = s[i:j]
seg2 = seg.replace('"chip": "شرح ٣ خطوات"', '"chip": "شرح التفعيل"')
s = s[:i] + seg2 + s[j:]
open('_src/data.mjs', 'w', encoding='utf-8').write(s)
print('tip-02 chip set')

# 4: index.html
s = open('index.html', encoding='utf-8').read()
s = s.replace('3 دقايق قراية', '٣ دقايق قراية')
s = s.replace('2:14 ص', '٢:١٤ ص')
s = s.replace('من الفكرة للإطلاق في 4 خطوات', 'من الفكرة للإطلاق في ٤ خطوات')
s = s.replace('بجايزة', 'بجائزة')
# numbered steps in the process strip
for k in '1234':
    s = s.replace('<span class="num">' + k + '</span>', '<span class="num">' + ar(k) + '</span>')
# price line removal
s2 = re.sub(r'\s*<p class="pr">.*?</p>', '', s, flags=re.S)
print('  price lines removed:', s.count('<p class="pr">'))
s = s2
open('index.html', 'w', encoding='utf-8').write(s)
print('patched index.html')

# 5: pages2 contact
patch('_src/pages2.mjs', [('1500 حرف', '١٥٠٠ حرف')])

# 6: render.mjs numbering + meta
patch('_src/render.mjs', [
    ('<span class="n">${i + 1}</span>', '<span class="n">${arNum(i + 1)}</span>'),
    ('<span>نصيحة ${p.n} من 15</span>', '<span>نصيحة ${arNum(p.n)} من ١٥</span>'),
    ('<span class="ln">${t.n}</span>', '<span class="ln">${arNum(t.n)}</span>'),
])
s = open('_src/render.mjs', encoding='utf-8').read()
if 'const arNum' not in s:
    s = s.replace("import { infoBlock } from './infographic.mjs';",
                  "import { infoBlock } from './infographic.mjs';\n\nconst arNum = (v) => String(v).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);", 1)
    open('_src/render.mjs', 'w', encoding='utf-8').write(s)
    print('arNum helper added')
