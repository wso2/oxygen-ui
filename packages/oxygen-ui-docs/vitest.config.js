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

import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vitest/config';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';

const dirname = path.dirname(fileURLToPath(import.meta.url));

// The theme and color scheme the stories render in, as keyed in .storybook/preview.jsx. One run tests
// one combination: Storybook's Vitest plugin shares its preview build between projects in a run, so a
// project per theme would leak one project's theme into another. scripts/test-a11y-matrix.js runs
// every combination.
const theme = process.env.STORYBOOK_TEST_THEME ?? 'default';
const scheme = process.env.STORYBOOK_TEST_SCHEME ?? 'light';

// Runs every story (render, play function and a11y checks) as a Vitest browser test.
// Replaces @storybook/test-runner, which Storybook 11 no longer supports.
export default defineConfig({
  test: {
    projects: [
      {
        extends: true,
        plugins: [storybookTest({ configDir: path.join(dirname, '.storybook') })],
        // Read by `initialGlobals` in .storybook/preview.jsx. The dev Storybook leaves them undefined.
        define: {
          'import.meta.env.STORYBOOK_TEST_THEME': JSON.stringify(theme),
          'import.meta.env.STORYBOOK_TEST_SCHEME': JSON.stringify(scheme),
        },
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
});
