# video-design

Lokaler Bestand für Video als Code. Vor dem Bauen lesen, nicht aus dem Kopf animieren.

**Regel: kein Video von Hand animieren, solange hier eine Komponente liegt.**

1. `ls components | grep -i <thema>` und `grep -ril "<thema>" components | head`
2. Passende Komponente kopieren, nicht neu schreiben. Wenn die Registry-Abhängigkeiten
   fehlen: `npx shadcn@latest add https://remocn.dev/r/<name>.json`.
3. Design-Regeln aus `docs/craft_design-defaults.md` einhalten (Abstände, Palette, keine
   Gradient-Text-Suppe, nichts poppt alles im selben Frame).
4. HTML/CSS statt Remotion? Dann Hyperframes (siehe `hyperframes/CLAUDE.md`), nicht ad hoc.

## Aufbau

| Pfad | Inhalt |
|---|---|
| `components/` | Remotion-Komponenten als Kopie (MIT). Erste Datei = Komponente, `__`-Dateien sind Hilfsdateien |
| `docs/` | Einstieg, Agent-Skill, Design-Regeln (MIT) |
| `hyperframes/` | Framework HTML/CSS → MP4 (Apache-2.0), eigene Regeln in `hyperframes/CLAUDE.md` |
| `tools/` | `pull.py` (Registry nachziehen), `push.py` (Repo-Push über Composio) |

## Wichtig

- `components/remocn-ui.tsx` ist Pflicht, wenn eine Komponente `@/lib/remocn-ui` importiert.
- Lizenz MIT (Remocn) / Apache-2.0 (Hyperframes) — Hinweise in den Dateien stehen lassen.
- Nichts in `hyperframes/` ändern, ohne dass es der Auftrag verlangt; das ist Fremdcode.
