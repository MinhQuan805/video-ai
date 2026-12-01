import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import { fileURLToPath } from 'node:url';
import { bundle } from '../../../../pipeline/render/bundle.mjs';
import { renderMedia, selectComposition } from '@remotion/renderer';

const __filename = fileURLToPath(import.meta.url);
const currentDir = path.dirname(__filename);
const episodeDir = path.resolve(currentDir, '..');
const rootDir = process.cwd();
const outputDir = path.join(episodeDir, 'output');
const dTmp = path.join(rootDir, '.remotion_temp');

fs.mkdirSync(outputDir, { recursive: true });
fs.mkdirSync(dTmp, { recursive: true });
process.env.TEMP = dTmp;
process.env.TMP = dTmp;

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.listen(0, () => {
      const port = srv.address().port;
      srv.close(() => resolve(port));
    });
    srv.on('error', reject);
  });
}

async function main() {
  const freePort = await getFreePort();
  console.log(`🔌 Selected free port: ${freePort}`);

  console.log('🎬 Bundling Remotion project for tech-explainer-2026-11-5...');
  const bundleLocation = await bundle({
    entryPoint: path.join(rootDir, 'src', 'index.ts'),
    webpackOverride: (config) => ({
      ...config,
      resolve: {
        ...config.resolve,
        alias: {
          ...(config.resolve?.alias || {}),
          '@': path.join(rootDir, 'src'),
        },
      },
    }),
  });

  console.log('🔍 Selecting composition tech-explainer-2026-11-5...');
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: 'tech-explainer-2026-11-5',
    port: freePort,
  });

  const finalMp4Path = path.join(outputDir, 'final.mp4');
  console.log(`🚀 Rendering final video: ${composition.durationInFrames} frames (${(composition.durationInFrames / composition.fps).toFixed(2)}s @ ${composition.fps}fps) -> ${finalMp4Path}`);
  console.log('⚙️ Settings: codec=h264, crf=18, pixelFormat=yuv420p, colorSpace=bt709, concurrency=2 (Zero-Stutter All-Intra Transparent Matting)');

  let lastPercent = -1;
  const startTime = Date.now();

  await renderMedia({
    composition,
    serveUrl: bundleLocation,
    codec: 'h264',
    crf: 18,
    pixelFormat: 'yuv420p',
    colorSpace: 'bt709',
    port: freePort,
    concurrency: 1,
    chromiumOptions: {
      args: ['--force-color-profile=srgb'],
    },
    outputLocation: finalMp4Path,
    onProgress: ({ progress }) => {
      const percent = Math.floor(progress * 100);
      if (percent % 10 === 0 && percent !== lastPercent) {
        lastPercent = percent;
        const elapsedSec = ((Date.now() - startTime) / 1000).toFixed(1);
        console.log(`⏳ Progress: ${percent}% (${elapsedSec}s elapsed)`);
      }
    },
  });

  const totalTime = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log(`🎉 Rendering complete in ${totalTime}s! Output saved to: ${finalMp4Path}`);
}

main().catch((err) => {
  console.error('❌ Render failed:', err);
  process.exit(1);
});
