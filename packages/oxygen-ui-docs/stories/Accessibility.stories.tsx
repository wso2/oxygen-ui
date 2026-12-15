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
import { Stack, Typography, CodeBlock, Box, Divider, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@wso2/oxygen-ui';
import React from 'react';
import CenterContentLayout from '../layouts/CenterContentLayout';

/**
 * How Oxygen UI supports building accessible applications, and what your
 * application is responsible for.
 */
const meta: Meta = {
  title: 'Guides/Accessibility/Overview',
  // Only the page itself, no Docs entry that repeats it
  tags: ['dev', '!autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj;

const keyboardMap: Array<{ component: string; interaction: string }> = [
  { component: 'UserMenu', interaction: 'Enter/Space on the trigger opens the menu with focus inside; Arrow keys move between items; Escape closes and returns focus to the trigger.' },
  { component: 'ComplexSelect', interaction: 'Standard MUI Select behavior: Enter/Space/Arrow keys open the listbox; Arrow keys navigate options; Enter selects; Escape closes.' },
  { component: 'AppBreadcrumbs', interaction: 'Tab reaches each crumb and the "…" overflow button; Enter/Space on "…" opens the hidden-crumbs menu (Arrow keys + Escape supported).' },
  { component: 'Sidebar', interaction: 'Tab/Arrow through items; Enter/Space activates or expands. When collapsed, Enter/Space on a parent opens the nested-items popover.' },
  { component: 'Header.Toggle', interaction: 'Enter/Space toggles the sidebar; the button exposes aria-expanded for the current state.' },
  { component: 'NotificationPanel', interaction: 'Named MUI Drawer (default aria-label "Notifications"); focus moves into the panel on open, Escape closes it. Tabs follow Arrow-key navigation. Consumers publish status via liveAnnouncement or useNotificationPanel().setLiveAnnouncement when items arrive (list child-count is not auto-announced).' },
  { component: 'ListingTable', interaction: 'Sort headers are focusable buttons (Enter/Space toggles sort). The DataGrid variant supports full MUI DataGrid keyboard navigation with a visible focus ring.' },
  { component: 'SearchBarWithAdvancedFilter', interaction: 'Filter button is labeled and opens an MUI Popover with focus management; Escape closes it.' },
];

const responsibilities: Array<{ library: string; app: string }> = [
  { library: 'Names for its own built-in controls (toggles, close buttons, overflow menus).', app: 'A name for every icon-only control and label-less field you render.' },
  { library: 'Theme text colours that reach 4.5:1 in every theme and scheme, checked by axe on every story.', app: 'Text colours of your own: use contrastText on fills, and the color prop of Typography, Link and Button for coloured text.' },
  { library: 'Keyboard operation and focus management of its menus, dialogs, drawers and tabs.', app: 'A logical page order, headings and landmarks, and focus moved after your own route changes.' },
  { library: 'Error and helper text linked to fields by Form.ElementWrapper.', app: 'Clear error messages, and announcing results of actions (for example with liveAnnouncement).' },
  { library: 'Reduced-motion handling for its transitions and animations.', app: 'Text alternatives for your images and media, and content that reflows at 400% zoom.' },
];

export const Overview: Story = {
  name: 'Overview',
  render: () => (
    <CenterContentLayout>
      <Stack spacing={3}>
        <Box>
          <Typography variant="h2" gutterBottom>
            Accessibility
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Oxygen UI builds on Material UI and targets WCAG 2.1 AA. Wrapper components preserve MUI's
            keyboard and screen reader behavior, and every story in this Storybook is checked with
            axe-core in every shipped theme, in both light and dark mode (see the Accessibility panel below
            any story). No library can make an application conform by itself: this page documents what
            the library guarantees and what your application must provide.
          </Typography>
        </Box>

        <Divider />

        <Box>
          <Typography variant="h6" gutterBottom>
            What the Library Covers, and What You Cover
          </Typography>
          <TableContainer component={Paper} variant="outlined">
            <Table size="small" aria-label="Accessibility responsibilities of the library and of your application">
              <TableHead>
                <TableRow>
                  <TableCell>Oxygen UI</TableCell>
                  <TableCell>Your application</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {responsibilities.map((row) => (
                  <TableRow key={row.library}>
                    <TableCell sx={{ verticalAlign: 'top' }}>{row.library}</TableCell>
                    <TableCell sx={{ verticalAlign: 'top' }}>{row.app}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>

        <Box>
          <Typography variant="h6" gutterBottom>
            Accessible Names You Must Provide
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Components with visible text label themselves. Icon-only or label-less usage needs a name from you:
          </Typography>
          <CodeBlock
            language="tsx"
            code={`// Icon-only buttons: TypeScript requires aria-label or aria-labelledby
<IconButton aria-label="Delete user"><TrashIcon /></IconButton>

// A Tooltip does not name the button; repeat its text in aria-label
<Tooltip title="Settings">
  <IconButton aria-label="Settings"><SettingsIcon /></IconButton>
</Tooltip>

// ComplexSelect without a label prop
<ComplexSelect slotProps={{ input: { 'aria-label': 'Organization' } }} ... />

// Standalone Checkbox / Switch / Slider (no FormControlLabel)
<Checkbox slotProps={{ input: { 'aria-label': 'Select row' } }} />
<Switch slotProps={{ input: { 'aria-label': 'Enable notifications' } }} />
<Slider aria-label="Volume" />

// Progress indicators
<CircularProgress aria-label="Loading results" />

// Clickable Header.Brand
<Header.Brand onClick={goHome} aria-label="Go to home">...</Header.Brand>`}
          />
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            <code>ColorSchemeToggle</code>, <code>Header.Toggle</code>, <code>UserMenu.Trigger</code>,
            notification close/dismiss buttons, and <code>SearchBar</code> ship with sensible default
            labels that you can override via <code>aria-label</code> props. <code>Form.CardButton</code> takes
            its name from its content. In development, <code>IconButton</code> logs a warning when the
            rendered button still has no name.
          </Typography>
        </Box>

        <Box>
          <Typography variant="h6" gutterBottom>
            Keyboard Interactions
          </Typography>
          <TableContainer component={Paper} variant="outlined">
            <Table size="small" aria-label="Keyboard interactions per component">
              <TableHead>
                <TableRow>
                  <TableCell>Component</TableCell>
                  <TableCell>Keyboard behavior</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {keyboardMap.map((row) => (
                  <TableRow key={row.component}>
                    <TableCell sx={{ whiteSpace: 'nowrap', verticalAlign: 'top' }}>
                      <code>{row.component}</code>
                    </TableCell>
                    <TableCell>{row.interaction}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>

        <Box>
          <Typography variant="h6" gutterBottom>
            Color Contrast and Themes
          </Typography>
          <Typography variant="body2" color="text.secondary" component="div">
            <ul>
              <li>
                All shipped themes define light and dark color schemes. <code>HighContrastTheme</code> provides
                a maximum-contrast palette for users who need it — offer it via <code>ThemeSwitcher</code>.
              </li>
              <li>
                The brand orange <code>#FF7300</code> is kept as a fill. Filled orange buttons and chips use
                black text (7.7:1), as white text on orange is only 2.7:1.
              </li>
              <li>
                Where a palette colour is used as text, a state or an outline, each theme draws it in a
                darker shade, such as <code>#B25000</code> for Classic orange on light backgrounds. For your
                own coloured text, use the <code>color</code> prop of <code>Typography</code>,{' '}
                <code>Link</code> or <code>Button</code>, not <code>primary.main</code> in <code>sx</code>.
              </li>
              <li>
                Put text on a fill with that fill's <code>contrastText</code>: <code>primary.main</code> with{' '}
                <code>primary.contrastText</code>. The <code>light</code> and <code>dark</code> shades are not
                paired with <code>contrastText</code>.
              </li>
              <li>
                Focus indicators are never suppressed by the themes; MUI's <code>:focus-visible</code> styling
                applies everywhere, and the ListingTable DataGrid draws an explicit focus ring.
              </li>
            </ul>
          </Typography>
        </Box>

        <Box>
          <Typography variant="h6" gutterBottom>
            Reduced Motion
          </Typography>
          <Typography variant="body2" color="text.secondary">
            When the operating system requests reduced motion (<code>prefers-reduced-motion: reduce</code>),
            the base theme collapses all CSS transitions and animations, and <code>ParticleBackground</code>
            renders a single static frame instead of animating. No configuration is required.
          </Typography>
        </Box>

        <Box>
          <Typography variant="h6" gutterBottom>
            Forms and Validation
          </Typography>
          <Typography variant="body2" color="text.secondary">
            <code>Form.ElementWrapper</code> links its label to the wrapped field automatically — including
            MUI <code>Select</code>, which cannot be labeled with <code>htmlFor</code> alone. Pass{' '}
            <code>helperText</code>, <code>error</code> and <code>required</code> to the wrapper: it shows the
            message, links it to the field with <code>aria-describedby</code>, and marks the field invalid, so
            a screen reader reads the error when the field is focused.
          </Typography>
          <CodeBlock
            language="tsx"
            code={`<Form.ElementWrapper label="Display name" name="displayName" helperText="Enter a display name." error required>
  <TextField id="displayName" value={value} onChange={onChange} />
</Form.ElementWrapper>`}
          />
        </Box>

        <Box>
          <Typography variant="h6" gutterBottom>
            Checking Your Application and Writing a VPAT
          </Typography>
          <Typography variant="body2" color="text.secondary">
            <strong>Building Accessible Products</strong> (in this section) sets up the same checks Oxygen UI
            runs on itself: the <code>accessibility</code> config of <code>@wso2/eslint-plugin-oxygen-ui</code>,
            axe in component and page tests, and both on every pull request. <strong>VPAT and
            Conformance</strong> explains how to write your product's VPAT, with Oxygen UI's conformance to
            each WCAG 2.1 criterion to download as evidence.
          </Typography>
        </Box>

        <Box>
          <Typography variant="h6" gutterBottom>
            Audit and Workflow
          </Typography>
          <Typography variant="body2" color="text.secondary">
            The complete WCAG 2.1 AA audit report, tracked findings, and the CI accessibility gate are
            documented in <code>packages/oxygen-ui-docs/ACCESSIBILITY.md</code> in the repository. Contributors should
            read the Accessibility Policy under "How To Contribute".
          </Typography>
        </Box>
      </Stack>
    </CenterContentLayout>
  ),
};
