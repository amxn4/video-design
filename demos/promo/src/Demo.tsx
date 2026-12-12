import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { ShaderSwirl } from "./components/remocn/shader-swirl";
import { ShaderMeshGradient } from "./components/remocn/shader-mesh-gradient";
import { SoftBlurIn } from "./components/remocn/soft-blur-in";
import { RGBGlitchText } from "./components/remocn/rgb-glitch-text";
import { XRayScan } from "./components/remocn/x-ray-scan";
import { SlashWipe } from "./components/remocn/slash-wipe";
import { RollingNumber } from "./components/remocn/rolling-number";
import { SpotlightText } from "./components/remocn/spotlight-text";
import { Introducing } from "./components/remocn/introducing";
import { CaptionKaraoke } from "./components/remocn/caption-karaoke";
import caps from "./caps.json";

const INK = "#f4f1ea";
const CYAN = "#08d9d6";

type Cap = { text: string; startMs: number; endMs: number };
const capOf = (i: number): Cap[] => ((caps as any)[String(i)] || []) as Cap[];

/** Untertitel einer Szene, auf den Szenenstart umgerechnet. */
const Subs: React.FC<{ scene: number; offsetMs: number }> = ({ scene, offsetMs }) => (
  <AbsoluteFill style={{ justifyContent: "flex-end", padding: 64 }}>
    <AbsoluteFill style={{ justifyContent: "flex-end", paddingBottom: 150 }}>
      <CaptionKaraoke
        captions={(capOf(scene) as any).map((c) => ({ ...c, startMs: Math.max(0, c.startMs - offsetMs), endMs: Math.max(0, c.endMs - offsetMs), timestampMs: null, confidence: null }))}
        activeColor={CYAN}
        fontSize={46}
        color={INK}
      />
    </AbsoluteFill>
  </AbsoluteFill>
);

const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ border: "1px solid #ffffff10" }}>{children}</AbsoluteFill>
);

// 1 — Intro, 237 Frames
const S1 = () => (
  <Frame>
    <ShaderSwirl speed={1.2} colors={["#00f5d4", "#9b5de5", "#f15bb5"]} colorBack="#06001a" bandCount={5} twist={0.35} softness={0.5} />
    <AbsoluteFill style={{ display: "grid", placeItems: "center" }}>
      <SoftBlurIn text="VIDEO ALS CODE" fontSize={92} color={INK} fontWeight={700} blur={16} />
    </AbsoluteFill>
    <Subs scene={1} offsetMs={0} />
  </Frame>
);

// 2 — Bestand, 252 Frames
const S2 = () => (
  <Frame>
    <ShaderMeshGradient speed={0.8} colors={["#07070e", "#1b0f36", "#08d9d6", "#ff2e63"]} />
    <AbsoluteFill style={{ display: "grid", placeItems: "center", gap: 12 }}>
      <RollingNumber from={0} to={940} fontSize={260} color={INK} />
      <div style={{ fontFamily: "ui-monospace, monospace", fontSize: 26, letterSpacing: 8, color: CYAN, marginTop: -8 }}>
        KOMPONENTEN · ALLES CODE
      </div>
      <div style={{ marginTop: 18 }}>
        <div style={{ position: "absolute", bottom: 210, left: 0, right: 0, height: 90 }}>
        <RGBGlitchText text="KEIN FOOTAGE" fontSize={54} color={INK} glitchAt={90} glitchDuration={12} intensity={0.9} seed="s2" />
      </div>
      </div>
    </AbsoluteFill>
    <Subs scene={2} offsetMs={7920} />
  </Frame>
);

// 3 — X-Ray, 252 Frames
const S3 = () => (
  <Frame>
    <XRayScan direction="horizontal" />
    <Subs scene={3} offsetMs={16320} />
  </Frame>
);

// 4 — Slash Wipe, 211 Frames
const S4 = () => (
  <Frame>
    <SlashWipe accent={CYAN} ink={INK} background="#08080c" theme="dark"
      sections={[
        { title: "shader", sub: "Hintergründe, die im Browser rechnen." },
        { title: "x-ray", sub: "Ein Gerät, aufgeschnitten." },
        { title: "captions", sub: "Wort für Wort auf der Timeline." },
      ]} />
    <Subs scene={4} offsetMs={23720} />
  </Frame>
);

// 5 — Spotlight, 245 Frames
const S5 = () => (
  <Frame>
    <AbsoluteFill style={{ background: "#05050a" }}>
      <SpotlightText title="Ändere die Farbe. Ändere das Tempo." eyebrow="EINE ZEILE" accent={CYAN} ink={INK} sweep={80} background="transparent" />
    </AbsoluteFill>
    <Subs scene={5} offsetMs={31880} />
  </Frame>
);

// 6 — Schluss, 146 Frames
const S6 = () => (
  <Frame>
    <ShaderMeshGradient speed={0.5} colors={["#05050a", "#12122a", "#0a3d44"]} />
    <AbsoluteFill style={{ display: "grid", placeItems: "center" }}>
      <Introducing eyebrow="VIDEO-DESIGN" name="Bibliothek" tagline="Bauen statt zusammensuchen." accent={CYAN} ink={INK} background="transparent" />
    </AbsoluteFill>
    <Subs scene={6} offsetMs={44480} />
  </Frame>
);

export const Demo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("voice.wav")} />
      <Sequence from={0} durationInFrames={237}><S1 /></Sequence>
      <Sequence from={237} durationInFrames={252}><S2 /></Sequence>
      <Sequence from={489} durationInFrames={252}><S3 /></Sequence>
      <Sequence from={741} durationInFrames={211}><S4 /></Sequence>
      <Sequence from={952} durationInFrames={245}><S5 /></Sequence>
      <Sequence from={1197} durationInFrames={200}><S6 /></Sequence>
      <div style={{ position: "absolute", bottom: 18, right: 24, fontFamily: "monospace", fontSize: 14, color: "#ffffff55" }}>{f}</div>
    </AbsoluteFill>
  );
};
