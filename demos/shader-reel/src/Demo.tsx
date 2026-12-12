import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { ShaderSwirl } from "./components/remocn/shader-swirl";
import { ShaderMeshGradient } from "./components/remocn/shader-mesh-gradient";
import { SoftBlurIn } from "./components/remocn/soft-blur-in";
import { RGBGlitchText } from "./components/remocn/rgb-glitch-text";
import { XRayScan } from "./components/remocn/x-ray-scan";
import { SlashWipe } from "./components/remocn/slash-wipe";

const INK = "#f4f1ea";

const Scene1 = () => (
  <AbsoluteFill>
    <ShaderSwirl speed={1.4} colors={["#00f5d4", "#9b5de5", "#f15bb5"]} colorBack="#06001a" bandCount={5} twist={0.35} softness={0.55} />
    <AbsoluteFill style={{ display: "grid", placeItems: "center" }}>
      <SoftBlurIn text="VIDEO ALS CODE" fontSize={96} color={INK} fontWeight={700} blur={16} />
    </AbsoluteFill>
  </AbsoluteFill>
);

const Scene2 = () => (
  <AbsoluteFill style={{ background: "#0a0a0f" }}>
    <ShaderMeshGradient speed={0.9} colors={["#08080f", "#20103c", "#08d9d6", "#ff2e63"]} />
    <AbsoluteFill style={{ display: "grid", placeItems: "center", textShadow: "0 6px 40px #000c" }}>
      <RGBGlitchText text="KEIN FOOTAGE" fontSize={110} color={INK} intensity={1.2} glitchAt={18} glitchDuration={14} seed="demo-a" />
    </AbsoluteFill>
  </AbsoluteFill>
);

const Scene3 = () => (
  <AbsoluteFill style={{ background: "#111" }}>
    <XRayScan direction="horizontal" />
    <AbsoluteFill style={{ alignItems: "flex-start", justifyContent: "flex-end", padding: 72 }}>
      <div style={{ fontFamily: "ui-monospace, monospace", fontSize: 22, color: "#08d9d6", letterSpacing: 3 }}>
        940 KOMPONENTEN / 0 SEKUNDEN FOOTAGE
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);

const Scene4 = () => (
  <AbsoluteFill>
    <SlashWipe
      accent="#08d9d6"
      ink={INK}
      background="#08080c"
      theme="dark"
      sections={[
        { title: "shader", sub: "Hintergruende, die im Browser rechnen." },
        { title: "glitch", sub: "Schnitte, die sitzen." },
        { title: "x-ray", sub: "Ein Geraet, aufgeschnitten." },
      ]}
    />
  </AbsoluteFill>
);

export const Demo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Sequence from={0} durationInFrames={60}><Scene1 /></Sequence>
      <Sequence from={60} durationInFrames={55}><Scene2 /></Sequence>
      <Sequence from={115} durationInFrames={45}><Scene3 /></Sequence>
      <Sequence from={160} durationInFrames={50}><Scene4 /></Sequence>
      <div style={{ position: "absolute", bottom: 20, right: 28, fontFamily: "monospace", fontSize: 16, color: "#fff8", }}>
        frame {f}
      </div>
    </AbsoluteFill>
  );
};
