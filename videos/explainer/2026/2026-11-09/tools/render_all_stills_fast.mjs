import path from 'path';
import fs from 'fs';
import { execFileSync } from 'child_process';

// Keep heavy Remotion bundle & asset extraction temp files on D: (avoid filling C:\AppData\Local\Temp)
const localTmp = path.resolve('temp/_system/remotion-tmp');
fs.mkdirSync(localTmp, { recursive: true });
process.env.TEMP = localTmp;
process.env.TMP = localTmp;

const { bundle } = await import('../../../../pipeline/render/bundle.mjs');
const { renderStill, selectComposition } = await import('@remotion/renderer');

const PORT = 3345;
const outputDir = path.resolve('temp/2026-11-9/stills');
const bundleOutDir = path.resolve('temp/_system/remotion-bundle-preview');
fs.mkdirSync(outputDir, { recursive: true });
fs.rmSync(bundleOutDir, { recursive: true, force: true });

const frames = [
  50,    // 1. Scene 1: Claude Code Hook & Terminal
  130,   // 2. Scene 2A: Harvey Clients Found (Split)
  185,   // 3. Scene 2B: Fullscreen "hoàn toàn MIỄN PHÍ"
  270,   // 4. Scene 3A: Terminal Install & Question
  385,   // 5. Scene 3B: Ideal Customer Profile (ICP 5 cards)
  460,   // 6. Scene 4: Safari Google Maps & Pins (Split)
  600,   // 7. Scene 5A: Safari Meta Ad Library
  732,   // 8. Scene 5B: Cohort Builder (click + 4 matches)
  868,   // 9. Scene 6: Contacts Checking -> Verified List
  970,   // 10. Scene 7: Outbox & Highlighted Email
  1140,  // 11. Scene 8: Conversations & Google Calendar Booked (Split)
  1250,  // 12. Scene 9: Follow-up & 2 Days No Reply (Split)
  1390,  // 13. Scene 10A: 100% Free & GitHub Repo (no speaker)
  1482,  // 14. Scene 10B: Giant Tilted Claude Code & Codex Icons + "và Codex IDE." (no speaker)
];

try {
  console.log('Bundling project once for fast still rendering...');
  const bundleLocation = await bundle({
    entryPoint: path.resolve('./src/index.ts'),
    outDir: bundleOutDir,
    webpackOverride: (config) => config,
  });

  console.log('Selecting composition tech-explainer-2026-11-9...');
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: 'tech-explainer-2026-11-9',
    port: PORT,
  });

  const stillPaths = [];

  for (let i = 0; i < frames.length; i++) {
    const f = frames[i];
    const outFile = path.join(outputDir, `nick_style_${String(i + 1).padStart(2, '0')}_f${f}.png`);
    console.log(`Rendering frame ${f} (${i + 1}/${frames.length})...`);
    await renderStill({
      composition,
      serveUrl: bundleLocation,
      output: outFile,
      frame: f,
      port: PORT,
    });
    stillPaths.push(outFile);
  }

  console.log(`Rendered ${stillPaths.length} stills! Assembling grid...`);

  const assemblePath = path.resolve('videos/tech-explainer/2026-11-9/tools/assemble_grid.py');
  execFileSync('python', [assemblePath, ...stillPaths], { stdio: 'inherit' });
  console.log('All done!');
} finally {
  try { fs.rmSync(bundleOutDir, { recursive: true, force: true, maxRetries: 3 }); } catch {}
  try { fs.rmSync(localTmp, { recursive: true, force: true, maxRetries: 3 }); } catch {}
}
