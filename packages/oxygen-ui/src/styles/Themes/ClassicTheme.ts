/**
 * Copyright (c) 2025-2026, WSO2 LLC. (https://www.wso2.com).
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

import type { Shadows, Theme } from '@mui/material/styles';
import OxygenThemeBase, { type TextShadePalette } from '../OxygenThemeBase';
import { createOxygenTheme } from '../../utils/createOxygenTheme';

/**
 * Classic Theme - MUI default theme with custom orange primary color
 * Features: Orange primary (#ff7300), all other MUI defaults preserved
 *
 * Contrast (WCAG 2.1 AA): the orange and MUI's status colors stay as fills, with black text where
 * white falls short. Where a color is drawn as text (4.5:1) or as a control's state or focused border
 * (3:1), the theme draws it in the darker shade from `TEXT_SHADES` below. `dark` stays light enough
 * for black text, since contained buttons fill with it on hover.
 */

/** Text, state and outline colours for each palette colour, where `main` is too light on light surfaces. */
const TEXT_SHADES: { light: TextShadePalette; dark: TextShadePalette } = {
  light: {
    // 5:1 on #fafafa; #ff7300 is 2.6:1
    primary: '#b25000',
    // MUI's #757575 is 4.4:1 on #fafafa
    secondary: '#515151',
    error: '#c62828',
    // 4.8:1 on #fafafa
    warning: '#b45309',
    info: '#01579b',
    success: '#1b5e20',
  },
  dark: {
    primary: '#ff7300',
    // MUI's #757575 is 4:1 on #121212
    secondary: '#919191',
    error: '#f44336',
    warning: '#ffa726',
    info: '#29b6f6',
    success: '#66bb6a',
  },
};

/**
 * The theme's shade of a palette colour, from the `TextShade` tokens: a CSS variable that follows the
 * active colour scheme, so a product's own `sx` colour still wins. Undefined (MUI's colour) for others.
 */
const shade = (theme: Theme, color: unknown): string | undefined =>
  typeof color === 'string' ? (theme.vars || theme).palette.TextShade?.[color as keyof TextShadePalette] : undefined;

export default createOxygenTheme({
  shadows: Array(25).fill('none') as Shadows,
  colorSchemes: {
    light: {
      palette: {
        TextShade: TEXT_SHADES.light,
        // Black on #ff7300 is 7.7:1 (white is 2.7:1)
        primary: { main: '#ff7300', dark: '#e06500', contrastText: '#000000' },
        // Black on #ed6c02 is 6:1
        warning: { contrastText: '#000000' },
        // White on MUI's #0288d1 is 3.9:1, and black 87% is 4.2:1, so the fill is one step darker
        info: { main: '#0277bd', dark: '#01579b', contrastText: '#ffffff' },
        // Letter avatars: MUI's #bdbdbd fill is 1.8:1 under the page-colored letters
        Avatar: { defaultBg: '#616161' },
      },
    },
    dark: {
      palette: {
        TextShade: TEXT_SHADES.dark,
        primary: { main: '#ff7300', dark: '#e06500', contrastText: '#000000' },
        // White on #f44336 is 3.7:1, so the fill takes black (5.7:1), and its hover shade stays light
        // enough for black. `main` stays: MUI draws error text (helper text, labels) in it.
        error: { dark: '#e53935', contrastText: '#000000' },
        warning: { contrastText: '#000000' },
        info: { contrastText: '#000000' },
        success: { contrastText: '#000000' },
        // MUI's #757575 fill is 3.9:1 under the page-colored letters
        Avatar: { defaultBg: '#bdbdbd' },
      },
    },
  },
  // Where MUI draws a palette colour as text (4.5:1, WCAG 1.4.3) or as a control's state or focused
  // outline (3:1, WCAG 1.4.11), it is drawn in the colour's `TEXT_SHADES` shade.
  components: {
    MuiButton: {
      styleOverrides: {
        text: ({ theme, ownerState }) => ({ color: shade(theme, ownerState.color) }),
        outlined: ({ theme, ownerState }) => ({ color: shade(theme, ownerState.color) }),
      },
    },
    MuiLink: {
      styleOverrides: {
        root: ({ theme, ownerState }) => ({ color: shade(theme, ownerState.color ?? 'primary') }),
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: ({ theme, ownerState }) => ({ color: shade(theme, ownerState.color) }),
      },
    },
    MuiChip: {
      styleOverrides: {
        outlined: ({ theme, ownerState }) => ({ color: shade(theme, ownerState.color) }),
      },
    },
    // Not `root`: the base theme styles the tab root, and this override would replace it
    MuiTab: {
      styleOverrides: {
        textColorPrimary: ({ theme }) => ({ '&.Mui-selected': { color: shade(theme, 'primary') } }),
        textColorSecondary: ({ theme }) => ({ '&.Mui-selected': { color: shade(theme, 'secondary') } }),
      },
    },
    MuiBottomNavigationAction: {
      styleOverrides: {
        root: ({ theme }) => ({ '&.Mui-selected': { color: shade(theme, 'primary') } }),
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: ({ theme, ownerState }) => ({
          // MUI's 54% black (`action.active`) is below 4.5:1 on grey backgrounds such as #f5f5f5
          color: (theme.vars || theme).palette.text.secondary,
          '&.Mui-selected': { color: shade(theme, ownerState.color) },
        }),
      },
    },
    MuiFormLabel: {
      styleOverrides: {
        root: ({ theme, ownerState }) => ({
          '&.Mui-focused:not(.Mui-error)': { color: shade(theme, ownerState.color ?? 'primary') },
        }),
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: ({ theme, ownerState }) => ({
          '&.Mui-checked, &.MuiCheckbox-indeterminate': { color: shade(theme, ownerState.color ?? 'primary') },
        }),
      },
    },
    MuiRadio: {
      styleOverrides: {
        root: ({ theme, ownerState }) => ({ '&.Mui-checked': { color: shade(theme, ownerState.color ?? 'primary') } }),
      },
    },
    MuiSwitch: {
      styleOverrides: {
        switchBase: ({ theme, ownerState }) => ({
          '&.Mui-checked': { color: shade(theme, ownerState.color ?? 'primary') },
        }),
      },
    },
    MuiSlider: {
      styleOverrides: {
        root: ({ theme, ownerState }) => ({ color: shade(theme, ownerState.color ?? 'primary') }),
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ theme, ownerState }) => ({
          '&.Mui-focused:not(.Mui-error) .MuiOutlinedInput-notchedOutline': {
            borderColor: shade(theme, ownerState.color ?? 'primary'),
          },
        }),
        // The field's only outline: 3:1 against the surface (WCAG 1.4.11), where MUI's 23% black is 1.7:1
        notchedOutline: ({ theme }) => ({
          borderColor: `rgba(${(theme.vars || theme).palette.common.onBackgroundChannel} / 0.46)`,
        }),
      },
    },
  },
}, OxygenThemeBase);
