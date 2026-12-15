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

import type {ESLint, Linter} from 'eslint';
// @ts-expect-error eslint-plugin-jsx-a11y ships no type declarations.
import jsxA11y from 'eslint-plugin-jsx-a11y';

/**
 * Oxygen UI components and the native element each one renders. jsx-a11y
 * checks a mapped component as if it were that element, so an `<IconButton>`
 * with no name is caught the same way as an empty `<button>`.
 *
 * Only components whose rendered element is fixed are listed: mapping
 * TextField to `input`, for example, would report its `label` prop as missing.
 */
export const OXYGEN_COMPONENT_ELEMENTS: Record<string, string> = {
  Button: 'button',
  Fab: 'button',
  IconButton: 'button',
  ListItemButton: 'button',
  ToggleButton: 'button',
  Link: 'a',
};

/** Oxygen UI components that render a form input. */
export const OXYGEN_INPUT_COMPONENTS = [
  'Autocomplete',
  'Checkbox',
  'Input',
  'InputBase',
  'NativeSelect',
  'OutlinedInput',
  'Radio',
  'SearchBar',
  'Select',
  'Slider',
  'Switch',
  'TextField',
];

const jsxA11yPlugin = jsxA11y as ESLint.Plugin & {
  flatConfigs: {recommended: Linter.Config};
};

/**
 * WCAG 2.1 checks that can be made from source: jsx-a11y's recommended rules,
 * run over Oxygen UI components, plus a required accessible name on every
 * interactive control (WCAG 4.1.2).
 *
 * Static analysis cannot check colour contrast, focus order or rendered
 * names; run the axe-based story or page tests for those.
 */
export const accessibilityConfig: Linter.Config = {
  ...jsxA11yPlugin.flatConfigs.recommended,
  settings: {
    'jsx-a11y': {
      components: OXYGEN_COMPONENT_ELEMENTS,
      polymorphicPropName: 'component',
    },
  },
  rules: {
    ...jsxA11yPlugin.flatConfigs.recommended.rules,
    // Components such as UserMenu.Header take `role` for the user's role, not an ARIA role.
    'jsx-a11y/aria-role': ['error', {ignoreNonDOM: true}],
    'jsx-a11y/anchor-is-valid': [
      'error',
      {
        // Router links such as <Link component={RouterLink} to="/apps"> take `to`, not `href`.
        specialLink: ['to'],
        aspects: ['noHref', 'invalidHref', 'preferButton'],
      },
    ],
    'jsx-a11y/label-has-associated-control': [
      'error',
      {
        // Oxygen UI inputs, so <label><Checkbox /> Remember me</label> counts as labelled
        controlComponents: OXYGEN_INPUT_COMPONENTS,
        depth: 3,
      },
    ],
    'jsx-a11y/control-has-associated-label': [
      'error',
      {
        // Text in a child element, such as <Typography>, also names a control.
        depth: 3,
      },
    ],
  },
};
