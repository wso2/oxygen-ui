/**
 * Copyright (c) 2025, WSO2 LLC. (https://www.wso2.com).
 *
 * WSO2 LLC. licenses this file to you under the Apache License,
 * Version 2.0 (the "License"); you may not use this file except
 * in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied. See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

import {readFileSync} from 'node:fs';
import {build} from 'esbuild';

const {version} = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));
const define = {PLUGIN_VERSION: JSON.stringify(version)};

await build({
  entryPoints: ['src/index.ts'],
  outfile: 'dist/index.js',
  bundle: true,
  sourcemap: true,
  format: 'esm',
  target: ['esnext'],
  platform: 'node',
  external: ['eslint', 'eslint-plugin-jsx-a11y'],
  define,
  logLevel: 'info',
});

await build({
  entryPoints: ['src/index.ts'],
  outfile: 'dist/index.cjs',
  bundle: true,
  sourcemap: true,
  format: 'cjs',
  target: ['esnext'],
  platform: 'node',
  external: ['eslint', 'eslint-plugin-jsx-a11y'],
  define,
  logLevel: 'info',
});

console.log('✅ Build completed');
