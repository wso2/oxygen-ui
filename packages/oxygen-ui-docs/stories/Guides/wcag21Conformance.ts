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

/**
 * Oxygen UI's own conformance to each WCAG 2.1 Level A and AA success criterion,
 * as evidence for product teams writing a VPAT (Accessibility Conformance Report).
 *
 * Statuses use the VPAT 2.5 terms. They describe Oxygen UI components and themes,
 * not any product: a product built with them must be evaluated on its own.
 * Update this file when a change to the library affects a criterion.
 */

export type ConformanceLevel = 'Supports' | 'Partially Supports' | 'Does Not Support' | 'Not Applicable' | 'Not Evaluated';

export interface CriterionConformance {
  id: string;
  name: string;
  level: 'A' | 'AA';
  /** Conformance of Oxygen UI components and themes. */
  status: ConformanceLevel;
  /** What Oxygen UI does, and how it was verified. */
  library: string;
  /** What a product must do or check itself. */
  product: string;
}

export const EVALUATION = {
  standard: 'WCAG 2.1 Level A and AA',
  date: 'December 2026',
  scope:
    'The components and the 5 themes of @wso2/oxygen-ui (Default, Classic, High Contrast, Pale Gray, Pale Indigo), in light and dark mode, and the icons of @wso2/oxygen-ui-icons-react. The charts of @wso2/oxygen-ui-charts-react are not covered.',
  methods:
    'Automated axe-core checks (rule tags wcag2a, wcag2aa, wcag21a, wcag21aa) on every Storybook story in every theme and colour scheme; 3 stories are allowed to switch a check off, each with a stated reason (a disabled Chip, a palette swatch page, and an example in the contributor guide). A measured non-text contrast test of control borders, states and focus rings in every theme and colour scheme. Unit tests of accessible names, ARIA wiring and keyboard dismissal. A source audit of every first-party component. A manual pass with screen readers and zoom is pending (issue #563).',
};

export const WCAG21_CONFORMANCE: CriterionConformance[] = [
  // Level A
  { id: '1.1.1', name: 'Non-text Content', level: 'A', status: 'Supports',
    library: 'Decorative icons are hidden from assistive technology. Built-in icon controls have names, and IconButton requires aria-label or aria-labelledby in its types. StatusIllustration has a default label. The accessibility lint config reports images without a text alternative, including Avatar, ColorSchemeImage, ColorSchemeSVG and CardMedia images.',
    product: 'Give every meaningful image alt text and every icon-only control a name.' },
  { id: '1.2.1', name: 'Audio-only and Video-only (Prerecorded)', level: 'A', status: 'Not Applicable',
    library: 'Oxygen UI has no audio or video components.',
    product: 'Provide alternatives for any audio or video the product shows.' },
  { id: '1.2.2', name: 'Captions (Prerecorded)', level: 'A', status: 'Not Applicable',
    library: 'Oxygen UI has no video components.',
    product: 'Caption prerecorded video.' },
  { id: '1.2.3', name: 'Audio Description or Media Alternative (Prerecorded)', level: 'A', status: 'Not Applicable',
    library: 'Oxygen UI has no video components.',
    product: 'Provide audio description or a text alternative for video.' },
  { id: '1.3.1', name: 'Info and Relationships', level: 'A', status: 'Supports',
    library: 'Components render semantic HTML and ARIA from MUI. Form.ElementWrapper links labels and helper or error text to fields, including Select. Checked by axe on every story.',
    product: 'Use headings, landmarks, lists and tables for structure, and label every field.' },
  { id: '1.3.2', name: 'Meaningful Sequence', level: 'A', status: 'Supports',
    library: 'Reading order in the DOM matches the visual order of each component.',
    product: 'Keep page layouts in a meaningful DOM order.' },
  { id: '1.3.3', name: 'Sensory Characteristics', level: 'A', status: 'Not Applicable',
    library: 'Instructions are product content.',
    product: 'Do not write instructions that rely only on shape, position, size or sound.' },
  { id: '1.4.1', name: 'Use of Color', level: 'A', status: 'Supports',
    library: 'Errors show text as well as colour. Links are underlined in every theme. Selected states also change weight, borders or icons.',
    product: 'Do not show information by colour alone in your own content, charts and status labels.' },
  { id: '1.4.2', name: 'Audio Control', level: 'A', status: 'Not Applicable',
    library: 'Oxygen UI plays no audio.',
    product: 'Let users stop audio that plays automatically.' },
  { id: '2.1.1', name: 'Keyboard', level: 'A', status: 'Supports',
    library: 'All interactive components work with the keyboard, including breadcrumb overflow, collapsed sidebar menus and the card button. Verified by source audit and interaction tests; manual pass pending (#563).',
    product: 'Make custom interactions keyboard operable; never put onClick on a div.' },
  { id: '2.1.2', name: 'No Keyboard Trap', level: 'A', status: 'Supports',
    library: 'Dialogs, drawers, menus and popovers trap focus only while open, close with Escape, and return focus.',
    product: 'Check embedded third-party content and custom widgets.' },
  { id: '2.1.4', name: 'Character Key Shortcuts', level: 'A', status: 'Not Applicable',
    library: 'Oxygen UI defines no single-character keyboard shortcuts.',
    product: 'Let users turn off or remap any single-key shortcuts the product adds.' },
  { id: '2.2.1', name: 'Timing Adjustable', level: 'A', status: 'Not Applicable',
    library: 'Oxygen UI sets no time limits; Snackbar and notification durations are set by the product.',
    product: 'Let users extend session timeouts, and keep important messages on screen.' },
  { id: '2.2.2', name: 'Pause, Stop, Hide', level: 'A', status: 'Partially Supports',
    library: 'ParticleBackground animates continuously. It renders a static frame when the user asks for reduced motion, but has no pause control.',
    product: 'Give moving or auto-updating content a pause control, or use ParticleBackground only as a short decoration.' },
  { id: '2.3.1', name: 'Three Flashes or Below Threshold', level: 'A', status: 'Supports',
    library: 'No component flashes.',
    product: 'Do not add flashing content.' },
  { id: '2.4.1', name: 'Bypass Blocks', level: 'A', status: 'Not Applicable',
    library: 'AppShell provides header, navigation and main regions, but no skip link.',
    product: 'Add a "Skip to main content" link, and use landmarks.' },
  { id: '2.4.2', name: 'Page Titled', level: 'A', status: 'Not Applicable',
    library: 'Page titles are product content. See the Browser Tab Title guide.',
    product: 'Give every page a descriptive title.' },
  { id: '2.4.3', name: 'Focus Order', level: 'A', status: 'Supports',
    library: 'Focus moves into menus, dialogs and drawers when they open and returns when they close.',
    product: 'Keep a logical focus order and move focus after route changes.' },
  { id: '2.4.4', name: 'Link Purpose (In Context)', level: 'A', status: 'Not Applicable',
    library: 'Link text is product content.',
    product: 'Write link text that says where the link goes.' },
  { id: '2.5.1', name: 'Pointer Gestures', level: 'A', status: 'Supports',
    library: 'No component needs a multipoint or path-based gesture.',
    product: 'Provide single-pointer alternatives to gestures you add.' },
  { id: '2.5.2', name: 'Pointer Cancellation', level: 'A', status: 'Supports',
    library: 'Controls act on click (the up event), so a press can be cancelled by moving away.',
    product: 'Do not trigger actions on mouse down.' },
  { id: '2.5.3', name: 'Label in Name', level: 'A', status: 'Supports',
    library: 'Built-in controls with visible labels use that text in their accessible names.',
    product: 'When you add aria-label to a control with visible text, start it with that text.' },
  { id: '2.5.4', name: 'Motion Actuation', level: 'A', status: 'Not Applicable',
    library: 'No component responds to device motion.',
    product: 'Provide alternatives to any motion input you add.' },
  { id: '3.1.1', name: 'Language of Page', level: 'A', status: 'Not Applicable',
    library: 'The page language is set by the product.',
    product: 'Set the lang attribute on the html element.' },
  { id: '3.2.1', name: 'On Focus', level: 'A', status: 'Supports',
    library: 'Focusing a component never changes context.',
    product: 'Do not navigate or submit on focus.' },
  { id: '3.2.2', name: 'On Input', level: 'A', status: 'Supports',
    library: 'Changing a field\'s value never changes context by itself.',
    product: 'Do not navigate or submit when a value changes without warning.' },
  { id: '3.3.1', name: 'Error Identification', level: 'A', status: 'Supports',
    library: 'Form.ElementWrapper and TextField mark fields invalid and link the error text with aria-describedby.',
    product: 'Describe each error in text, next to its field.' },
  { id: '3.3.2', name: 'Labels or Instructions', level: 'A', status: 'Supports',
    library: 'Fields have visible labels through Form.ElementWrapper, TextField and Select, and show required state.',
    product: 'Label every field and give format instructions where needed.' },
  { id: '4.1.1', name: 'Parsing', level: 'A', status: 'Supports',
    library: 'React renders well-formed markup with unique ids (useId). W3C treats this criterion as always satisfied for HTML.',
    product: 'No action needed.' },
  { id: '4.1.2', name: 'Name, Role, Value', level: 'A', status: 'Supports',
    library: 'Every component exposes its name, role and state (for example aria-expanded, aria-pressed). Checked by axe on every story and by unit tests.',
    product: 'Name every control you render; use the eslint accessibility config to catch missing names.' },

  // Level AA
  { id: '1.2.4', name: 'Captions (Live)', level: 'AA', status: 'Not Applicable',
    library: 'Oxygen UI has no media components.',
    product: 'Caption live audio.' },
  { id: '1.2.5', name: 'Audio Description (Prerecorded)', level: 'AA', status: 'Not Applicable',
    library: 'Oxygen UI has no media components.',
    product: 'Provide audio description for video.' },
  { id: '1.3.4', name: 'Orientation', level: 'AA', status: 'Supports',
    library: 'No component locks the screen orientation.',
    product: 'Do not lock orientation.' },
  { id: '1.3.5', name: 'Identify Input Purpose', level: 'AA', status: 'Not Applicable',
    library: 'TextField passes through the autoComplete attribute; its value depends on the field.',
    product: 'Set autoComplete on fields that collect user data (name, email, address).' },
  { id: '1.4.3', name: 'Contrast (Minimum)', level: 'AA', status: 'Supports',
    library: 'Text in every theme and colour scheme reaches 4.5:1, checked by axe on every story, including focused field labels and the hover and focus states of every button style. Palettes provide contrastText for fills, and each theme draws a palette colour as text in a shade that reaches 4.5:1.',
    product: 'Use contrastText on fills and the color prop of Typography, Link and Button for coloured text, and test custom themes and colours.' },
  { id: '1.4.4', name: 'Resize Text', level: 'AA', status: 'Not Evaluated',
    library: 'Typography uses relative units. Verification at 200% is part of the pending manual pass (#563).',
    product: 'Check pages at 200% text size.' },
  { id: '1.4.5', name: 'Images of Text', level: 'AA', status: 'Supports',
    library: 'Components render real text. Logos are exempt.',
    product: 'Do not use images of text.' },
  { id: '1.4.10', name: 'Reflow', level: 'AA', status: 'Not Evaluated',
    library: 'Layouts are responsive. Verification at 400% zoom is part of the pending manual pass (#563). Data tables are exempt as two-dimensional content.',
    product: 'Check pages at 320 CSS pixels wide (400% zoom).' },
  { id: '1.4.11', name: 'Non-text Contrast', level: 'AA', status: 'Supports',
    library: 'Measured in every theme and colour scheme, on the page background and on surfaces: field borders, checkbox, radio, switch and slider states, the focused field border, and the focus rings of buttons, icon buttons and menu items all reach 3:1. Where a palette colour is too light, themes draw its states and focus rings in a darker shade.',
    product: 'Check that your own icons, chart colours, borders and custom focus styles reach 3:1, especially in custom themes.' },
  { id: '1.4.12', name: 'Text Spacing', level: 'AA', status: 'Not Evaluated',
    library: 'Components do not fix text heights, but this has not been tested with increased spacing.',
    product: 'Check that text stays readable with increased line, letter and word spacing.' },
  { id: '1.4.13', name: 'Content on Hover or Focus', level: 'AA', status: 'Supports',
    library: 'Content shown on hover (tooltips, the TrialBadge usage panel and the collapsed Sidebar menus) closes with Escape wherever focus is, stays open while the pointer moves onto it, and stays until the pointer leaves or Escape is pressed. Tooltips also open on keyboard focus. Escape dismissal is covered by unit tests.',
    product: 'Keep custom popovers dismissible, hoverable and persistent.' },
  { id: '2.4.5', name: 'Multiple Ways', level: 'AA', status: 'Not Applicable',
    library: 'Site navigation is product design; Sidebar, SearchBar and AppBreadcrumbs help.',
    product: 'Offer more than one way to find pages, such as navigation and search.' },
  { id: '2.4.6', name: 'Headings and Labels', level: 'AA', status: 'Not Applicable',
    library: 'Heading and label text is product content.',
    product: 'Write headings and labels that describe their topic or purpose.' },
  { id: '2.4.7', name: 'Focus Visible', level: 'AA', status: 'Supports',
    library: 'Every theme draws a 2px focus ring on keyboard focus around buttons, icon buttons, list items, chips, tabs and form controls, inside menu items, and around breadcrumbs, table cells and card buttons. Links keep the browser focus ring.',
    product: 'Do not remove outlines in your own styles.' },
  { id: '3.1.2', name: 'Language of Parts', level: 'AA', status: 'Not Applicable',
    library: 'Content language is set by the product.',
    product: 'Mark text in another language with lang.' },
  { id: '3.2.3', name: 'Consistent Navigation', level: 'AA', status: 'Not Applicable',
    library: 'AppShell keeps the header and sidebar in the same place on every page.',
    product: 'Keep navigation in the same order on every page.' },
  { id: '3.2.4', name: 'Consistent Identification', level: 'AA', status: 'Supports',
    library: 'Built-in controls use the same names everywhere (for example "Close notifications").',
    product: 'Name the same function the same way across the product.' },
  { id: '3.3.3', name: 'Error Suggestion', level: 'AA', status: 'Not Applicable',
    library: 'Error text is product content; helperText shows it.',
    product: 'Say how to fix an error when you know.' },
  { id: '3.3.4', name: 'Error Prevention (Legal, Financial, Data)', level: 'AA', status: 'Not Applicable',
    library: 'Dialog supports confirmation steps.',
    product: 'Let users review, confirm or undo submissions that delete data or commit money.' },
  { id: '4.1.3', name: 'Status Messages', level: 'AA', status: 'Partially Supports',
    library: 'Snackbar and Alert use role="alert". NotificationPanel announces through a live region when the product publishes liveAnnouncement. ListingTable announces when a search finds no results, and HeaderBreadcrumbs menus announce loading and errors. Other results, such as a saved form or a filtered list with results, are not announced by the components.',
    product: 'Announce results of actions (saved, filtered, loading) with a live region.' },
];

/**
 * RGAA, the French accessibility standard, is a test method for WCAG 2.1 A and AA.
 * Source: the "Références > WCAG 2.1" list of every criterion on
 * https://accessibilite.numerique.gouv.fr/methode/criteres-et-tests/ (RGAA 4.1.2).
 * Update the version and the mapping when a new RGAA version is published.
 */
export const RGAA = {
  version: '4.1.2',
  url: 'https://accessibilite.numerique.gouv.fr/methode/criteres-et-tests/',
};

/** The RGAA criteria that reference each WCAG 2.1 success criterion. */
export const RGAA_CRITERIA: Record<string, string[]> = {
  '1.1.1': ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7', '1.9', '4.7', '4.8', '4.9', '6.1', '6.2', '7.2', '10.2', '13.3', '13.4', '13.5', '13.6'],
  '1.2.1': ['4.1', '4.2'],
  '1.2.2': ['4.3', '4.4'],
  '1.2.3': ['4.1', '4.2'],
  '1.2.4': [],
  '1.2.5': ['4.5', '4.6'],
  '1.3.1': ['3.1', '5.1', '5.2', '5.4', '5.5', '5.6', '5.7', '5.8', '7.3', '8.9', '9.1', '9.2', '9.3', '9.4', '10.1', '10.2', '11.1', '11.5', '11.6', '11.7', '11.8', '12.6', '13.3', '13.4'],
  '1.3.2': ['5.3', '8.10', '10.1', '10.3', '10.8', '13.3', '13.4'],
  '1.3.3': ['10.9', '10.10'],
  '1.3.4': ['13.9'],
  '1.3.5': ['11.13'],
  '1.4.1': ['3.1', '10.6', '10.7', '10.9', '10.10'],
  '1.4.2': ['4.10'],
  '1.4.3': ['3.2', '10.5'],
  '1.4.4': ['10.4'],
  '1.4.5': ['1.8'],
  '1.4.10': ['10.11'],
  '1.4.11': ['3.3'],
  '1.4.12': ['10.12'],
  '1.4.13': ['10.13'],
  '2.1.1': ['4.11', '4.12', '7.3', '10.14', '12.9', '12.11'],
  '2.1.2': ['4.11', '4.12', '12.9'],
  '2.1.4': ['12.10'],
  '2.2.1': ['13.1', '13.8'],
  '2.2.2': ['13.1', '13.8'],
  '2.3.1': ['13.7'],
  '2.4.1': ['9.1', '12.6', '12.7', '13.3', '13.4'],
  '2.4.2': ['8.5', '8.6'],
  '2.4.3': ['10.3', '12.7', '12.8', '13.3', '13.4'],
  '2.4.4': ['6.1', '6.2'],
  '2.4.5': ['12.1', '12.3', '12.4'],
  '2.4.6': ['9.1', '11.1', '11.2'],
  '2.4.7': ['7.3', '10.7'],
  '2.5.1': ['13.10'],
  '2.5.2': ['13.11'],
  '2.5.3': ['6.1', '7.1', '11.2', '11.9'],
  '2.5.4': ['13.12'],
  '3.1.1': ['8.3', '8.4', '13.3', '13.4'],
  '3.1.2': ['8.7', '8.8'],
  '3.2.1': ['7.4', '13.2'],
  '3.2.2': ['7.4'],
  '3.2.3': ['12.2', '12.4', '12.5', '12.7'],
  '3.2.4': ['11.3'],
  '3.3.1': ['11.10'],
  '3.3.2': ['11.1', '11.2', '11.4', '11.5', '11.6', '11.7', '11.10'],
  '3.3.3': ['11.11'],
  '3.3.4': ['11.12'],
  '4.1.1': ['8.1', '8.2'],
  '4.1.2': ['1.2', '1.3', '1.9', '2.1', '2.2', '4.13', '5.3', '7.1', '7.2', '8.2', '9.1', '10.8', '11.1', '11.9', '12.6', '13.3', '13.4'],
  '4.1.3': ['7.5'],
};

export type RgaaResponsibility = 'Oxygen UI and product' | 'Product';

/** The 13 RGAA themes, and who decides whether a product meets them. */
export const RGAA_THEMES: Array<{ id: number; name: string; english: string; responsibility: RgaaResponsibility; notes: string }> = [
  { id: 1, name: 'Images', english: 'Images', responsibility: 'Oxygen UI and product',
    notes: 'Oxygen UI hides decorative icons and names its icon controls. The product writes alt text for its images, charts and illustrations.' },
  { id: 2, name: 'Cadres', english: 'Frames', responsibility: 'Product',
    notes: 'Oxygen UI renders no iframes. Give every iframe the product embeds a title.' },
  { id: 3, name: 'Couleurs', english: 'Colours', responsibility: 'Oxygen UI and product',
    notes: 'Oxygen UI themes meet text and non-text contrast in light and dark mode. The product checks the colours of its own content and charts.' },
  { id: 4, name: 'Multimédia', english: 'Multimedia', responsibility: 'Product',
    notes: 'Oxygen UI has no audio or video components.' },
  { id: 5, name: 'Tableaux', english: 'Tables', responsibility: 'Oxygen UI and product',
    notes: 'Table components render semantic table markup. The product adds header cells, scope and a caption or title.' },
  { id: 6, name: 'Liens', english: 'Links', responsibility: 'Oxygen UI and product',
    notes: 'Built-in links have names. The product writes link text that makes sense out of context.' },
  { id: 7, name: 'Scripts', english: 'Scripts', responsibility: 'Oxygen UI and product',
    notes: 'Oxygen UI components carry ARIA roles, states and keyboard support. The product announces status messages and keeps custom widgets accessible.' },
  { id: 8, name: 'Éléments obligatoires', english: 'Mandatory elements', responsibility: 'Product',
    notes: 'Page language, a unique page title and valid markup are set by the product. See the "Browser Tab Title" guide.' },
  { id: 9, name: "Structuration de l'information", english: 'Information structure', responsibility: 'Product',
    notes: 'Headings, landmarks and lists are page structure, which the product decides.' },
  { id: 10, name: "Présentation de l'information", english: 'Information presentation', responsibility: 'Oxygen UI and product',
    notes: 'Oxygen UI gives visible focus and contrast. The product checks zoom, reflow, text spacing and hidden content on its pages.' },
  { id: 11, name: 'Formulaires', english: 'Forms', responsibility: 'Oxygen UI and product',
    notes: 'Form.ElementWrapper links labels, helper and error text to fields. The product marks required fields in the label, writes error suggestions and sets autocomplete.' },
  { id: 12, name: 'Navigation', english: 'Navigation', responsibility: 'Product',
    notes: 'RGAA asks for two navigation systems (such as a menu and a search or site map), consistent navigation, skip links and a logical focus order across the site.' },
  { id: 13, name: 'Consultation', english: 'Consultation', responsibility: 'Product',
    notes: 'Time limits, new windows, downloadable documents and motion are product behaviour.' },
];

const csvCell = (value: string) => `"${value.replace(/"/g, '""')}"`;

/**
 * The table as CSV, in the column order of the VPAT 2.5 WCAG tables, plus the
 * product column and the matching RGAA criteria.
 */
export const conformanceCsv = (): string =>
  [
    ['Criteria', 'Level', 'Oxygen UI conformance level', 'Oxygen UI remarks and explanations', 'Product responsibility', `RGAA ${RGAA.version} criteria`],
    ...WCAG21_CONFORMANCE.map((c) => [`${c.id} ${c.name}`, c.level, c.status, c.library, c.product, (RGAA_CRITERIA[c.id] ?? []).join(' ')]),
  ]
    .map((row) => row.map(csvCell).join(','))
    .join('\r\n');
