import json, re, collections

d = json.load(open('/tmp/alltext.json'))
cnt = collections.Counter()
for f, v in d.items():
    for l in set(v):
        cnt[l] += 1
boiler = {l for l, c in cnt.items() if c >= 10}
print('boilerplate lines:', len(boiler))

print('\n=== LATIN DIGITS ===')
for f, v in d.items():
    for l in v:
        if l in boiler:
            continue
        if re.search(r'[0-9]', l):
            print(f + ': ' + l[:100])

print('\n=== DOUBLED WORDS ===')
for f, v in d.items():
    for l in v:
        if re.search(r'(\S+)\s+\1(\s|$)', l):
            print(f + ': ' + l[:100])

print('\n=== FOREIGN SCRIPT ===')
for f, v in d.items():
    for l in v:
        if l in boiler:
            continue
        bad = re.findall(r'[\u0400-\u04FF\u0590-\u05FF\u4E00-\u9FFF\u0E00-\u0E7F]', l)
        if bad:
            print(f + ': ' + l[:80])

print('\n=== SUSPECT SPELLINGS (common OCR/typo pairs) ===')
pairs = [('انشاء', 'إنشاء'), ('الى ', 'إلى '), ('اذا ', 'إذا '), ('الذى', 'الذي'),
         ('هيتعرق', 'هيتعرض'), ('بجدارة', 'بجائزة'), ('تحسين الحسابات', 'تحصين الحسابات')]
for f, v in d.items():
    for l in v:
        for a, b in pairs:
            if a in l:
                print(f + ' [' + a + '] ' + l[:90])
