---
name: video-design
description: Bausteine fuer Video als Code liegen lokal — 940 Remotion-Komponenten, das Hyperframes-Framework (HTML/CSS zu MP4), Design-Regeln und Agent-Skills. PFLICHT vor jedem Video-, Szenen-, Transition-, Caption- oder Motion-Auftrag: erst hier suchen statt Animationen von Hand zu schreiben. Auch fuer Bestandspruefung und Repo-Pflege (amxn4/video-design).
---

# Skill: video-design

Eine Bibliothek, ein Einstieg. Alles liegt unter `/workspace/video-design`.

Installiert: `/root/skills/video-design` (dort liegt dieselbe Datei). Das Repo traegt die
Kopie mit, damit der Skill mitwandert und andere Rechner ihn uebernehmen koennen.

## Wann benutzen

**Regel: kein Video von Hand animieren, solange hier eine Komponente liegt.**

- **Immer zuerst** bei JEDEM Video-, Szenen-, Transition-, Text-Reveal-, Caption-,
  Lower-Third- oder Produkt-Demo-Auftrag — auch bei „mach mir ein kurzes Video fuer X",
  ohne dass ein Komponentenname faellt. Erst `find.py` mit dem Thema (2–3 Begriffe), dann bauen.
- Wenn geprueft werden soll, was da ist (`--stats`).
- Wenn nachgezogen werden soll (neue Remocn-Komponenten).

```bash
python3 /root/skills/video-design/scripts/find.py "text reveal"
python3 /root/skills/video-design/scripts/find.py --slug accordion
python3 /root/skills/video-design/scripts/find.py --stats
```

Exit 0 = Treffer mit Datei, 2 = nichts, 3 = Bibliothek fehlt.

## Aufbau

| Pfad | Inhalt | Menge |
|---|---|---|
| `components/<name>.tsx` | Remotion-Komponente (Kopie, MIT). `__`-Dateien sind Hilfsdateien dazu | 940 |
| `components/remocn-ui.tsx` | Theme-/Timing-Helfer, Pflicht bei `@/lib/remocn-ui`-Import | 1 |
| `docs/` | Einstieg, Agent-Skill, Design-Regeln (MIT) | 4 |
| `hyperframes/` | Framework HTML/CSS → MP4 (Apache-2.0), eigene Regeln in `hyperframes/CLAUDE.md` | – |
| `hyperframes/skills/` | Geerbte Skills: Figma-Import, Slideshow, Style-Sampling, Remotion-Umzug, Video-Reverse | 9 |

## So wird gebaut

1. Treffer suchen. Passt eine Komponente: Datei kopieren, nicht nachbauen.
2. Fehlt eine Abhaengigkeit im Projekt, sauber ziehen statt faelschlich importieren:
   `npx shadcn@latest add https://remocn.dev/r/<name>.json` (holt Datei + Deps).
3. Komponenten sind auf **Timeline-Frames** gebaut, nicht auf Nutzer-Eingaben:
   `useCurrentFrame()`, `Sequence`, `interpolate`. Keine State-Maschine erfinden.
4. `docs/craft_design-defaults.md` einhalten: keine Gradient-Text-Suppe, nicht alles im
   selben Frame, ruhige Abstaende. Das ist die Regel gegen generisches AI-Aussehen.
5. HTML/CSS statt Remotion gewuenscht? Hyperframes nehmen, `hyperframes/CLAUDE.md` lesen.

## Was hier NICHT drin ist

- Keine KI-Videogenerierung (Text rein, Video raus) — dafuer gibt es eigene Wege.
- Kein fertiges MP4-Material, nur Code und Regeln.
- `hyperframes/` ist Fremdcode: nichts aendern, ohne dass der Auftrag es verlangt.

## Rechte

Remocn-Komponenten und `docs/`: MIT, Kopie und Aenderung erlaubt. `hyperframes/`:
Apache-2.0, Lizenztext bleibt. **Remotion selbst ist source-available, kein Open Source** —
kostenlos nur fuer Einzelpersonen und Firmen bis 3 Mitarbeitende, und der Verkauf von
Ableitungen ist eingeschraenkt. Bei Kundenarbeit mit groesserem Team pruefen.

## Repo

`amxn4/video-design` (oeffentlich). Push per git ueber den Deploy-Key
(`/root/.ssh/github_deploy`, Host-Alias in `/root/.ssh/config`). Die alten Composio-Wege
(`tools/push.py`, `tools/push_big.py`) funktionieren, haengen aber im GitHub-API-Limit —
git ist vorzuziehen.

## Nachziehen

`tools/pull.py` holt Komponenten ueber die offene Registry. Index vorher laden:

```bash
curl -s https://remocn.dev/r/registry.json -o components/_index.json
python3 tools/pull.py 0 50
```
