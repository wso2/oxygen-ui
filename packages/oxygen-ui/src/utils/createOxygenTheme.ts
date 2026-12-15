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

import { deepmerge } from '@mui/utils';
import { extendTheme, type Theme, type ThemeOptions } from '@mui/material/styles';
import OxygenThemeBase, { type OxygenTheme } from '../styles/OxygenThemeBase';
import { omitDerivedThemeValues, rememberExplicitThemeValues } from './omitDerivedThemeValues';

/**
 * Creates an Oxygen UI theme by extending a base theme with custom configuration.
 * 
 * This utility function simplifies theme creation by handling the theme extension
 * logic and ensuring proper TypeScript typing. It extends OxygenThemeBase by default,
 * but allows specifying a different base theme if needed.
 * 
 * @param config - Partial theme configuration to merge with the base theme
 * @param baseTheme - Optional base theme to extend from. Defaults to OxygenThemeBase
 * @returns A fully configured OxygenTheme
 * 
 * @example
 * ```typescript
 * // Create a theme extending OxygenThemeBase
 * const MyTheme = createOxygenTheme({
 *   colorSchemes: {
 *     light: {
 *       palette: {
 *         primary: { main: '#ff0000' }
 *       }
 *     }
 *   }
 * });
 * 
 * // Create a theme extending ClassicTheme
 * const MyCustomTheme = createOxygenTheme({
 *   components: {
 *     MuiButton: {
 *       styleOverrides: {
 *         root: { borderRadius: 8 }
 *       }
 *     }
 *   }
 * }, ClassicTheme);
 * ```
 */
type Palette = Record<string, unknown>;
type ColorSchemes = Record<string, { palette?: Palette } & Record<string, unknown>>;

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/**
 * The palette values each theme was given, per colour scheme, as opposed to the ones MUI filled in. A
 * theme built on it keeps these under MUI's component keys, where it drops what MUI filled in.
 */
const explicitPalettes = new WeakMap<Theme, Record<string, Palette>>();

/** The palette values MUI fills in itself for a colour scheme, such as the `Alert` and `Slider` tints. */
const muiDerivedPalettes: Record<string, Palette> = {};
const muiDerivedPalette = (scheme: string): Palette => {
  if (!muiDerivedPalettes[scheme]) {
    const built = extendTheme({ colorSchemes: { [scheme]: true } }).colorSchemes as ColorSchemes;
    muiDerivedPalettes[scheme] = built[scheme]?.palette ?? {};
  }
  return muiDerivedPalettes[scheme];
};

/**
 * Builds the palettes of `config` on top of the base theme's, so the values MUI works out from a
 * palette's colours are worked out from the new colours.
 *
 * The base theme is already built, and extendTheme keeps values that are present. Merging a new
 * colour over the base would keep the values worked out from the base colour: its light and dark
 * shades, its colour channel (used in `rgba(var(--…-mainChannel) / 0.12)`), and MUI's component
 * tints such as `Alert` and `Slider`. So, per colour scheme, the base palette loses the values MUI
 * works out from a colour the config changes, and the config's colours are built over the rest:
 * - a colour the config does not set keeps the base's values
 * - a colour the config sets in part keeps the base's other fields, so `{ primary: { dark } }` keeps
 *   the base `primary.main`; its channels are worked out again, and so are its `light`, `dark` and
 *   `contrastText` when the config sets a new `main`
 * - under MUI's component keys, such as `Alert`, the values MUI filled in are worked out again, and the
 *   ones a base theme set itself stay, such as the default theme's `Alert.successColor` and
 *   `Button.focusRing`
 * A config with no colour scheme to build is returned as it is, so the base's schemes stay.
 */
function buildColorSchemes(
  config: Record<string, unknown>,
  baseTheme: Theme
): { config: Record<string, unknown>; explicit: Record<string, Palette> } {
  const baseExplicit = explicitPalettes.get(baseTheme) ?? {};
  const schemes = config.colorSchemes as ColorSchemes | undefined;
  if (!isObject(schemes)) {
    return { config, explicit: baseExplicit };
  }
  const baseSchemes = ((baseTheme as unknown as { colorSchemes?: ColorSchemes }).colorSchemes ?? {});
  const input: ColorSchemes = {};
  const explicit: Record<string, Palette> = { ...baseExplicit };

  Object.entries(schemes).forEach(([name, scheme]) => {
    if (!isObject(scheme)) {
      return;
    }
    const configPalette: Palette = isObject(scheme.palette) ? scheme.palette : {};
    const derived = muiDerivedPalette(name);
    const givenByBase = baseExplicit[name] ?? {};
    const kept: Palette = {};

    Object.entries(baseSchemes[name]?.palette ?? {}).forEach(([key, value]) => {
      const channelOfConfigColour = key.endsWith('Channel') && key.slice(0, -'Channel'.length) in configPalette;
      if (channelOfConfigColour || typeof value === 'function') {
        return;
      }
      const configValue = configPalette[key];
      if (key in configPalette && !(isObject(configValue) && isObject(value))) {
        // The config replaces a plain value, such as `divider`
        return;
      }
      if (!isObject(value)) {
        kept[key] = value;
        return;
      }
      const muiValue = derived[key];
      const isComponentKey = /^[A-Z]/.test(key) && isObject(muiValue);
      const setsMain = isObject(configValue) && 'main' in configValue;
      const given = isObject(givenByBase[key]) ? (givenByBase[key] as Palette) : {};
      const own: Palette = {};
      Object.keys(value).forEach((sub) => {
        const workedOut =
          sub.endsWith('Channel') ||
          (isComponentKey && sub in (muiValue as Palette) && !(sub in given)) ||
          (setsMain && (sub === 'light' || sub === 'dark' || sub === 'contrastText'));
        if (!workedOut && typeof value[sub] !== 'function') {
          own[sub] = value[sub];
        }
      });
      if (Object.keys(own).length > 0) {
        kept[key] = own;
      }
    });

    // Building the scheme again fills in MUI's defaults for what the config leaves out, so carry the
    // base's own `opacity` tokens over (such as `switchTrack`), with the config's on top.
    const baseOpacity = baseSchemes[name]?.opacity;
    const opacity = isObject(baseOpacity)
      ? deepmerge(baseOpacity, isObject(scheme.opacity) ? scheme.opacity : {})
      : scheme.opacity;
    input[name] = { ...scheme, ...(opacity ? { opacity } : {}), palette: deepmerge(kept, configPalette) };
    explicit[name] = deepmerge(givenByBase, configPalette);
  });

  if (Object.keys(input).length === 0) {
    // Nothing to build, such as `colorSchemes: {}` or only `true` entries: building would return MUI's
    // default light scheme in place of the base's
    return { config, explicit: baseExplicit };
  }

  const cssVarPrefix = (baseTheme as unknown as { cssVarPrefix?: string }).cssVarPrefix ?? 'oxygen';
  const { colorSchemes } = extendTheme({ cssVarPrefix, colorSchemes: input });
  return { config: { ...config, colorSchemes }, explicit };
}

export function createOxygenTheme(
  config?: Partial<ThemeOptions> | Record<string, any>,
  baseTheme: Theme = OxygenThemeBase
): OxygenTheme {
  const built = buildColorSchemes(config ?? {}, baseTheme);
  const merged = deepmerge(omitDerivedThemeValues(baseTheme), built.config);
  const theme = extendTheme(merged) as OxygenTheme;
  rememberExplicitThemeValues(theme, merged);
  explicitPalettes.set(theme, built.explicit);
  return theme;
}
