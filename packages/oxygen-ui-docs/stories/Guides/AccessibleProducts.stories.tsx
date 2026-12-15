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
import { Box, CodeBlock, Divider, Stack, Typography } from '@wso2/oxygen-ui';
import React from 'react';
import CenterContentLayout from '../../layouts/CenterContentLayout';

const INSTALL = `pnpm add -D @wso2/eslint-plugin-oxygen-ui`;

const ESLINT_CONFIG = `// eslint.config.js
import oxygenUIPlugin from '@wso2/eslint-plugin-oxygen-ui';

export default [
  // ...your existing config
  oxygenUIPlugin.configs.recommended,
  {
    files: ['src/**/*.{jsx,tsx}'],
    ignores: ['**/*.test.{jsx,tsx}'],
    ...oxygenUIPlugin.configs.accessibility,
  },
];`;

const COMPONENT_TEST = `// SettingsPage.test.tsx (Vitest + Testing Library)
import { render } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { OxygenUIThemeProvider } from '@wso2/oxygen-ui';
import SettingsPage from './SettingsPage';

const WCAG_21_AA = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

it('has no WCAG 2.1 AA violations', async () => {
  const { container } = render(
    <OxygenUIThemeProvider>
      <SettingsPage />
    </OxygenUIThemeProvider>,
  );
  const results = await axe(container, { runOnly: { type: 'tag', values: WCAG_21_AA } });
  expect(results.violations).toEqual([]);
});`;

const PAGE_TEST = `// e2e/accessibility.spec.ts (Playwright)
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/', '/projects', '/settings'];
const SCHEMES = ['light', 'dark'] as const;

for (const colorScheme of SCHEMES) {
  for (const path of PAGES) {
    test(\`\${path} meets WCAG 2.1 AA in \${colorScheme} mode\`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto(path);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      expect(results.violations).toEqual([]);
    });
  }
}`;

const CI_WORKFLOW = `# .github/workflows/accessibility.yml
name: Accessibility
on:
  pull_request:

jobs:
  accessibility:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with:
          node-version: lts/*
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm lint        # Oxygen UI accessibility rules
      - run: pnpm test        # axe in component tests
      - run: pnpm exec playwright install --with-deps chromium
      - run: pnpm test:e2e    # axe on rendered pages, light and dark`;

const MANUAL_CHECKS: Array<{ check: string; how: string }> = [
  { check: 'Keyboard', how: 'Reach and use every control with Tab, Shift+Tab, Enter, Space, the arrow keys and Escape. Focus is always visible and never trapped, and it moves to new content after navigation.' },
  { check: 'Screen reader', how: 'With VoiceOver (macOS) or NVDA (Windows), every control announces its name, role and state, and errors and status messages are announced.' },
  { check: 'Zoom and reflow', how: 'At 200% zoom, and at 400% in a 1280px window, content reflows without horizontal scrolling or hidden text.' },
  { check: 'Colour', how: 'Information is never shown by colour alone: errors have text and an icon, links in text are underlined.' },
  { check: 'Motion', how: 'With reduced motion turned on in the operating system, your own animations stop or shorten.' },
  { check: 'Themes', how: 'Every theme and colour scheme your users can choose, including any custom theme, passes the page tests above.' },
];

/**
 * Steps for a product team to build an accessible application with Oxygen UI,
 * and to keep it accessible with automated checks on every pull request.
 */
const meta: Meta = {
  title: 'Guides/Accessibility/Building Accessible Products',
  // Only the page itself, no Docs entry that repeats it
  tags: ['dev', '!autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj;

const Step = ({ number, title, children }: { number: number; title: string; children: React.ReactNode }) => (
  <Box component="section" aria-labelledby={`step-${number}`}>
    <Typography id={`step-${number}`} variant="h6" component="h3" gutterBottom>
      {number}. {title}
    </Typography>
    <Stack spacing={1.5}>{children}</Stack>
  </Box>
);

export const Overview: Story = {
  name: 'Building Accessible Products',
  render: () => (
    <CenterContentLayout>
      <Stack spacing={4}>
        <Box>
          <Typography variant="h2" gutterBottom>
            Building Accessible Products
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Oxygen UI components and themes are tested against WCAG 2.1 AA, but how you put them together
            decides whether your product conforms. Follow these steps to check your application the same way
            Oxygen UI checks itself: lint rules while you write code, axe in your tests, and both on every
            pull request. The Overview page lists what the library covers and what your application must
            provide, and VPAT and Conformance shows how to report the result to customers.
          </Typography>
        </Box>

        <Divider />

        <Step number={1} title="Lint your code with the Oxygen UI accessibility rules">
          <Typography variant="body2" color="text.secondary">
            The <code>accessibility</code> config of <code>@wso2/eslint-plugin-oxygen-ui</code> reports
            problems as you type: an <code>IconButton</code> without a name, an image without{' '}
            <code>alt</code> (including an <code>Avatar</code> photo or a <code>ColorSchemeSVG</code> logo), a clickable <code>div</code>, an invalid link. It checks Oxygen UI components as
            the elements they render.
          </Typography>
          <CodeBlock language="bash" code={INSTALL} />
          <CodeBlock language="javascript" code={ESLINT_CONFIG} />
          <Typography variant="body2" color="text.secondary">
            With TypeScript, <code>IconButton</code> also fails to compile without <code>aria-label</code> or{' '}
            <code>aria-labelledby</code>. If your tests select elements by test id, add{' '}
            <code>oxygenUIPlugin.configs.testing</code> too: it requires a <code>data-testid</code> on every
            button, link, selector and input that handles events. Selecting by role and name is still the
            better default, because it fails when a control loses its accessible name.
          </Typography>
        </Step>

        <Step number={2} title="Run axe in your component tests">
          <Typography variant="body2" color="text.secondary">
            Render each page or complex component and check it with axe, using the same WCAG 2.1 A and AA
            rules as Oxygen UI. These tests find missing labels, broken ARIA and wrong roles. jsdom computes no
            layout or colours, so contrast is checked in step 3.
          </Typography>
          <CodeBlock language="tsx" code={COMPONENT_TEST} />
        </Step>

        <Step number={3} title="Check rendered pages in a browser, in light and dark mode">
          <Typography variant="body2" color="text.secondary">
            A real browser lets axe check colour contrast and the names controls get at run time. Run it on
            your main pages in each colour scheme, and in each theme your product offers.
          </Typography>
          <CodeBlock language="typescript" code={PAGE_TEST} />
        </Step>

        <Step number={4} title="Run the checks on every pull request">
          <Typography variant="body2" color="text.secondary">
            Make the checks required for merging, so a change can't make the product less accessible. When
            a check must be skipped for a known problem, skip only that rule on that page, with a comment
            that links an issue, and review those exceptions like any other code.
          </Typography>
          <CodeBlock language="bash" code={CI_WORKFLOW} />
        </Step>

        <Step number={5} title="Check by hand before each release">
          <Typography variant="body2" color="text.secondary">
            Automated tools find only part of the problems WCAG describes. Before a release, check the flows
            you changed:
          </Typography>
          <Box component="ul" sx={{ m: 0, pl: 3 }}>
            {MANUAL_CHECKS.map((item) => (
              <Typography key={item.check} component="li" variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                <strong>{item.check}:</strong> {item.how}
              </Typography>
            ))}
          </Box>
        </Step>

        <Step number={6} title="Customise themes without losing contrast">
          <Typography variant="body2" color="text.secondary">
            If you change palette colours, set each colour's <code>contrastText</code> for text on that fill.
            Where the new colour is too light to read as text (below 4.5:1 on your background), keep it for
            fills and override the components that draw it as text, as the Classic theme does, then run step
            3 again. In your own code, use the <code>color</code> prop of <code>Typography</code>,{' '}
            <code>Link</code> or <code>Button</code> for coloured text, not <code>primary.main</code> in{' '}
            <code>sx</code>.
          </Typography>
          <CodeBlock
            language="typescript"
            code={`palette: {
  primary: {
    main: '#FF7300',         // fills
    contrastText: '#000000', // text on a primary fill: 7.7:1
  },
},
components: {
  // Primary as text: #FF7300 is 2.7:1 on white, #B25000 is 5:1
  MuiLink: { styleOverrides: { root: { color: '#B25000' } } },
  MuiButton: { styleOverrides: { text: { color: '#B25000' }, outlined: { color: '#B25000' } } },
}`}
          />
        </Step>
      </Stack>
    </CenterContentLayout>
  ),
};
