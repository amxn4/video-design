import path from "path";
import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setConcurrency(2);
Config.setChromiumOpenGlRenderer("swangle");
Config.overrideWebpackConfig((cfg) => ({
  ...cfg,
  resolve: { ...cfg.resolve, alias: { ...(cfg.resolve?.alias || {}), "@": path.resolve(process.cwd(), "src") } },
}));
