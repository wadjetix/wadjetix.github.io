"""Convert Latin digits to Arabic-Indic in visible text across the built pages.
Attributes, scripts, styles and head are left alone; phone numbers stay Latin."""
import re, os

SKIP = {'108', '19588', '122'}
TR = str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩')


def conv(text):
    pat = re.compile(r'(?<![#A-Za-z0-9_])[0-9]+(?![A-Za-z0-9_])')
    return pat.sub(lambda m: m.group(0) if m.group(0) in SKIP else m.group(0).translate(TR), text)


def process(path):
    s = open(path, encoding='utf-8').read()
    parts = re.split(r'(<script[\s\S]*?</script>|<style[\s\S]*?</style>|<head[\s\S]*?</head>)', s)
    out = []
    for p in parts:
        if p[:7] in ('<script', '<style>') or p[:5] == '<head':
            out.append(p)
            continue
        segs = re.split(r'(<[^>]*>)', p)
        out.append(''.join(x if x.startswith('<') else conv(x) for x in segs))
    new = ''.join(out)
    if new != s:
        open(path, 'w', encoding='utf-8').write(new)
        return True
    return False


if __name__ == '__main__':
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    n = 0
    for d, _, files in os.walk(root):
        if '/_src' in d or '/stale' in d or '/node_modules' in d:
            continue
        for f in files:
            if f.endswith('.html'):
                if process(os.path.join(d, f)):
                    n += 1
    print('arabized files:', n)
