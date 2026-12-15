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

import DefaultTheme from './DefaultTheme';
import { createOxygenTheme } from '../../utils/createOxygenTheme';
import type { OxygenTheme } from '../OxygenThemeBase';

/**
 * Colours of the High Contrast theme. Every text colour is at least 7:1 on its surface (WCAG AAA),
 * and borders are at least 3:1. The brand orange stays, in the shades that reach those ratios:
 * Ember (8.7:1) on white and Flare (7.5:1) on black.
 */
const Colors = {
  black: '#000000',
  white: '#FFFFFF',
  // Orange: Ember for light surfaces, Flare for dark ones
  ember: '#8F2400',
  emberDark: '#6B1B00',
  flare: '#FF6E33',
  flareLight: '#FF8F66',
  signal: '#FF4600',
  midnightInk: '#0B1633',
  void: '#07080C',
  // Greys: 10.9:1 and 7:1 on white; 15.9:1, 11.2:1 and 8.6:1 on black
  grey900: '#3D3D3D',
  grey700: '#595959',
  grey200: '#E0E0E0',
  grey300: '#BDBDBD',
  grey400: '#A6A6A6',
  grey800: '#333333',
  // Status colours at 7:1 or more on their surface
  successLight: '#166534',
  errorLight: '#8C1D18',
  warningLight: '#6B4600',
  successDark: '#4ADE80',
  errorDark: '#FF7A7F',
  warningDark: '#FCD34D',
};

const HighContrastColorSchemes = {
  light: {
    palette: {
      primary: { main: Colors.ember, dark: Colors.emberDark, contrastText: Colors.white },
      secondary: { main: Colors.midnightInk, contrastText: Colors.white },
      accent: { main: Colors.ember, light: Colors.ember, dark: Colors.emberDark, contrastText: Colors.white },
      // The `gradient` Button colour builds its fills, outlines and label text from these three stops,
      // animated ones included. One colour for all three makes every one of them flat, at 7:1 or more.
      gradient: { main: Colors.ember, start: Colors.ember, end: Colors.ember, contrastText: Colors.white },
      // Solid surfaces: no see-through panels, so text keeps its contrast whatever is behind it
      background: { default: Colors.white, paper: Colors.white, acrylic: Colors.white },
      text: { primary: Colors.black, secondary: Colors.grey900 },
      divider: Colors.grey700,
      // MUI's default for icons and unselected toggles is a 4.6:1 grey
      action: { active: Colors.grey900 },
      info: { main: Colors.midnightInk, contrastText: Colors.white },
      success: { main: Colors.successLight, contrastText: Colors.white },
      warning: { main: Colors.warningLight, contrastText: Colors.white },
      error: { main: Colors.errorLight, contrastText: Colors.white },
      Avatar: { defaultBg: Colors.grey200 },
      Button: {
        outlinedColor: Colors.ember,
        textHoverColor: Colors.emberDark,
        containedSecondaryHoverBg: Colors.void,
        containedSecondaryHoverColor: Colors.white,
        containedSecondaryActiveColor: Colors.white,
        disabledBg: Colors.grey200,
        disabledColor: Colors.grey700,
        focusRing: Colors.black,
      },
      Breadcrumbs: { linkColor: Colors.grey900, linkHoverColor: Colors.ember, separatorColor: Colors.grey900 },
      Link: {
        hoverColor: Colors.ember,
        primaryColor: Colors.ember,
        secondaryColor: Colors.midnightInk,
        successColor: Colors.successLight,
        errorColor: Colors.errorLight,
        warningColor: Colors.warningLight,
        infoColor: Colors.midnightInk,
      },
      Alert: {
        infoColor: Colors.black,
        infoIconColor: Colors.black,
        infoStandardBg: Colors.white,
        successColor: Colors.successLight,
        successStandardBg: Colors.white,
        warningColor: Colors.warningLight,
        warningStandardBg: Colors.white,
        warningFilledColor: Colors.white,
        errorColor: Colors.errorLight,
        errorStandardBg: Colors.white,
      },
    },
  },
  dark: {
    palette: {
      primary: { main: Colors.flare, dark: Colors.signal, contrastText: Colors.black },
      secondary: { main: Colors.white, contrastText: Colors.black },
      accent: { main: Colors.flare, light: Colors.flareLight, dark: Colors.signal, contrastText: Colors.black },
      gradient: { main: Colors.flare, start: Colors.flare, end: Colors.flare, contrastText: Colors.black },
      background: { default: Colors.black, paper: Colors.black, acrylic: Colors.black },
      text: { primary: Colors.white, secondary: Colors.grey200 },
      divider: Colors.grey400,
      action: { active: Colors.grey200 },
      info: { main: Colors.white, contrastText: Colors.black },
      success: { main: Colors.successDark, contrastText: Colors.black },
      warning: { main: Colors.warningDark, contrastText: Colors.black },
      error: { main: Colors.errorDark, contrastText: Colors.black },
      Avatar: { defaultBg: Colors.grey800 },
      Button: {
        outlinedColor: Colors.flare,
        textHoverColor: Colors.flareLight,
        containedSecondaryHoverBg: Colors.grey200,
        containedSecondaryHoverColor: Colors.black,
        containedSecondaryActiveColor: Colors.black,
        disabledBg: Colors.grey800,
        disabledColor: Colors.grey300,
        focusRing: Colors.white,
      },
      Breadcrumbs: { linkColor: Colors.grey200, linkHoverColor: Colors.flare, separatorColor: Colors.grey300 },
      Link: {
        hoverColor: Colors.flare,
        primaryColor: Colors.flare,
        secondaryColor: Colors.white,
        successColor: Colors.successDark,
        errorColor: Colors.errorDark,
        warningColor: Colors.warningDark,
        infoColor: Colors.white,
      },
      Alert: {
        infoColor: Colors.white,
        infoIconColor: Colors.white,
        infoStandardBg: Colors.black,
        infoFilledBg: Colors.white,
        infoFilledColor: Colors.black,
        successColor: Colors.successDark,
        successStandardBg: Colors.black,
        successFilledBg: Colors.successDark,
        successFilledColor: Colors.black,
        warningColor: Colors.warningDark,
        warningStandardBg: Colors.black,
        warningFilledBg: Colors.warningDark,
        warningFilledColor: Colors.black,
        errorColor: Colors.errorDark,
        errorStandardBg: Colors.black,
        errorFilledBg: Colors.errorDark,
        errorFilledColor: Colors.black,
      },
    },
  },
};

type StyleOverride = (props: { theme: OxygenTheme }) => Record<string, unknown> & { variants?: unknown[] };
// The default theme's own overrides, so this theme can add to them instead of replacing them
const defaultOverride = (component: string, slot: string): StyleOverride =>
  ((DefaultTheme.components as Record<string, { styleOverrides?: Record<string, unknown> }> | undefined)?.[component]
    ?.styleOverrides?.[slot] as StyleOverride | undefined) ??
  (() => ({}));
const defaultLinkRoot = defaultOverride('MuiLink', 'root');

// Letter and icon avatars on the primary tint. The default theme colours the letter orange, which is
// under 7:1 on the tint in dark mode, so the letter here is the text colour.
const tintedAvatar = ({ theme }: { theme: OxygenTheme }) => ({
  backgroundColor: `color-mix(in srgb, ${theme.vars.palette.primary.main} 12%, transparent)`,
  color: theme.vars.palette.text.primary,
});
const defaultButtonRoot = defaultOverride('MuiButton', 'root');
const defaultButtonVariants =
  ((DefaultTheme.components as Record<string, { variants?: unknown[] }> | undefined)?.MuiButton?.variants ?? []);

// Fills for a button's hover, focus and press. The default theme uses fixed brand colours there, some under
// 7:1 against their label (white on Flare is 2.8:1), so here each state is a fill and label pair at 7:1 or
// more: Ember (8.7:1) and dark Ember (11.8:1) with white in light mode, Flare (7.5:1) and light Flare
// (9.4:1) with black in dark mode.
const filled = (theme: OxygenTheme) => ({
  borderColor: Colors.ember,
  backgroundColor: Colors.ember,
  color: Colors.white,
  ...theme.applyStyles('dark', { borderColor: Colors.flare, backgroundColor: Colors.flare, color: Colors.black }),
});
const pressed = (theme: OxygenTheme) => ({
  borderColor: Colors.emberDark,
  backgroundColor: Colors.emberDark,
  color: Colors.white,
  ...theme.applyStyles('dark', { borderColor: Colors.flareLight, backgroundColor: Colors.flareLight, color: Colors.black }),
});

// After the default theme's variants, so these win for the same variant and colour
const buttonStateVariants = [
  {
    props: { variant: 'contained', color: 'primary' },
    style: ({ theme }: { theme: OxygenTheme }) => ({
      '&:hover, &.Mui-focusVisible, &:active': filled(theme),
    }),
  },
  ...(['primary', 'accent'] as const).map((color) => ({
    props: { variant: 'outlined', color },
    style: ({ theme }: { theme: OxygenTheme }) => ({
      '&:hover, &.Mui-focusVisible': filled(theme),
      '&:active': pressed(theme),
    }),
  })),
  {
    props: { variant: 'subtle' },
    style: ({ theme }: { theme: OxygenTheme }) => ({
      ...filled(theme),
      '&:hover, &.Mui-focusVisible, &:active': pressed(theme),
    }),
  },
];

/**
 * High Contrast Theme - the default theme, made for accessibility. It keeps the default theme's type,
 * shapes and components, and changes what helps people with low vision or colour blindness:
 * - text at 7:1 or more and borders at 3:1 or more (WCAG AAA), on solid white or black surfaces
 * - links underlined at all times, a little thicker, so they never depend on colour alone
 * - black or white focus rings on buttons
 * - no movement on hover or press
 *
 * Usage:
 * ```tsx
 * import { OxygenUIThemeProvider, HighContrastTheme } from '@wso2/oxygen-ui';
 *
 * <OxygenUIThemeProvider theme={HighContrastTheme}>
 *   <App />
 * </OxygenUIThemeProvider>
 * ```
 */
const HighContrastThemeConfig = {
  colorSchemes: HighContrastColorSchemes,
  components: {
    // Field borders keep the theme's strong divider (7:1 on white, 8.6:1 on black), above the
    // default theme's 3:1 field border
    MuiOutlinedInput: {
      styleOverrides: {
        notchedOutline: ({ theme }: { theme: OxygenTheme }) => ({
          borderWidth: 1,
          borderColor: theme.vars.palette.divider,
        }),
      },
    },
    MuiLink: {
      styleOverrides: {
        root: (props: { theme: OxygenTheme }) => {
          const base = defaultLinkRoot(props);
          return {
            ...base,
            textDecorationThickness: '2px',
            textUnderlineOffset: '3px',
            variants: [
              ...(base.variants ?? []),
              // The default theme removes the underline on hover; here it stays, so the link is
              // still marked as one without its colour
              {
                props: { underline: 'always' },
                style: { '&:hover': { textDecoration: 'underline' } },
              },
            ],
          };
        },
      },
    },
    MuiPageTitle: {
      styleOverrides: {
        avatar: tintedAvatar,
      },
    },
    MuiUserMenu: {
      styleOverrides: {
        avatar: tintedAvatar,
        headerAvatar: tintedAvatar,
      },
    },
    MuiButton: {
      styleOverrides: {
        root: (props: { theme: OxygenTheme }) => ({
          ...defaultButtonRoot(props),
          // No lift on hover or press: movement can distract, and the colour change already shows the state
          '&&, &&:hover, &&:active': {
            transform: 'none',
          },
        }),
      },
      // A theme's own variants replace its base's, so the default theme's come first
      variants: [...defaultButtonVariants, ...buttonStateVariants],
    },
  },
};

const HighContrastTheme = createOxygenTheme(HighContrastThemeConfig, DefaultTheme);

// No gradients: a flat colour keeps the contrast the same across the whole surface
Object.assign(HighContrastTheme, {
  gradient: {
    primary: 'none',
  },
});

if (HighContrastTheme.vars) {
  Object.assign(HighContrastTheme.vars, {
    gradient: {
      primary: 'none',
    },
  });
}

export default HighContrastTheme;
