# video-design

Bausteine für **Video als Code**: Remotion-Komponenten und das Hyperframes-Framework, das
HTML/CSS zu MP4 rendert. Gesammelt am 2026-12-12.

**Zweck:** Szenen, Transitions und Text-Reveals lokal haben, statt jede Animation von Hand
zu schreiben — und HTML/CSS rendern können, ohne eine Bildschirmaufnahme zu machen.

## Inhalt

| Ordner | Was | Menge | Lizenz |
|---|---|---|---|
| `components/` | Remotion-Komponenten: UI-Primitives, Text-Effekte, Transitions, Szenen, Hintergründe | 940 | MIT |
| `hyperframes/` | Hyperframes-Framework (HTML/CSS → MP4): Kern, Engine, Producer, Player, Skills | – | Apache-2.0 |
| `docs/` | Anleitungen des Urhebers: Einstieg, Agent-Skill, Design-Regeln | – | MIT |
| `tools/` | Skripte zum Nachziehen | – | – |

## Woher

**Remocn** (remocn.dev, ~2,2k Sterne) — „shadcn/ui für Remotion“. Die Registry ist offen:
`https://remocn.dev/r/<name>.json` liefert `files[].content` ohne Login und ohne Limit, alle
940 Komponenten kamen ohne Fehlschlag. Alles MIT, der Code landet als Kopie im eigenen Repo.

**Hyperframes** ([heygen-com/hyperframes](https://github.com/heygen-com/hyperframes),
Apache-2.0) — nimmt HTML/CSS und rendert MP4. Regeln und Einstieg stehen in
`hyperframes/CLAUDE.md`; die mitgelieferten Skills (Figma-Import, Slideshow, Style-Sampling,
Remotion-zu-Hyperframes, Video-Reverse) liegen unter `hyperframes/skills/`.

## Einbau der Komponenten

Die Komponenten sind für **Remotion** (React) gebaut. Zwei Wege:

```bash
# 1. über die Registry (zieht Abhängigkeiten mit)
npx shadcn@latest add https://remocn.dev/r/<name>.json

# 2. direkt die Datei aus components/<name>.tsx nehmen
```

Die Komponenten importieren `@/lib/remocn-ui` (Theme/Timing-Helfer). Diese Datei liegt als
`components/remocn-ui.tsx` daneben und gehört mit ins Projekt, dazu die Typen aus
`components/types.ts`, falls vorhanden — sonst bricht der Import.

Voraussetzung ist ein Remotion-Projekt (`remotion` installiert). Viele Komponenten kommen
aus der UI-Ebene und erwarten eine Szene mit Timeline-Frames statt Nutzer-Interaktion —
`docs/getting-started_introduction.md` erklärt die zwei Ebenen.

## Skill (fuer Agents)

`skill/` enthaelt einen Agent-Skill, der die Suche hierher lenkt: erst suchen, dann bauen.
Installiert liegt er unter `/root/skills/video-design` und ist damit in jeder Session aktiv.
Suchaufruf:

```bash
python3 /root/skills/video-design/scripts/find.py "text reveal"
```

## Design-Regeln

`docs/craft_design-defaults.md` ist die Regel gegen generisches AI-Aussehen (Abstände,
Palette, Schriftschnitt, Karten und Chrome). Vor dem Bauen lesen, solange eigener Text
oder eigene Szenen dazukommen.

## Rechte

Remocn-Komponenten und -Docs: MIT, Kopie im Repo erlaubt, Änderung erlaubt.
Hyperframes: Apache-2.0 (Namensnennung, Lizenztext bleibt in `hyperframes/`).
Beides ist hier unverändert abgelegt.

## Nachziehen

`tools/pull.py` holt die Komponenten über die Registry nach (Liste im Skript).
`tools/push.py` schiebt Änderungen über Composio in das Repo.
