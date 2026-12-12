#!/usr/bin/env python3
"""Einheitlicher Zugriff auf die Video-Design-Bibliothek.

Sucht in den Remocn-Komponenten (Name + Beschreibung) und in den Hyperframes-Skills.
Gibt Pfad, Typ und Abhaengigkeiten aus, damit nichts von Hand nachgebaut wird.

Aufruf:
  find.py "suchbegriff"          Suche ueber Komponenten und Skills
  find.py --slug <name>          genau eine Komponente
  find.py --stats                Bestand

Exit 0 = Treffer mit Datei, 2 = nichts, 3 = Bibliothek fehlt.
"""
import json, os, re, sys

ROOT = os.environ.get("VIDEO_LIB", "/workspace/video-design")
COMP = os.path.join(ROOT, "components")
INDEX = os.path.join(ROOT, "components", "_index.json")
SKILLS = os.path.join(ROOT, "hyperframes", "skills")
DOCS = os.path.join(ROOT, "docs")


def norm(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def load_index():
    """Komponenten ueber den mitgelieferten Registry-Index (Name, Titel, Beschreibung)."""
    if os.path.exists(INDEX):
        try:
            return {i["name"]: i for i in json.load(open(INDEX)).get("items", [])
                    if i.get("name")}
        except Exception:
            pass
    return {}


def component_paths():
    """Dateien je Komponente: <name>.tsx ist die Komponente, <name>__<datei> sind Hilfen."""
    out = {}
    if not os.path.isdir(COMP):
        return out
    for f in os.listdir(COMP):
        if not f.endswith((".tsx", ".ts")) or f.startswith("_"):
            continue
        base = f[:-4].split("__")[0]
        out.setdefault(base, []).append(os.path.join(COMP, f))
    return out


def skill_dirs():
    if not os.path.isdir(SKILLS):
        return []
    return [d for d in sorted(os.listdir(SKILLS))
            if os.path.isdir(os.path.join(SKILLS, d))]


def stats():
    print(f"Komponenten: {len(component_paths())} (Dateien: "
          f"{sum(len(v) for v in component_paths().values())})")
    print(f"Hyperframes-Skills: {len(skill_dirs())}")
    print(f"Doku: {len(os.listdir(DOCS)) if os.path.isdir(DOCS) else 0} Dateien")
    return 0


def main():
    if not os.path.isdir(ROOT):
        print(f"FEHLER: Bibliothek fehlt unter {ROOT}", file=sys.stderr)
        return 3
    if "--stats" in sys.argv:
        return stats()

    if "--slug" in sys.argv:
        q = sys.argv[sys.argv.index("--slug") + 1]
    else:
        q = " ".join(a for a in sys.argv[1:] if not a.startswith("--")).strip()
    if not q:
        print('Aufruf: find.py "begriff" | --slug <name> | --stats')
        return 2
    nq = norm(q)

    comps = component_paths()
    idx = load_index()

    tokens = [t for t in nq.split("-") if t]
    hits = {n: p for n, p in comps.items() if norm(n) == nq}
    if not hits:
        # Alle Begriffe muessen vorkommen, wo moeglich; sonst nach Trefferzahl sortiert.
        scored = {}
        for n, p in comps.items():
            meta = idx.get(n, {})
            text = norm(" ".join([n, meta.get("title") or "", meta.get("description") or ""]))
            if nq in text:
                scored[n] = (len(tokens) + 1, p)
                continue
            got = sum(1 for t in tokens if t in text)
            if got:
                scored[n] = (got, p)
        if scored:
            best = max(v[0] for v in scored.values())
            hits = {n: p for n, (sc, p) in scored.items() if sc == best}

    sk_hits = [d for d in skill_dirs()
               if nq in norm(d) or any(t in norm(d) for t in tokens)]

    if not hits and not sk_hits:
        print(f'kein Treffer fuer "{q}"')
        print("Naechster Schritt: Komponente selbst schreiben oder Registry pruefen "
              "(curl -s https://remocn.dev/r/registry.json).")
        return 2

    for n, paths in sorted(hits.items()):
        main_file = [p for p in paths if "__" not in os.path.basename(p)]
        main_file = main_file[0] if main_file else paths[0]
        meta = idx.get(n, {})
        print(f"VORHANDEN [komponente] {n}  ({os.path.getsize(main_file)} B)  -> {main_file}")
        if meta.get("title"):
            print(f"           Titel: {meta['title']}")
        if meta.get("description"):
            print(f"           {meta['description'][:160]}")
        deps = [d for d in (meta.get("dependencies") or [])]
        if deps:
            print(f"           Abhaengigkeiten: {', '.join(deps)}")
        extra = [p for p in paths if p != main_file]
        if extra:
            print(f"           Hilfsdateien: {', '.join(os.path.basename(p) for p in extra)}")
        print(f"           Einbau: npx shadcn@latest add https://remocn.dev/r/{n}.json")

    for d in sk_hits:
        sk = os.path.join(SKILLS, d, "SKILL.md")
        print(f"VORHANDEN [hyperframes-skill] {d}  -> {sk}")

    print(f"\n{len(hits)} Komponenten, {len(sk_hits)} Skills.")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except BrokenPipeError:      # bei "| head" ist das normal
        os._exit(0)
