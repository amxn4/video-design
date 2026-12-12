import { Composition } from "remotion";
import { Demo } from "./Demo";
import { A, B } from "./WarpTest";
export const Root = () => (
  <>
    <Composition id="Demo" component={Demo} durationInFrames={1400} fps={30} width={1920} height={1080} />
    <Composition id="A" component={A} durationInFrames={60} fps={30} width={1920} height={1080} />
    <Composition id="B" component={B} durationInFrames={60} fps={30} width={1920} height={1080} />
  </>
);
