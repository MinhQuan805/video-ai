import { bundle as remotionBundle } from '@remotion/bundler';
import { preparePublicDir } from './public-dir.mjs';

export const bundle = (options) => remotionBundle({
  ...options,
  publicDir: options.publicDir ?? preparePublicDir(),
});
