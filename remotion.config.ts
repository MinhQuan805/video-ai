/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import fs from "fs";
import path from "path";
import { Config } from "@remotion/cli/config";
import { enableTailwind } from "@remotion/tailwind-v4";

const localTemp = path.resolve(".", ".remotion_temp");
fs.mkdirSync(localTemp, { recursive: true });
process.env.TEMP = localTemp;
process.env.TMP = localTemp;

import { preparePublicDir } from "./pipeline/render/public-dir.mjs";

Config.setPublicDir(preparePublicDir());
Config.setRspack(true);
Config.setVideoImageFormat("png"); // Lossless frame capture from Chrome to eliminate color shifts
Config.setColorSpace("bt709"); // Strict BT.709 color space tagging (matching localhost sRGB)
Config.setPixelFormat("yuv420p"); // Universal YUV 4:2:0
Config.setCrf(16); // High visual fidelity
Config.setChromiumOpenGlRenderer("angle"); // Chrome ANGLE DirectX GPU pipeline
Config.setConcurrency(2); // Crucial: avoids proxy congestion when decoding VP9 alpha video
Config.setTimeoutInMilliseconds(120000); // 120s timeout to prevent premature delayRender proxy timeout
Config.setOffthreadVideoCacheSizeInBytes(2 * 1024 * 1024 * 1024); // 2GB cache for OffthreadVideo
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);

Config.overrideBundlerConfig((current) => {
  const tailwinded = enableTailwind(current);
  return {
    ...tailwinded,
    resolve: {
      ...tailwinded.resolve,
      alias: {
        ...(tailwinded.resolve?.alias ?? {}),
        "@": path.resolve(".", "src"),
      },
    },
  };
});
