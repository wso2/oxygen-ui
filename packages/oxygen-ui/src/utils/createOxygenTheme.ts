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
 * tints such as `Alert` and `Slider`. So, per colour scheme, the base palette loses the colours the
 * config sets and the values MUI works out, and the config's colours are built over the rest.
 * Colours the config does not set keep the base's values, and so do a theme's own sub-keys under
 * MUI's component keys, such as the default theme's `Button.focusRing`.
 */
function buildColorSchemes(config: Record<string, unknown>, baseTheme: Theme): Record<string, unknown> {
  const schemes = config.colorSchemes as ColorSchemes | undefined;
  if (!isObject(schemes)) {
    return config;
  }
  const baseSchemes = ((baseTheme as unknown as { colorSchemes?: ColorSchemes }).colorSchemes ?? {});
  const input: ColorSchemes = {};

  Object.entries(schemes).forEach(([name, scheme]) => {
    if (!isObject(scheme)) {
      return;
    }
    const configPalette: Palette = isObject(scheme.palette) ? scheme.palette : {};
    const derived = muiDerivedPalette(name);
    const kept: Palette = {};

    Object.entries(baseSchemes[name]?.palette ?? {}).forEach(([key, value]) => {
      const setByConfig = key in configPalette || (key.endsWith('Channel') && key.slice(0, -'Channel'.length) in configPalette);
      if (setByConfig || typeof value === 'function') {
        return;
      }
      const muiValue = derived[key];
      if (/^[A-Z]/.test(key) && isObject(muiValue) && isObject(value)) {
        // A component key such as `Alert`: MUI works its values out again; the theme's own stay
        const own: Palette = {};
        Object.keys(value).forEach((sub) => {
          if (!(sub in muiValue)) {
            own[sub] = value[sub];
          }
        });
        if (Object.keys(own).length > 0) {
          kept[key] = own;
        }
        return;
      }
      kept[key] = value;
    });

    input[name] = { ...scheme, palette: deepmerge(kept, configPalette) };
  });

  const cssVarPrefix = (baseTheme as unknown as { cssVarPrefix?: string }).cssVarPrefix ?? 'oxygen';
  const { colorSchemes } = extendTheme({ cssVarPrefix, colorSchemes: input });
  return { ...config, colorSchemes };
}

export function createOxygenTheme(
  config?: Partial<ThemeOptions> | Record<string, any>,
  baseTheme: Theme = OxygenThemeBase
): OxygenTheme {
  const merged = deepmerge(omitDerivedThemeValues(baseTheme), buildColorSchemes(config ?? {}, baseTheme));
  const theme = extendTheme(merged) as OxygenTheme;
  rememberExplicitThemeValues(theme, merged);
  return theme;
}
