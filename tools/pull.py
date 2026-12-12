"""Holt die Remocn-Komponenten ueber die offene Registry (remocn.dev/r/<name>.json).

Registry-Index vorher laden:
  curl -s https://remocn.dev/r/registry.json -o /tmp/rr.json
Dann:  python3 pull.py [start] [anzahl]
Mehrere Dateien pro Komponente landen unter components/<name>__<datei>.tsx.
"""
import json, os, subprocess, sys
d=json.load(open('/tmp/rr.json'))['items']
start = int(sys.argv[1]) if len(sys.argv) > 1 else 0
limit = int(sys.argv[2]) if len(sys.argv) > 2 else len(d)
d = d[start:start + limit]
os.makedirs('components', exist_ok=True)
ok=0; bad=0
for it in d:
    n=it.get('name')
    if not n: continue
    p=subprocess.run(["curl","-sL","-m","25",f"https://remocn.dev/r/{n}.json"],capture_output=True,text=True)
    try: j=json.loads(p.stdout)
    except Exception: bad+=1; continue
    fs=[f for f in (j.get('files') or []) if isinstance(f,dict) and f.get('content') and str(f.get('path','')).endswith(('.tsx','.ts','.jsx'))]
    if not fs: bad+=1; continue
    for k, f in enumerate(fs):
        out = f'components/{n}.tsx' if k == 0 else f'components/{n}__{os.path.basename(f["path"])}'
        open(out,'w').write(f['content'])
    ok+=1
    if ok%100==0: print(ok,flush=True)
print('OK',ok,'bad',bad)
