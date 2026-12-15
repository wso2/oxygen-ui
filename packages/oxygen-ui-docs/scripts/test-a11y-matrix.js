/**
 * Copyright (c) 2026, WSO2 LLC. (https://www.wso2.com).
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

/**
 * Runs the story tests, with their accessibility checks, once for every theme Oxygen UI ships in
 * light and dark mode, and fails if any combination fails.
 *
 * Each combination is its own Vitest run (see vitest.config.js for why). Arguments are passed to
 * Vitest, so `node scripts/test-a11y-matrix.js stories/Inputs` tests one folder in every theme.
 * Set A11Y_THEMES or A11Y_SCHEMES (comma-separated) to test fewer combinations.
 */
import { spawnSync } from 'child_process';

const THEMES = (process.env.A11Y_THEMES ?? 'default,classic,highContrast,paleGray,paleIndigo').split(',');
const SCHEMES = (process.env.A11Y_SCHEMES ?? 'light,dark').split(',');
const vitestArgs = process.argv.slice(2);

const results = [];

for (const theme of THEMES) {
  for (const scheme of SCHEMES) {
    const label = `${theme} / ${scheme}`;
    console.log(`\n♿ Story tests: ${label}\n`);
    const run = spawnSync('npx', ['vitest', 'run', '--project', 'storybook', ...vitestArgs], {
      stdio: 'inherit',
      env: { ...process.env, STORYBOOK_TEST_THEME: theme, STORYBOOK_TEST_SCHEME: scheme },
    });
    results.push({ label, ok: run.status === 0 });
  }
}

console.log('\n♿ Story tests by theme and color scheme\n');
for (const { label, ok } of results) {
  console.log(`  ${ok ? '✓' : '✗'} ${label}`);
}

const failed = results.filter(({ ok }) => !ok);
if (failed.length > 0) {
  console.error(`\n${failed.length} of ${results.length} combinations failed.`);
  process.exit(1);
}
