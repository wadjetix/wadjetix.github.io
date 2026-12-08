import re, hashlib, base64

p = 'check.html'
s = open(p, encoding='utf-8').read()

DEF = "function ar(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d]})}\n"

def fix(m):
    body = m.group(1)
    if 'ar(r.score)' in body and 'function ar(' not in body:
        return m.group(0).replace(body, DEF + body)
    return m.group(0)

s = re.sub(r'<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)</script>', fix, s)

hashes = []
for m in re.finditer(r'<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)</script>', s):
    h = base64.b64encode(hashlib.sha256(m.group(1).encode('utf-8')).digest()).decode()
    hashes.append("'sha256-" + h + "'")
s = re.sub(r"script-src [^;]*;", "script-src " + " ".join(hashes) + ";", s, count=1)
open(p, 'w', encoding='utf-8').write(s)
print('scripts with ar:', s.count('function ar('), '| csp hashes:', len(hashes))
