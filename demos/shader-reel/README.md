# Demo: Shader Reel

Beispiel, das vier Bausteine aus `components/` zu einem 7-Sekunden-Clip verbindet:
Shader-Swirl mit Text-Reveal, Mesh-Gradient mit RGB-Glitch, X-Ray-Scan eines Geräts,
Slash-Wipe als Abspann. Alles Code, kein Footage.

```bash
npm install
npx remotion render src/index.ts Demo out/demo.mp4 --concurrency=2
```

## Drei Dinge, die hier gelernt wurden

1. **Renderer:** `swangle` muss gesetzt sein, sonst bricht Paper Shaders mit
   "WebGL is not supported" ab (`remotion.config.ts`). `angle`, `egl` und `vulkan`
   fallen hier alle durch.
2. **Alias:** Die Komponenten importieren `@/lib/...`. Ohne Webpack-Alias in
   `remotion.config.ts` findet der Bundler nichts — `tsconfig`-`paths` allein reicht nicht.
3. **Weisser Kasten:** `rgb-glitch-text` malt `#fafafa` über den Hintergrund. Für Shader
   dahinter die Zeile entfernen, sonst ist der Shader unsichtbar und weisser Text
   verschwindet.

Die Abhängigkeiten (`@paper-design/shaders-react`, `@remotion/transitions`,
`@remotion/google-fonts`) kommen aus den Registry-Einträgen der jeweiligen Komponente.
