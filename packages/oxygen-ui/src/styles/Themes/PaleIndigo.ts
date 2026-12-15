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

import PaleBaseTheme from './PaleBaseTheme';
import type { TextShadePalette } from '../OxygenThemeBase';
import { createOxygenTheme } from '../../utils/createOxygenTheme';

/**
 * PaleIndigo Theme - Professional flat design with indigo color scheme
 * Features: Clean minimalist design, solid colors, no blur effects, indigo palette
 * Perfect for professional applications and tech-forward interfaces
 * 
 * Usage:
 * ```tsx
 * import { OxygenUIThemeProvider, PaleIndigoTheme } from '@wso2/oxygen-ui';
 * 
 * <OxygenUIThemeProvider theme={PaleIndigoTheme}>
 *   <App />
 * </OxygenUIThemeProvider>
 * ```
 */
/**
 * Text, state and outline colours for each palette colour, where `main` is too light or too dark
 * to reach 4.5:1 as text (WCAG 1.4.3) or 3:1 as a state or outline (WCAG 1.4.11).
 */
const PALE_INDIGO_SHADES: { light: TextShadePalette; dark: TextShadePalette } = {
  light: {
    primary: '#3F4DB5',
    secondary: '#616161',
    error: '#C62828',
    warning: '#B45309',
    info: '#3F4DB5',
    success: '#1B5E20',
  },
  dark: {
    primary: '#99A5E5',
    secondary: '#9E9E9E',
    error: '#EF5350',
    warning: '#FFA726',
    info: '#99A5E5',
    success: '#66BB6A',
  },
};

const PaleIndigoThemeConfig = {
  colorSchemes: {
    light: {
      palette: {
        TextShade: PALE_INDIGO_SHADES.light,
        primary: {
          main: '#5567d5',
          mainChannel: '85 103 213',
          light: '#7785dd',
          dark: '#3f4db5',
          contrastText: '#ffffff',
        },
        secondary: {
          main: '#757575',
          mainChannel: '117 117 117',
          light: '#9E9E9E',
          dark: '#616161',
          contrastText: '#ffffff',
        },
        background: {
          default: '#F5F5F5',
          paper: '#FFFFFF',
          acrylic: '#FFFFFF',
        },
        text: {
          primary: '#212121',
          // #757575 is 4.2:1 on the #F5F5F5 background; #616161 is 5.7:1 (WCAG 1.4.3)
          secondary: '#616161',
        },
        divider: '#E0E0E0',
        action: {
          selected: 'rgba(85, 103, 213, 0.12)',
          selectedOpacity: 0.12,
          hover: 'rgba(85, 103, 213, 0.08)',
          hoverOpacity: 0.08,
        },
        error: {
          main: '#D32F2F',
          light: '#EF5350',
          dark: '#C62828',
          contrastText: '#ffffff',
        },
        warning: {
          main: '#ED6C02',
          light: '#FF9800',
          dark: '#E65100',
          contrastText: '#000000',
        },
        info: {
          main: '#5567d5',
          light: '#7785dd',
          dark: '#3f4db5',
          contrastText: '#ffffff',
        },
        success: {
          main: '#2E7D32',
          light: '#4CAF50',
          dark: '#1B5E20',
          contrastText: '#ffffff',
        },
      },
    },
    dark: {
      palette: {
        TextShade: PALE_INDIGO_SHADES.dark,
        primary: {
          main: '#7785dd',
          mainChannel: '119 133 221',
          light: '#99a5e5',
          dark: '#5567d5',
          contrastText: '#000000',
        },
        secondary: {
          main: '#9E9E9E',
          mainChannel: '158 158 158',
          light: '#BDBDBD',
          dark: '#757575',
          contrastText: '#000000',
        },
        background: {
          default: '#121212',
          paper: '#1E1E1E',
          acrylic: '#1E1E1E',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#B0B0B0',
        },
        divider: '#424242',
        action: {
          selected: 'rgba(119, 133, 221, 0.16)',
          selectedOpacity: 0.16,
          hover: 'rgba(119, 133, 221, 0.12)',
          hoverOpacity: 0.12,
        },
        error: {
          main: '#EF5350',
          light: '#E57373',
          dark: '#E53935',
          contrastText: '#000000',
        },
        warning: {
          main: '#FFA726',
          light: '#FFB74D',
          dark: '#FB8C00',
          contrastText: '#000000',
        },
        info: {
          main: '#7785dd',
          light: '#99a5e5',
          dark: '#5567d5',
          contrastText: '#000000',
        },
        success: {
          main: '#66BB6A',
          light: '#81C784',
          dark: '#43A047',
          contrastText: '#000000',
        },
      },
    },
  },
};

export default createOxygenTheme(PaleIndigoThemeConfig, PaleBaseTheme);
