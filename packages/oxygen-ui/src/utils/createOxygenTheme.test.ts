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

import { describe, it, expect } from 'vitest';
import { createOxygenTheme } from './createOxygenTheme';
import OxygenThemeBase, { type OxygenTheme } from '../styles/OxygenThemeBase';

describe('createOxygenTheme', () => {
  it('keeps the base font variables when the typography is unchanged', () => {
    expect(createOxygenTheme({}).font).toEqual(OxygenThemeBase.font);
  });

  it('derives the font variables from the merged typography', () => {
    const theme = createOxygenTheme({ typography: { fontFamily: 'Roboto', body2: { fontFamily: 'Roboto' } } });

    expect(theme.font.body2).toContain('Roboto');
    expect(theme.vars.font.body2).toContain('Roboto');
  });

  it('leaves the base theme font variables untouched', () => {
    const before = OxygenThemeBase.font;

    createOxygenTheme({ typography: { fontFamily: 'Roboto' } });

    expect(OxygenThemeBase.font).toBe(before);
    expect(OxygenThemeBase.font.body2).toContain('Inter Variable');
  });

  it('keeps a font variable passed in the config', () => {
    const theme = createOxygenTheme({ font: { body2: '400 1rem/1.5 Custom' } });

    expect(theme.font.body2).toBe('400 1rem/1.5 Custom');
  });

  it('keeps a font variable passed in the config of the base theme', () => {
    const parent = createOxygenTheme({ font: { body2: '400 1rem/1.5 Custom' } });
    const child = createOxygenTheme({}, parent);
    const grandchild = createOxygenTheme({ typography: { body1: { fontFamily: 'Roboto' } } }, child);

    expect(child.font.body2).toBe('400 1rem/1.5 Custom');
    expect(grandchild.font.body2).toBe('400 1rem/1.5 Custom');
    expect(grandchild.font.body1).toContain('Roboto');
  });

  it('overrides a font variable of the base theme with the one passed in the config', () => {
    const parent = createOxygenTheme({ font: { body1: '400 1rem/1.5 Parent', body2: '400 1rem/1.5 Parent' } });
    const child = createOxygenTheme({ font: { body2: '400 1rem/1.5 Child' } }, parent);

    expect(child.font.body1).toBe('400 1rem/1.5 Parent');
    expect(child.font.body2).toBe('400 1rem/1.5 Child');
  });
});

describe('createOxygenTheme palettes', () => {
  const palette = (theme: OxygenTheme, scheme: 'light' | 'dark') =>
    (theme.colorSchemes as Record<string, { palette: Record<string, any> }>)[scheme].palette;

  it('works out the shades and channels of a colour from the new colour, not the base theme\'s', () => {
    const theme = createOxygenTheme({ colorSchemes: { light: { palette: { primary: { main: '#00ff00' } } } } });

    expect(palette(theme, 'light').primary.main).toBe('#00ff00');
    expect(palette(theme, 'light').primary.mainChannel).toBe('0 255 0');
    expect(palette(theme, 'light').primary.mainChannel).not.toBe(palette(OxygenThemeBase as OxygenTheme, 'light').primary.mainChannel);
  });

  it('works out MUI\'s component tints from the new colour', () => {
    const base = createOxygenTheme({ colorSchemes: { dark: { palette: { primary: { main: '#ff0000' } } } } });
    const child = createOxygenTheme({ colorSchemes: { dark: { palette: { primary: { main: '#0000ff' } } } } }, base);

    expect(palette(child, 'dark').LinearProgress.primaryBg).not.toBe(palette(base, 'dark').LinearProgress.primaryBg);
  });

  it('keeps the base theme\'s colours that the config does not set', () => {
    const base = createOxygenTheme({ colorSchemes: { light: { palette: { secondary: { main: '#123456' } } } } });
    const child = createOxygenTheme({ colorSchemes: { light: { palette: { primary: { main: '#00ff00' } } } } }, base);

    expect(palette(child, 'light').secondary.main).toBe('#123456');
    expect(palette(child, 'light').secondary.mainChannel).toBe(palette(base, 'light').secondary.mainChannel);
  });

  it('keeps a theme\'s own keys under MUI\'s component keys', () => {
    const base = createOxygenTheme({ colorSchemes: { light: { palette: { Button: { focusRing: '#abcdef' } } } } });
    const child = createOxygenTheme({ colorSchemes: { light: { palette: { primary: { main: '#00ff00' } } } } }, base);

    expect(palette(child, 'light').Button.focusRing).toBe('#abcdef');
  });

  it('keeps the base theme\'s fields of a colour the config sets in part', () => {
    const base = createOxygenTheme({ colorSchemes: { light: { palette: { primary: { main: '#ff0000' } } } } });
    const child = createOxygenTheme({ colorSchemes: { light: { palette: { primary: { dark: '#330000' } } } } }, base);

    expect(palette(child, 'light').primary.main).toBe('#ff0000');
    expect(palette(child, 'light').primary.dark).toBe('#330000');
    expect(palette(child, 'light').primary.mainChannel).toBe('255 0 0');
  });

  it('works out the shades again for a new main colour', () => {
    const base = createOxygenTheme({ colorSchemes: { light: { palette: { primary: { main: '#ff0000' } } } } });
    const child = createOxygenTheme({ colorSchemes: { light: { palette: { primary: { main: '#0000ff' } } } } }, base);

    expect(palette(child, 'light').primary.light).not.toBe(palette(base, 'light').primary.light);
  });

  it.each([{}, { dark: true }])('keeps the base theme\'s schemes when there is no scheme to build (%o)', (colorSchemes) => {
    const base = createOxygenTheme({ colorSchemes: { light: { palette: { primary: { main: '#ff0000' } } } } });
    const child = createOxygenTheme({ colorSchemes }, base);

    expect(palette(child, 'light').primary.main).toBe('#ff0000');
  });

  it('keeps component values the base theme set itself when another colour changes', () => {
    const base = createOxygenTheme({
      colorSchemes: { light: { palette: { Alert: { successColor: '#15803d', successStandardBg: '#dcfce7' } } } },
    });
    const child = createOxygenTheme({ colorSchemes: { light: { palette: { primary: { main: '#00ff00' } } } } }, base);

    expect(palette(child, 'light').Alert.successColor).toBe('#15803d');
    expect(palette(child, 'light').Alert.successStandardBg).toBe('#dcfce7');
  });
});
