import path from "path";
import fs from "fs";
import { bundle } from "../../../../../pipeline/render/bundle.mjs";
import { renderStill, selectComposition } from "@remotion/renderer";

const rootDir = path.resolve(".");
const dCacheDir = path.join(rootDir, "temp", "_system", "temp");
fs.mkdirSync(dCacheDir, { recursive: true });
process.env.TEMP = dCacheDir;
process.env.TMP = dCacheDir;

async function main() {
  const compId = "b-roll-2026-11-19";
  const frames = [50, 250, 370, 445, 530, 620, 695, 910, 1150, 1370];
  const outDir = path.join(rootDir, "temp", "2026-11-19", "b-roll", "stills");
  fs.mkdirSync(outDir, { recursive: true });

  console.log(`Bundling composition "${compId}"...`);
  const bundleLocation = await bundle({
    entryPoint: path.join(rootDir, "src", "index.ts"),
    webpackOverride: (current) => ({
      ...current,
      resolve: {
        ...current.resolve,
        alias: {
          ...(current.resolve?.alias ?? {}),
          "@": path.resolve(rootDir, "src"),
        },
      },
    }),
  });

  console.log(`Selecting composition "${compId}"...`);
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: compId,
    port: 3088,
    timeoutInMilliseconds: 120000,
  });

  for (const frame of frames) {
    const outFile = path.join(outDir, `${frame}.png`);
    console.log(`Rendering frame ${frame}...`);
    await renderStill({
      composition,
      serveUrl: bundleLocation,
      output: outFile,
      frame,
      port: 3088,
      timeoutInMilliseconds: 120000,
      chromiumOptions: {
        gl: "angle",
      },
    });
    console.log(`Rendered frame ${frame}`);
  }
  console.log("All stills rendered successfully!");
}

main().catch((err) => {
  console.error("Error:", err);
  process.exit(1);
});
