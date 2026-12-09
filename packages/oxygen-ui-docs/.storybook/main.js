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

import path, { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
  stories: [
    '../stories/**/*.stories.@(js|jsx|ts|tsx|mdx)'
  ],

  staticDirs: ['public'],

  addons: [
    getAbsolutePath("@storybook/addon-docs"),
    getAbsolutePath("@storybook/addon-links"),
    getAbsolutePath("@storybook/addon-a11y"),
    getAbsolutePath("@storybook/addon-vitest"),
  ],

  framework: {
    name: getAbsolutePath("@storybook/react-vite"),
    options: {}
  },

  typescript: {
    reactDocgen: "react-docgen-typescript"
  },

  async viteFinal(config) {
    const { mergeConfig } = await import('vite');
    const { default: svgr } = await import('vite-plugin-svgr');

    return mergeConfig(config, {
      resolve: {
        alias: {
          '@wso2/oxygen-ui': path.resolve(__dirname, '../../oxygen-ui/dist/index.js'),
          '@wso2/oxygen-ui-icons-react': path.resolve(__dirname, '../../oxygen-ui-icons-react/dist/index.js'),
          '@wso2/oxygen-ui-charts-react': path.resolve(__dirname, '../../oxygen-ui-charts-react/dist/index.js'),
        },
      },
      // `*.svg?react` imports become React components, matching the previous @svgr/webpack setup.
      plugins: [svgr({ svgrOptions: { exportType: 'default' }, include: '**/*.svg?react' })],
    });
  },

  storySorts: [
    {
      order: [
        'Welcome',
        'Getting Started',
        'How To Contribute',
        'Guides', [
          'Accessibility',
          '*',
        ],
        'App Elements', [
          'App Shell',
          'App Breadcrumbs',
          'App Switcher',
          'Header',
          'Header Breadcrumbs',
          'Footer',
          'User Menu',
          'Sidebar',
          'Page Content',
          'Page Title',
          '*',
          'useAppShell',
        ],
        'Tables',
        'Inputs',
        'Data Display',
        '*',
        'Theming', [
          '*',
          'useTheme',
          'useThemeContent',
        ],
        'Animations',
        'Templates', [
          'List Templates',
          'Dashboard',
          'Login',
          '*',
        ],
        'Utils', [
          'Icons',
          'Status Illustration',
          '*',
          'useMediaQuery',
        ],
        'MUI X',
      ],
    },
  ],
};

function getAbsolutePath(value) {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}
