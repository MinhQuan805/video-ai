import { copyFileSync, linkSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, existsSync } from 'node:fs';
import path from 'node:path';

/** Locate repository root by walking up from cwd until asset-routes.json is found (works in both ESM and esbuild CJS). */
function resolveRepoRoot() {
  let current = path.resolve(process.cwd());
  while (true) {
    if (existsSync(path.join(current, 'pipeline', 'render', 'asset-routes.json'))) {
      return current;
    }
    const parent = path.dirname(current);
    if (parent === current) {
      return process.cwd();
    }
    current = parent;
  }
}

const root = resolveRepoRoot();
const routes = JSON.parse(
  readFileSync(path.join(root, 'pipeline', 'render', 'asset-routes.json'), 'utf8')
);

function stageDirectory(source, target) {
  if (!existsSync(source)) return;
  mkdirSync(target, { recursive: true });
  for (const entry of readdirSync(source, { withFileTypes: true })) {
    const input = path.join(source, entry.name);
    const output = path.join(target, entry.name);
    if (entry.isDirectory()) {
      stageDirectory(input, output);
    } else if (entry.isFile()) {
      if (existsSync(output)) continue;
      try {
        linkSync(input, output);
      } catch (error) {
        if (!['EXDEV', 'EPERM', 'EACCES', 'ENOTSUP', 'EMLINK'].includes(error.code)) throw error;
        copyFileSync(input, output);
      }
    }
  }
}

export function preparePublicDir() {
  const cache = path.join(root, 'temp', '_system', 'remotion');
  mkdirSync(cache, { recursive: true });
  const staging = mkdtempSync(path.join(cache, 'public-'));
  process.once('exit', () => rmSync(staging, { recursive: true, force: true, maxRetries: 2 }));
  stageDirectory(path.join(root, 'public'), staging);
  for (const [url, directory] of Object.entries(routes)) {
    stageDirectory(path.join(root, directory), path.join(staging, url));
  }
  return staging;
}
