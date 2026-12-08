import re, html, subprocess, os

ROOT = '/tmp/wj/new'
os.chdir(ROOT)


def visible_lines(path):
    s = open(path, encoding='utf-8').read()
    s = re.sub(r'<script[\s\S]*?</script>', '\n', s)
    s = re.sub(r'<style[\s\S]*?</style>', '\n', s)
    s = re.sub(r'<svg[\s\S]*?</svg>', '\n', s)
    s = re.sub(r'<head[\s\S]*?</head>', '\n', s)
    s = re.sub(r'<!--[\s\S]*?-->', '\n', s)
    s = re.sub(r'<br\s*/?>', '\n', s)
    s = re.sub(r'</(p|h1|h2|h3|h4|li|div|section|a|span|b|small|figcaption|button|option|label|summary|nav|header|footer|figcaption)>', '\n', s)
    s = re.sub(r'<[^>]+>', ' ', s)
    s = html.unescape(s)
    out = []
    for line in s.split('\n'):
        line = re.sub(r'[ \t]+', ' ', line).strip()
        if line:
            out.append(line)
    return out


def grep(pattern, files):
    r = subprocess.run(['grep', '-n', '--', pattern] + files, capture_output=True, text=True)
    return r.stdout.rstrip('\n')


def block(title, lines):
    return title + '\n' + '\n'.join('%3d. %s' % (i + 1, l) for i, l in enumerate(lines)) + '\n'


parts = []
parts.append('نص من الـHTML نفسه، سطر لكل نص بالترتيب، ومن غير أى صورة.\n')

tips = visible_lines('tips.html')
parts.append(block('=== ١) صفحة النصائح: tips.html — النص الظاهر بالترتيب ===', tips))

idx = visible_lines('index.html')
parts.append(block('=== ٢) الرئيسية: index.html — النص الظاهر بالترتيب ===', idx))

parts.append('=== ٣) سطور المصدر بالحرف، بالملف ورقم السطر ===\n')
for pat, files in [
    ('كوح', ['tips.html', 'index.html', 'tip-01.html', '_src/data.mjs']),
    ('كود واتساب بالغلط', ['tips.html', '_src/data.mjs']),
    ('التبق', ['tips.html', '_src/data.mjs']),
    ('التحقق بخطوتين', ['tips.html', '_src/data.mjs']),
    ('أنا مش مهم', ['tips.html', 'tip-03.html', '_src/data.mjs']),
    ('الماسح', ['tips.html', 'tip-03.html', '_src/data.mjs', '_src/tips.json']),
    ('هيخترق', ['tip-03.html', '_src/tips.json']),
    ('هيتعرق', ['tip-03.html', '_src/tips.json']),
]:
    out = grep(pat, files)
    if len(out) > 1400:
        out = out[:1400] + '\n…(مقطوع، السطر طويل)'
    parts.append('--- بحث عن «%s»:\n%s\n' % (pat, out if out else '(مفيش ولا نتيجة)'))

open('/tmp/msg3.txt', 'w', encoding='utf-8').write('\n'.join(parts))
print('bytes', os.path.getsize('/tmp/msg3.txt'))
print(open('/tmp/msg3.txt', encoding='utf-8').read()[:600])
