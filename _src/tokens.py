import re, json

d = json.load(open('/tmp/alltext.json'))
toks = {}
for f, v in d.items():
    for l in v:
        for m in re.finditer(r'\S*[0-9]\S*', l):
            toks.setdefault(m.group(0), set()).add(f)
for t, fs in sorted(toks.items(), key=lambda x: -len(x[1])):
    print(repr(t), len(fs), sorted(fs)[:3])
