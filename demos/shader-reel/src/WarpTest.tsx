import React from "react";
import { AbsoluteFill } from "remotion";
import { ShaderWarp } from "./components/remocn/shader-warp";
import { ShaderMeshGradient } from "./components/remocn/shader-mesh-gradient";
export const A = () => <AbsoluteFill><ShaderWarp colors={["#0b0b12","#1b1035","#ff2e63","#08d9d6"]} colorBack="#000" softness={0.9} distortion={0.6} swirl={0.8} shape="edge" /></AbsoluteFill>;
export const B = () => <AbsoluteFill><ShaderMeshGradient colors={["#0b0b12","#241046","#08d9d6","#ff2e63"]} /></AbsoluteFill>;
