import path from "path";
import fs from "fs";
import net from "net";
import { bundle } from "../../../../pipeline/render/bundle.mjs";
import { renderStill, selectComposition } from "@remotion/renderer";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "../../../..");

const dTmp = path.join(rootDir, ".remotion_temp");
fs.mkdirSync(dTmp, { recursive: true });
process.env.TMP = dTmp;
process.env.TEMP = dTmp;

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.listen(0, () => {
      const port = srv.address().port;
      srv.close(() => resolve(port));
    });
    srv.on("error", reject);
  });
}

async function main() {
  const freePort = await getFreePort();
  console.log(`🔌 Selected free port: ${freePort}`);

  const frames = [70, 180, 270, 340, 480, 540, 660, 720, 830, 880, 960, 1020];
  const outDir = path.join(rootDir, "temp", "2026-11-6", "stills");
  fs.mkdirSync(outDir, { recursive: true });

  console.log("🎬 Bundling Remotion project for tech-explainer-2026-11-6...");
  const bundleLocation = await bundle({
    entryPoint: path.join(rootDir, "src", "index.ts"),
    webpackOverride: (config) => ({
      ...config,
      resolve: {
        ...config.resolve,
        alias: {
          ...(config.resolve?.alias || {}),
          "@": path.join(rootDir, "src"),
        },
      },
    }),
  });

  console.log("🔍 Selecting composition tech-explainer-2026-11-6...");
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: "tech-explainer-2026-11-6",
    port: freePort,
  });

  for (const f of frames) {
    const outPath = path.join(outDir, `frame_${f}.png`);
    console.log(`📸 Rendering frame ${f}...`);
    await renderStill({
      composition,
      serveUrl: bundleLocation,
      output: outPath,
      frame: f,
      scale: 0.35,
      port: freePort,
    });
  }

  console.log("✅ All stills rendered successfully to:", outDir);
}

main().catch((err) => {
  console.error("❌ Error rendering stills:", err);
  process.exit(1);
});
