// Compile only; never starts a renderer, browser or video export.
import { bundle } from '@remotion/bundler';
import { copyFileSync, existsSync, linkSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const project = fileURLToPath(new URL('..', import.meta.url));
const root = path.resolve(project, '../../../..');
const base = path.join(root, 'temp', '2026-11-24', 'talking-head-1124');
const publicDir = path.join(base, 'public');
const outDir = path.join(base, 'bundle');
const route = path.join(publicDir, 'talking-head', '2026-11-24');

for (const [input, output] of [
  ...['Hook 1.mp4', 'Hook 2.mp4', 'Body.mp4'].map((name) => [path.join(project, name), path.join(route, 'raw', name)]),
  [path.join(root, 'fonts', 'Inter.ttf'), path.join(route, 'fonts', 'Inter.ttf')],
  [path.join(root, 'fonts', 'Montserrat.ttf'), path.join(route, 'fonts', 'Montserrat.ttf')],
  [path.join(root, 'public', 'background', 'white-gradient-background.jpg'), path.join(publicDir, 'background', 'white-gradient-background.jpg')],
  [path.join(root, 'videos', 'b-roll', '2026', '2026-11-17', 'render-assets', 'working-2.mp4'), path.join(publicDir, 'videos', 'b-roll', '2026-11-19', 'working-2.mp4')],
]) {
  mkdirSync(path.dirname(output), { recursive: true });
  if (!existsSync(output)) {
    try {
      linkSync(input, output);
    } catch {
      copyFileSync(input, output);
    }
  }
}

const started = Date.now();
await bundle({
  entryPoint: path.join(project, 'src', 'entry.tsx'),
  publicDir,
  outDir,
  webpackOverride: (config) => ({
    ...config,
    resolve: {
      ...config.resolve,
      alias: { ...config.resolve?.alias, '@': path.join(root, 'src') },
    },
  }),
});

mkdirSync(path.join(project, 'qa'), { recursive: true });
const evidence = {
  status: 'pass',
  method: 'Remotion bundler compilation; no browser or renderer',
  entryPoint: 'src/entry.tsx',
  bundle: outDir,
  publicDir,
  elapsedMs: Date.now() - started,
};
writeFileSync(path.join(project, 'qa', 'bundle.json'), JSON.stringify(evidence, null, 2));
console.log('BUNDLE_PASS', outDir);
