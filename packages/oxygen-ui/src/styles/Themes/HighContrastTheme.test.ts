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

import { describe, expect, it } from 'vitest';
import DefaultTheme from './DefaultTheme';
import HighContrastTheme from './HighContrastTheme';
import type { OxygenTheme } from '../OxygenThemeBase';

type Variant = { props: Record<string, string>; style: (props: { theme: OxygenTheme }) => Record<string, any> };
const variants = (theme: unknown) =>
  ((theme as { components: { MuiButton: { variants: Variant[] } } }).components.MuiButton.variants);

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// A state's light-mode fill and label, and the dark-mode ones under the colour scheme selector
const pairs = (state: Record<string, any>) => {
  const dark = Object.entries(state).find(([key]) => key.includes('dark'))?.[1] as Record<string, string>;
  return [
    [state.backgroundColor, state.color],
    [dark.backgroundColor, dark.color],
  ];
};

describe('HighContrastTheme buttons', () => {
  const own = variants(HighContrastTheme).slice(variants(DefaultTheme).length);
  const style = (props: Record<string, string>) =>
    own.find((variant) => Object.entries(props).every(([key, value]) => variant.props[key] === value))!
      .style({ theme: HighContrastTheme as OxygenTheme });

  it('keeps every variant of the default theme', () => {
    expect(variants(HighContrastTheme).slice(0, variants(DefaultTheme).length)).toEqual(variants(DefaultTheme));
  });

  it.each([
    [{ variant: 'contained', color: 'primary' }, '&:hover, &.Mui-focusVisible, &:active'],
    [{ variant: 'outlined', color: 'primary' }, '&:hover, &.Mui-focusVisible'],
    [{ variant: 'outlined', color: 'primary' }, '&:active'],
    [{ variant: 'outlined', color: 'accent' }, '&:hover, &.Mui-focusVisible'],
    [{ variant: 'outlined', color: 'accent' }, '&:active'],
    [{ variant: 'subtle' }, '&:hover, &.Mui-focusVisible, &:active'],
  ])('gives %o buttons a 7:1 fill and label on %s, in light and dark', (props, selector) => {
    pairs(style(props)[selector]).forEach(([fill, label]) => {
      expect(contrast(fill, label)).toBeGreaterThanOrEqual(7);
    });
  });

  it('gives resting subtle buttons a 7:1 fill and label, in light and dark', () => {
    pairs(style({ variant: 'subtle' })).forEach(([fill, label]) => {
      expect(contrast(fill, label)).toBeGreaterThanOrEqual(7);
    });
  });

  it.each(['light', 'dark'])('makes gradient buttons one flat colour in %s mode', (scheme) => {
    const gradient = (HighContrastTheme.colorSchemes as Record<string, { palette: { gradient: Record<string, string> } }>)[scheme]
      .palette.gradient;

    expect(gradient.start).toBe(gradient.end);
    expect(gradient.main).toBe(gradient.start);
    expect(contrast(gradient.main, gradient.contrastText)).toBeGreaterThanOrEqual(7);
  });
});
