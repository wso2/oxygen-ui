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

import type {ESLint, Linter} from 'eslint';
import noDirectMuiImportsRule from './rules/no-direct-mui-imports.js';
import noDirectLucideImportsRule from './rules/no-direct-lucide-imports.js';
import iconButtonHasAccessibleNameRule from './rules/icon-button-has-accessible-name.js';
import formControlHasLabelRule from './rules/form-control-has-label.js';
import imageHasAltTextRule from './rules/image-has-alt-text.js';
import requireDataTestIdRule from './rules/require-data-testid.js';
import {accessibilityConfig} from './configs/accessibility.js';

export {OXYGEN_COMPONENT_ELEMENTS, OXYGEN_INPUT_COMPONENTS} from './configs/accessibility.js';
export {DEFAULT_TESTID_COMPONENTS} from './rules/require-data-testid.js';

// Set by esbuild from package.json, so it matches the published version.
declare const PLUGIN_VERSION: string;

const plugin: ESLint.Plugin = {
  meta: {
    name: '@wso2/eslint-plugin-oxygen-ui',
    version: PLUGIN_VERSION,
  },
  configs: {} as Record<string, Linter.Config>,
  rules: {
    'no-direct-mui-imports': noDirectMuiImportsRule,
    'no-direct-lucide-imports': noDirectLucideImportsRule,
    'icon-button-has-accessible-name': iconButtonHasAccessibleNameRule,
    'form-control-has-label': formControlHasLabelRule,
    'image-has-alt-text': imageHasAltTextRule,
    'require-data-testid': requireDataTestIdRule,
  },
};

// Recommended config
const recommendedConfig: Linter.Config = {
  plugins: {
    '@oxygen-ui': plugin,
  },
  rules: {
    '@oxygen-ui/no-direct-mui-imports': [
      'error',
      {
        suggestedPackage: '@wso2/oxygen-ui',
        allowedPackages: ['@mui/x-data-grid', '@mui/x-date-pickers'],
      },
    ],
    '@oxygen-ui/no-direct-lucide-imports': [
      'error',
      {
        suggestedPackage: '@wso2/oxygen-ui-icons-react',
      },
    ],
  },
};

// Assign configs
if (plugin.configs) {
  plugin.configs.recommended = recommendedConfig;
  // Opt-in: test ids on every interactive component that handles events
  plugin.configs.testing = {
    plugins: {
      '@oxygen-ui': plugin,
    },
    rules: {
      '@oxygen-ui/require-data-testid': 'error',
    },
  };
  plugin.configs.accessibility = {
    ...accessibilityConfig,
    plugins: {
      ...accessibilityConfig.plugins,
      '@oxygen-ui': plugin,
    },
    rules: {
      ...accessibilityConfig.rules,
      '@oxygen-ui/icon-button-has-accessible-name': 'error',
      '@oxygen-ui/form-control-has-label': 'error',
      '@oxygen-ui/image-has-alt-text': 'error',
    },
  };
}

export default plugin;
