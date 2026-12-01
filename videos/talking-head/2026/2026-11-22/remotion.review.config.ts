import path from 'node:path';
import { Config } from '@remotion/cli/config';

Config.setPublicDir(path.resolve('temp/2026-11-22/talking-head-1122/public'));
Config.setDefaultPremountInSeconds(0);
Config.overrideBundlerConfig((config) => ({ ...config, resolve: { ...config.resolve, alias: { ...config.resolve?.alias, '@': path.resolve('src') } } }));
