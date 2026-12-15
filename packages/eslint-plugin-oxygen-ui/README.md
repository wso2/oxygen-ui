# @wso2/eslint-plugin-oxygen-ui

ESLint plugin that enforces Oxygen UI best practices in projects built with Oxygen UI.

| Config | Checks |
| --- | --- |
| `recommended` | Import components and icons from Oxygen UI, not from the libraries it wraps |
| `accessibility` | WCAG 2.1 checks that can be made from source |
| `testing` | A `data-testid` on every interactive component that handles events (opt-in) |

## Installation

```bash
npm install --save-dev @wso2/eslint-plugin-oxygen-ui
# or
pnpm add -D @wso2/eslint-plugin-oxygen-ui
# or
yarn add -D @wso2/eslint-plugin-oxygen-ui
```

## Usage

### Flat Config (ESLint 9+)

```javascript
import oxygenUIPlugin from '@wso2/eslint-plugin-oxygen-ui';

export default [
  {
    plugins: {
      '@wso2/oxygen-ui': oxygenUIPlugin,
    },
    rules: {
      '@wso2/oxygen-ui/no-direct-mui-imports': 'error',
      '@wso2/oxygen-ui/no-direct-lucide-imports': 'error',
    },
  },
];
```

Or use the recommended config:

```javascript
import oxygenUIPlugin from '@wso2/eslint-plugin-oxygen-ui';

export default [
  oxygenUIPlugin.configs.recommended,
];
```

### Accessibility config

The `accessibility` config runs the recommended rules of [eslint-plugin-jsx-a11y](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y) over Oxygen UI components, requires an accessible name on every interactive control (WCAG 4.1.2), and requires a text alternative on every image, including images that Oxygen UI components render (WCAG 1.1.1).

```javascript
import oxygenUIPlugin from '@wso2/eslint-plugin-oxygen-ui';

export default [
  oxygenUIPlugin.configs.recommended,
  oxygenUIPlugin.configs.accessibility,
];
```

jsx-a11y checks these components as the native element they render:

| Component | Checked as |
| --- | --- |
| `Button`, `Fab`, `IconButton`, `ListItemButton`, `ToggleButton` | `button` |
| `Link` | `a` |

A `component` prop changes the element: `<Button component="a">` is checked as a link.

❌ **Incorrect:**
```jsx
<IconButton onClick={onClose}>
  <X />
</IconButton>
```

✅ **Correct:**
```jsx
<IconButton aria-label="Close" onClick={onClose}>
  <X />
</IconButton>
```

Lint rules see source code only. Colour contrast, focus order and the names a control gets at run time need a rendered check: run axe in your component or page tests as well.

## Rules

### `no-direct-mui-imports`

Prevents direct imports from all MUI packages (`@mui/*`) and suggests using `@wso2/oxygen-ui` instead.

❌ **Incorrect:**
```javascript
import { Box, Stack } from '@mui/material';
import Button from '@mui/material/Button';
import { DataGrid } from '@mui/x-data-grid';
import { DatePicker } from '@mui/x-date-pickers';
```

✅ **Correct:**
```javascript
// Standard Material-UI components
import { Box, Stack, Button } from '@wso2/oxygen-ui';

// MUI X Data Grid components (namespace export)
import { DataGrid } from '@wso2/oxygen-ui';
// Then destructure specific components:
const { DataGrid: DataGridComponent, GridColDef } = DataGrid;

// MUI X Date Pickers components (namespace export)
import { DatePickers } from '@wso2/oxygen-ui';
// Then destructure specific components:
const { DatePicker, LocalizationProvider } = DatePickers;
```

**Options:**
- `suggestedPackage` (string): The package to suggest instead of @mui/* (default: '@wso2/oxygen-ui')
- `allowedPackages` (array): List of MUI packages that are allowed (default: [])

### `no-direct-lucide-imports`

Prevents direct imports from `lucide-react` and suggests using `@wso2/oxygen-ui-icons-react` instead.

❌ **Incorrect:**
```javascript
import { Settings, Home, User } from 'lucide-react';
```

✅ **Correct:**
```javascript
import { Settings, Home, User } from '@wso2/oxygen-ui-icons-react';
```

**Options:**
- `suggestedPackage` (string): The package to suggest instead of lucide-react (default: '@wso2/oxygen-ui-icons-react')

### `icon-button-has-accessible-name`

Requires `aria-label` or `aria-labelledby` on buttons that show only an icon (WCAG 4.1.2). Without a name a screen reader announces only "button". A `Tooltip` or `title` does not count. Part of the `accessibility` config.

- `IconButton` always needs a name.
- `Button`, `Fab` and `ToggleButton` need one when their children are icons and no text.

Icons are imports from `@wso2/oxygen-ui-icons-react`, `lucide-react` or `@mui/icons-material`, and components whose names end in `Icon`. jsx-a11y can't catch this case: it treats an icon component as possible text.

```jsx
<Fab aria-label="Add"><Plus /></Fab>          // ✅
<Fab><Plus /></Fab>                             // ❌
<Button startIcon={<SaveIcon />}>Save</Button>  // ✅ has text
```

**Options:**
- `components` (array): buttons that always need a name (default: `['IconButton']`)
- `iconOnlyComponents` (array): buttons that need a name when they show only an icon (default: `['Button', 'Fab', 'ToggleButton']`)
- `iconPackages` (array): packages whose imports are icons

### `form-control-has-label`

Requires a label on `Checkbox`, `Switch`, `Radio` and `Slider` (WCAG 1.3.1, 4.1.2). These controls have no text of their own. Part of the `accessibility` config.

A control is labelled when it is inside `FormControlLabel`, `Form.ElementWrapper` or `<label>`, when a `<label htmlFor>` in the file points at its `id`, or when it is named through its input:

```jsx
<FormControlLabel control={<Switch />} label="Notifications" />          // ✅
<Checkbox slotProps={{ input: { 'aria-label': 'Select row' } }} />     // ✅
<Slider aria-label="Volume" />                                          // ✅
<Checkbox />                                                            // ❌
<Switch aria-label="Notifications" />                                   // ❌ names the wrapper span, not the input
```

**Options:**
- `components` (array): controls that need a label (default: `['Checkbox', 'Switch', 'Radio', 'Slider']`)
- `labellingComponents` (array): components that label the control inside them (default: `['FormControlLabel', 'ElementWrapper', 'label']`)

### `image-has-alt-text`

Requires a text alternative on images that Oxygen UI components render (WCAG 1.1.1). Part of the `accessibility` config. jsx-a11y's `alt-text` rule already checks `<img>` and components with `component="img"`, such as `<Box component="img">` and `<CardMedia component="img">`; this rule covers the images it cannot see:

| Component | Needs | Decorative |
| --- | --- | --- |
| `Avatar` with `src` or `srcSet` | `alt` (or `slotProps.img.alt`) | `alt=""` |
| `ColorSchemeImage` | `alt` | `alt=""` |
| `ColorSchemeSVG` | `role="img"` with `aria-label` or `aria-labelledby` | `aria-hidden` |
| `CardMedia` with `image` (a background image) | `role="img"` with `aria-label` or `aria-labelledby` | `aria-hidden` |
| `StatusIllustration` | nothing: it has a default label, but `label=""` is reported | `decorative` |

```jsx
<Avatar src={user.photo} alt={user.name} />                         // ✅
<Avatar src={user.photo} alt="" />                                  // ✅ decorative: the name is shown next to it
<Avatar>JD</Avatar>                                                 // ✅ initials are text
<ColorSchemeSVG svg={Logo} role="img" aria-label="WSO2" />          // ✅
<ColorSchemeSVG svg={Divider} aria-hidden />                        // ✅ decorative
<Avatar src={user.photo} />                                         // ❌
<ColorSchemeSVG svg={Logo} />                                       // ❌
<ColorSchemeSVG svg={Logo} aria-label="WSO2" />                     // ❌ no role="img", so the label is not read
<CardMedia image="/hero.png" />                                     // ❌
```

Use `alt=""` or `aria-hidden` only when the image adds nothing that nearby text does not already say. Elements with a spread (`{...props}`) are skipped: their attributes are known only at run time.

### `require-data-testid`

Requires a `data-testid` on interactive components that handle events, so tests can select them without depending on text or markup. Turned on by the `testing` config, which you add only if your team selects elements by test id:

```javascript
export default [
  oxygenUIPlugin.configs.recommended,
  oxygenUIPlugin.configs.accessibility,
  oxygenUIPlugin.configs.testing,
];
```

A component is checked when it has an `on…` handler, or for `Link` and `a`, an `href` or `to`. Checked by default: buttons (`Button`, `IconButton`, `Fab`, `ToggleButton`, `ListItemButton`, `MenuItem`, `Tab`, `Chip`, `CardButton`, `button`), links (`Link`, `a`), selectors (`Select`, `ComplexSelect`, `Autocomplete`, `Checkbox`, `Radio`, `RadioGroup`, `Switch`, `Slider`, `Rating`, `select`) and inputs (`TextField`, `SearchBar`, `Input`, `input`, `textarea`). A test id on the inner input (`slotProps.htmlInput`, `slotProps.input` or `inputProps`) also counts.

```jsx
<Button data-testid="save-button" onClick={save}>Save</Button>                        // ✅
<TextField slotProps={{ htmlInput: { 'data-testid': 'name-input' } }} onChange={set} /> // ✅
<Button onClick={save}>Save</Button>                                                    // ❌
```

**Options:**
- `attribute` (string): the attribute tests use (default: `'data-testid'`)
- `pattern` (string): a regular expression literal test ids must match, such as `'^[a-z0-9]+(-[a-z0-9]+)*$'` for kebab-case
- `components` (array): replaces the default list
- `additionalComponents` (array): adds components, such as your own wrappers
- `ignore` (array): components to skip

Test ids help tests survive copy changes, but they don't check accessibility. Prefer selecting by role and name (`getByRole('button', { name: 'Save' })`) where you can; it fails when a control loses its name.

## Auto-fixing

Both rules support auto-fixing with `eslint --fix`.

## License

Apache-2.0 © Choreo Labs LLC
