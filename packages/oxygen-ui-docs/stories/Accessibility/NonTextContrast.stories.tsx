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

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import {
  Box,
  Button,
  Checkbox,
  Chip,
  IconButton,
  ListItemButton,
  MenuItem,
  MenuList,
  Paper,
  Radio,
  Slider,
  Stack,
  Switch,
  Tab,
  Tabs,
  TextField,
} from '@wso2/oxygen-ui';
import { Settings } from '@wso2/oxygen-ui-icons-react';
import React from 'react';

/**
 * WCAG 1.4.11 Non-text Contrast: the parts of a control that show what it is and what state it is
 * in must reach 3:1 against the colour next to them. axe does not check this, so this story
 * measures the rendered colours of the standard controls in the theme and colour scheme under test.
 * The test matrix runs it in every theme in light and dark mode.
 */
const meta: Meta = {
  title: 'Accessibility/Non-text Contrast',
  // A test, not a page: kept out of the sidebar and the docs
  tags: ['!dev', '!autodocs'],
};

export default meta;
type Story = StoryObj;

type RGBA = [number, number, number, number];

const canvas = typeof document !== 'undefined' ? document.createElement('canvas') : undefined;
const context = canvas?.getContext('2d', { willReadFrequently: true });

/** Any CSS colour (rgb, hex, color(), oklch...) as sRGB 0-255 with alpha 0-1, via a canvas. */
const parseColor = (css: string): RGBA => {
  if (!context) throw new Error('No canvas');
  context.clearRect(0, 0, 1, 1);
  context.fillStyle = '#000';
  context.fillStyle = css;
  context.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
  return [r, g, b, a / 255];
};

const over = (top: RGBA, bottom: RGBA): RGBA => {
  const a = top[3] + bottom[3] * (1 - top[3]);
  if (a === 0) return [0, 0, 0, 0];
  const mix = (i: number) => (top[i] * top[3] + bottom[i] * bottom[3] * (1 - top[3])) / a;
  return [mix(0), mix(1), mix(2), a];
};

const luminance = ([r, g, b]: RGBA) => {
  const channel = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
};

const ratio = (a: RGBA, b: RGBA) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

/** The opacity an element is drawn with, including its ancestors'. */
const opacityOf = (element: Element) => {
  let opacity = 1;
  for (let el: Element | null = element; el; el = el.parentElement) {
    opacity *= Number(getComputedStyle(el).opacity);
  }
  return opacity;
};

/** The solid colour behind an element: its ancestors' backgrounds, composited over the page. */
const backgroundBehind = (element: Element): RGBA => {
  const layers: RGBA[] = [];
  for (let el = element.parentElement; el; el = el.parentElement) {
    const style = getComputedStyle(el);
    const color = parseColor(style.backgroundColor);
    if (color[3] > 0) layers.push(color);
    if (color[3] === 1) break;
  }
  let result: RGBA = parseColor(getComputedStyle(document.documentElement).backgroundColor);
  if (result[3] < 1) result = over(result, [255, 255, 255, 1]);
  for (const layer of layers.reverse()) result = over(layer, result);
  return result;
};

/** The colour an element paints with a property, with its alpha and opacity, over what is behind it. */
const painted = (element: Element, property: Property, inset = false) => {
  const color = parseColor(getComputedStyle(element)[property]);
  // An inset outline is drawn over the element's own background, not its parent's
  const own = parseColor(getComputedStyle(element).backgroundColor);
  const behind = inset && own[3] > 0 ? over(own, backgroundBehind(element)) : backgroundBehind(element);
  const drawn: RGBA = [color[0], color[1], color[2], color[3] * opacityOf(element)];
  return { drawn: over(drawn, behind), behind };
};

type Property = 'color' | 'backgroundColor' | 'borderTopColor' | 'outlineColor';

interface Part {
  name: string;
  selector: string;
  property: Property;
  /** An outline drawn inside the element */
  inset?: boolean;
  /** Focus the control first */
  focus?: string;
}

const PARTS: Part[] = [
  { name: 'Checkbox (unchecked)', selector: '[data-part="checkbox-off"] .MuiCheckbox-root', property: 'color' },
  { name: 'Checkbox (checked)', selector: '[data-part="checkbox-on"] .MuiCheckbox-root', property: 'color' },
  { name: 'Radio (unselected)', selector: '[data-part="radio-off"] .MuiRadio-root', property: 'color' },
  { name: 'Radio (selected)', selector: '[data-part="radio-on"] .MuiRadio-root', property: 'color' },
  { name: 'Switch track (off)', selector: '[data-part="switch-off"] .MuiSwitch-track', property: 'backgroundColor' },
  { name: 'Switch thumb (on)', selector: '[data-part="switch-on"] .MuiSwitch-thumb', property: 'backgroundColor' },
  { name: 'Slider thumb', selector: '[data-part="slider"] .MuiSlider-thumb', property: 'backgroundColor' },
  { name: 'Slider track', selector: '[data-part="slider"] .MuiSlider-track', property: 'backgroundColor' },
  { name: 'Text field border', selector: '[data-part="field"] .MuiOutlinedInput-notchedOutline', property: 'borderTopColor' },
  { name: 'Button focus ring', selector: '[data-part="button"] .Mui-focusVisible', property: 'outlineColor' },
  { name: 'Icon button focus ring', selector: '[data-part="icon-button"] .Mui-focusVisible', property: 'outlineColor' },
  { name: 'Menu item focus ring', selector: '[data-part="menu"] .Mui-focusVisible', property: 'outlineColor', inset: true },
  { name: 'Chip focus ring', selector: '[data-part="chip"] .Mui-focusVisible', property: 'outlineColor' },
  { name: 'Tab focus ring', selector: '[data-part="tab"] .Mui-focusVisible', property: 'outlineColor' },
  { name: 'List item focus ring', selector: '[data-part="list-item"] .Mui-focusVisible', property: 'outlineColor' },
  { name: 'Checkbox focus ring', selector: '[data-part="checkbox-focus"] .Mui-focusVisible', property: 'outlineColor' },
  {
    name: 'Text field border (focused)',
    selector: '[data-part="field-focused"] .MuiOutlinedInput-notchedOutline',
    property: 'borderTopColor',
    focus: '[data-part="field-focused"] input',
  },
];

const Controls = () => (
  <Stack spacing={2} sx={{ p: 3, alignItems: 'flex-start' }}>
    <Stack direction="row" spacing={2}>
      <Box component="span" data-part="checkbox-off"><Checkbox slotProps={{ input: { 'aria-label': 'Unchecked' } }} /></Box>
      <Box component="span" data-part="checkbox-on"><Checkbox defaultChecked slotProps={{ input: { 'aria-label': 'Checked' } }} /></Box>
      <Box component="span" data-part="radio-off"><Radio slotProps={{ input: { 'aria-label': 'Unselected' } }} /></Box>
      <Box component="span" data-part="radio-on"><Radio defaultChecked slotProps={{ input: { 'aria-label': 'Selected' } }} /></Box>
      <Box component="span" data-part="switch-off"><Switch slotProps={{ input: { 'aria-label': 'Off' } }} /></Box>
      <Box component="span" data-part="switch-on"><Switch defaultChecked slotProps={{ input: { 'aria-label': 'On' } }} /></Box>
    </Stack>
    <Box sx={{ width: 240 }}>
      <Box data-part="slider"><Slider defaultValue={40} aria-label="Volume" /></Box>
    </Box>
    {/* Keyboard-focus styles are forced with Mui-focusVisible so they can be measured */}
    <Stack direction="row" spacing={2}>
      <Box data-part="button"><Button variant="outlined" className="Mui-focusVisible">Save</Button></Box>
      <Box data-part="icon-button">
        <IconButton aria-label="Settings" className="Mui-focusVisible"><Settings size={20} /></IconButton>
      </Box>
      <Box data-part="chip"><Chip label="Filter" onClick={() => {}} className="Mui-focusVisible" /></Box>
      <Box data-part="checkbox-focus">
        <Checkbox className="Mui-focusVisible" slotProps={{ input: { 'aria-label': 'Focused' } }} />
      </Box>
    </Stack>
    <Box data-part="tab" sx={{ p: 0.5 }}>
      <Tabs value={0} aria-label="Sections">
        <Tab label="Overview" className="Mui-focusVisible" />
        <Tab label="Settings" />
      </Tabs>
    </Box>
    <Box data-part="list-item" sx={{ width: 240, p: 0.5 }}>
      <ListItemButton className="Mui-focusVisible">Profile</ListItemButton>
    </Box>
    {/* Every button style in its focus state, which most themes share with hover: axe checks the label */}
    <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
      {(['primary', 'secondary', 'error', 'success'] as const).flatMap((color) =>
        (['contained', 'outlined', 'text'] as const).map((variant) => (
          <Button key={`${color}-${variant}`} color={color} variant={variant} className="Mui-focusVisible">
            {color} {variant}
          </Button>
        )),
      )}
    </Stack>
    <Box data-part="menu">
      <MenuList aria-label="Actions">
        <MenuItem>Rename</MenuItem>
        <MenuItem className="Mui-focusVisible">Duplicate</MenuItem>
      </MenuList>
    </Box>
    <Box data-part="field"><TextField label="Name" /></Box>
    <Box data-part="field-focused"><TextField label="Email" /></Box>
  </Stack>
);

const measure = async (root: HTMLElement) => {
  const results: Array<{ name: string; ratio: number }> = [];
  for (const part of PARTS) {
    if (part.focus) root.querySelector<HTMLElement>(part.focus)?.focus();
    // Let transitions (border colour on focus) finish
    await new Promise((resolve) => setTimeout(resolve, 300));
    const element = root.querySelector(part.selector);
    if (!element) throw new Error(`Not rendered: ${part.name} (${part.selector})`);
    if (part.property === 'outlineColor') {
      const style = getComputedStyle(element);
      // With no outline, outline-color still reports the text colour: count it as no indicator
      if (style.outlineStyle === 'none' || parseFloat(style.outlineWidth) < 1) {
        results.push({ name: `${part.name} (none drawn)`, ratio: 1 });
        continue;
      }
    }
    const { drawn, behind } = painted(element, part.property, part.inset);
    results.push({ name: part.name, ratio: Math.round(ratio(drawn, behind) * 100) / 100 });
  }
  return results;
};

const check = async (canvasElement: HTMLElement) => {
  const results = await measure(canvasElement);
  const failures = results.filter((result) => result.ratio < 3).map((r) => `${r.name}: ${r.ratio}:1`);
  await expect(failures, `Below 3:1 (WCAG 1.4.11): ${failures.join(', ')}`).toEqual([]);
};

/** The controls on the page background. */
export const OnBackground: Story = {
  render: () => <Controls />,
  play: async ({ canvasElement }) => check(canvasElement),
};

/** The same controls on a surface, as in a card or dialog. */
export const OnSurface: Story = {
  render: () => (
    <Paper variant="outlined" sx={{ m: 2 }}>
      <Controls />
    </Paper>
  ),
  play: async ({ canvasElement }) => check(canvasElement),
};
