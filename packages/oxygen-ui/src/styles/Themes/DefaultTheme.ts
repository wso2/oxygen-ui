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

import type { TypographyVariant, TypographyVariantsOptions } from '@mui/material/styles';
import OxygenThemeBase, { gradientButtonVariants } from '../OxygenThemeBase';
import { createOxygenTheme } from '../../utils/createOxygenTheme';
import type { OxygenTheme } from '../OxygenThemeBase';

declare module '@mui/material/styles' {
  interface Palette {
    accent: Palette['primary'];
  }
  interface PaletteOptions {
    accent?: PaletteOptions['primary'];
    Button?: Partial<DefaultThemeButtonPalette>;
    Breadcrumbs?: Partial<DefaultThemeBreadcrumbsPalette>;
    Link?: Partial<DefaultThemeLinkPalette>;
  }
  interface Palette {
    // Only set by the default theme
    Button?: DefaultThemeButtonPalette;
    Breadcrumbs?: DefaultThemeBreadcrumbsPalette;
    Link?: DefaultThemeLinkPalette;
  }
}

/** Link colours that differ between the light and dark schemes */
interface DefaultThemeLinkPalette {
  /** Default (text colour) links on hover */
  hoverColor: string;
  /** Text of links with a palette `color` */
  primaryColor: string;
  secondaryColor: string;
  successColor: string;
  errorColor: string;
  warningColor: string;
  infoColor: string;
}

const linkColors = ['primary', 'secondary', 'success', 'error', 'warning', 'info'] as const;

/** Breadcrumb colours that differ between the light and dark schemes */
interface DefaultThemeBreadcrumbsPalette {
  /** Parent levels */
  linkColor: string;
  /** Parent levels on hover */
  linkHoverColor: string;
  /** The slash between levels */
  separatorColor: string;
}

/**
 * Button colours that differ between the light and dark schemes. Kept in the palette so each scheme
 * swaps them through CSS variables, instead of scheme selectors that would outrank the disabled style.
 */
interface DefaultThemeButtonPalette {
  /** Outlined primary border and label, and text primary label */
  outlinedColor: string;
  /** Text primary label on hover */
  textHoverColor: string;
  /** Contained secondary fill on hover and when pressed */
  containedSecondaryHoverBg: string;
  /** Contained secondary label on hover */
  containedSecondaryHoverColor: string;
  /** Contained secondary label when pressed */
  containedSecondaryActiveColor: string;
  disabledBg: string;
  disabledColor: string;
  /** Keyboard focus ring */
  focusRing: string;
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    accent: true;
  }
  interface ButtonPropsVariantOverrides {
    subtle: true;
  }
}

declare module '@mui/material/Chip' {
  interface ChipPropsVariantOverrides {
    tag: true;
  }
}

const tagColors = ['primary', 'secondary', 'success', 'error', 'warning', 'info'] as const;

// Palette colours whose `main` is a fill colour that is below 4.5:1 as text on light surfaces.
// In light mode, text in these colours uses the `dark` shade instead.
const fillOnlyColors = ['primary', 'warning'] as const;

// Selected toggle buttons put coloured text on a tint of the same colour, which is darker than the
// page, so every status colour needs its `dark` shade there.
const toggleColors = ['primary', 'success', 'error', 'warning'] as const;

// A tag keeps its own colours when clickable or deletable, instead of MUI's grey hover and delete icon
const tagStyle = (backgroundColor: string, color: string) => ({
  backgroundColor,
  color,
  '&.MuiChip-clickable:hover, &.MuiChip-clickable.Mui-focusVisible, &.MuiChip-deletable.Mui-focusVisible': {
    backgroundColor,
    opacity: 0.85,
  },
  '& .MuiChip-deleteIcon, & .MuiChip-deleteIcon:hover': {
    color,
  },
});

/**
 * Core brand colours, from the web design system.
 */
const BrandColors = {
  signal: '#FF4600',
  flare: '#FF6E33',
  ember: '#8F2400',
  // Signal is below 4.5:1 as text on light surfaces, so orange text there uses Burn.
  burn: '#C43300',
  // The orange for white labels (4.6:1)
  action: '#D83B00',
  midnightInk: '#0B1633',
  deepNavy: '#17223A',
  blackout: '#050A1C',
  midnight900: '#070D22',
  midnightText2: '#AEB6C6',
  midnightText3: '#8A93A6',
  midnightText4: '#5F6B85',
  void: '#07080C',
  cobalt: '#1F4FFF',
  // Focus colour on dark surfaces, where Cobalt is too dark
  azure: '#3D8BFF',
  mist: '#EAF6FF',
  slate: '#5A6072',
  fog: '#D7DBE4',
  paper: '#F4F6FA',
  graphite: '#1E222C',
  white: '#FFFFFF',
};

// The guidelines define no info colour and Cobalt is never a fill, so info is neutral navy.
const StatusColors = {
  light: {
    info: { main: BrandColors.midnightInk, contrastText: BrandColors.white },
    // Success and error mains are used both as text and as fills behind white labels, so they are
    // the darkest shades that stay at 4.5:1 on Paper; the brighter brand shades remain as `light`.
    success: { main: '#15803D', light: '#16A34A', dark: '#166534', contrastText: BrandColors.white },
    warning: { main: '#F5B300', dark: '#8A5A00', contrastText: BrandColors.midnightInk },
    error: { main: '#C81E1E', light: '#E5484D', dark: '#B42318', contrastText: BrandColors.white },
  },
  dark: {
    info: { main: BrandColors.white, contrastText: BrandColors.midnightInk },
    success: { main: '#4ADE80', contrastText: BrandColors.midnightInk },
    warning: { main: '#FCD34D', contrastText: BrandColors.midnightInk },
    error: { main: '#FF7A7F', contrastText: BrandColors.midnightInk },
  },
};

// Matches only fixed-label fields: the Oxygen TextField's `top` mode puts a FormLabel right before
// an inner TextField that has no label of its own. Excluding TextFields with an InputLabel keeps a
// standalone FormLabel placed before a floating-label field from matching.
const fixedLabelField = '.MuiFormLabel-root + .MuiTextField-root:not(:has(> .MuiInputLabel-root))';

// Prefixes that, followed by an input root state, match only fixed-label inputs: the Oxygen TextField's
// inner input, and the Oxygen Select's `top` mode, which puts a FormLabel (not an InputLabel) right
// before the select's input root.
const fixedLabelInputs = [`${fixedLabelField} > &`, '.MuiFormLabel-root:not(.MuiInputLabel-root) + &'];
const onFixedLabelInput = (selector: string) => fixedLabelInputs.map((prefix) => `${prefix}${selector}`).join(', ');

// Floating-label selects and native selects share MuiOutlinedInput with text inputs but keep the
// Cobalt focus border; fixed-label selects take the text input focus style.
const notSelect = ':not(.MuiSelect-root):not(.MuiNativeSelect-root)';

// A FormControl whose field is a select, either directly or inside a wrapper. A select inside the
// field's own input root (such as a unit picker in a text field's adornment) doesn't count.
const selectFormControl = '.MuiFormControl-root:has(> .MuiSelect-root, > :not(.MuiInputBase-root) .MuiSelect-root, '
  + '> .MuiNativeSelect-root, > :not(.MuiInputBase-root) .MuiNativeSelect-root)';

const fontFamily = "'Sora Variable', sans-serif";

// Breadcrumbs use the guideline's small caption type at regular weight, current level included
const breadcrumbText = {
  fontSize: 14,
  fontWeight: 400,
  lineHeight: 1.5,
  letterSpacing: '0.02em',
  wordSpacing: '0.18em',
};

// Outlined fields match the button heights: small fields line up with medium buttons, medium with large.
// Padding is derived from the 1.4375em line height so it holds for any font size. Heights aren't fixed,
// so multiline fields and Autocomplete chips still grow, and components that set their own size keep it.
// Buttons that lift on hover: not text buttons, and not buttons used as toggles
const liftingButton = ':not(.MuiButton-text):not(.MuiButtonGroup-grouped):not([aria-pressed])';

const fieldHeight = { small: 40, medium: 48 };
const fieldPadding = (height: number, inner = '0px') => `calc((${height}px - 1.4375em - ${inner}) / 2)`;

// Matches the base theme's `light` Avatar variant, for the avatars the app shell styles itself
// Signal is below 4.5:1 on its own light tint, so light mode uses Burn for the letter.
const lightAvatar = ({ theme }: { theme: OxygenTheme }) => ({
  backgroundColor: `color-mix(in srgb, ${theme.vars.palette.primary.main} 12%, transparent)`,
  color: theme.vars.palette.primary.main,
  // Ember: Burn is 4.4:1 on the Signal tint, short of 4.5:1 for the initials
  ...theme.applyStyles('light', {
    color: BrandColors.ember,
  }),
});

// The base theme's typography variants each carry their own fontFamily, so set it on every variant.
const typographyVariants: TypographyVariant[] = [
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'subtitle1', 'subtitle2', 'body1', 'body2', 'button', 'caption', 'overline',
];

const DefaultThemeColorSchemes = {
  light: {
    palette: {
      primary: {
        main: BrandColors.signal,
        dark: BrandColors.burn,
        contrastText: BrandColors.midnightInk,
      },
      secondary: {
        main: BrandColors.midnightInk,
        contrastText: BrandColors.white,
      },
      accent: {
        main: BrandColors.burn,
        light: BrandColors.signal,
        dark: BrandColors.ember,
        contrastText: BrandColors.white,
      },
      background: {
        default: BrandColors.paper,
        paper: '#ffffffc5',
        acrylic: BrandColors.white,
      },
      text: {
        primary: BrandColors.midnightInk,
        secondary: BrandColors.slate,
      },
      divider: BrandColors.fog,
      ...StatusColors.light,
      Avatar: {
        defaultBg: BrandColors.fog,
      },
      Button: {
        outlinedColor: BrandColors.burn,
        textHoverColor: BrandColors.ember,
        // Midnight Ink fill: darkens to Void
        containedSecondaryHoverBg: BrandColors.void,
        containedSecondaryHoverColor: BrandColors.white,
        containedSecondaryActiveColor: BrandColors.white,
        disabledBg: BrandColors.fog,
        disabledColor: BrandColors.slate,
        focusRing: BrandColors.cobalt,
      },
      Breadcrumbs: {
        linkColor: BrandColors.slate,
        linkHoverColor: BrandColors.burn,
        separatorColor: BrandColors.slate,
      },
      // Signal and the status colours are below 4.5:1 as text on light surfaces, so light-mode
      // link text uses their dark shades, the same as the Alert text colours
      Link: {
        hoverColor: BrandColors.burn,
        primaryColor: BrandColors.burn,
        secondaryColor: BrandColors.midnightInk,
        successColor: '#15803D',
        errorColor: '#B42318',
        warningColor: '#8A5A00',
        infoColor: BrandColors.midnightInk,
      },
      Alert: {
        infoColor: BrandColors.midnightInk,
        infoIconColor: BrandColors.midnightInk,
        infoStandardBg: BrandColors.mist,
        successColor: '#15803D',
        successStandardBg: '#DCFCE7',
        warningColor: '#8A5A00',
        warningStandardBg: '#FEF6D8',
        warningFilledColor: BrandColors.midnightInk,
        errorColor: '#B42318',
        errorStandardBg: '#FDE7E7',
      },
    },
  },
  dark: {
    palette: {
      primary: {
        main: BrandColors.signal,
        dark: BrandColors.burn,
        contrastText: BrandColors.midnightInk,
      },
      // Midnight Ink disappears on the dark ground, so dark mode inverts the secondary colour
      secondary: {
        main: BrandColors.white,
        contrastText: BrandColors.midnightInk,
      },
      accent: {
        main: BrandColors.burn,
        light: BrandColors.signal,
        dark: BrandColors.ember,
        contrastText: BrandColors.white,
      },
      background: {
        default: BrandColors.blackout,
        paper: `${BrandColors.deepNavy}c5`,
        acrylic: `${BrandColors.midnightInk}40`,
      },
      text: {
        primary: BrandColors.white,
        secondary: '#D0D3E2',
      },
      divider: '#ffffff16',
      ...StatusColors.dark,
      Avatar: {
        defaultBg: BrandColors.graphite,
      },
      Button: {
        outlinedColor: BrandColors.signal,
        textHoverColor: BrandColors.flare,
        // White fill (the guideline's inverse button): the fill stays and the label turns orange
        containedSecondaryHoverBg: BrandColors.white,
        containedSecondaryHoverColor: BrandColors.action,
        containedSecondaryActiveColor: BrandColors.burn,
        disabledBg: BrandColors.midnight900,
        disabledColor: BrandColors.midnightText3,
        focusRing: BrandColors.azure,
      },
      Breadcrumbs: {
        linkColor: BrandColors.midnightText2,
        linkHoverColor: BrandColors.signal,
        separatorColor: BrandColors.midnightText4,
      },
      Link: {
        hoverColor: BrandColors.signal,
        primaryColor: BrandColors.signal,
        secondaryColor: BrandColors.white,
        successColor: '#4ADE80',
        errorColor: '#FF7A7F',
        warningColor: '#FCD34D',
        infoColor: BrandColors.white,
      },
      Alert: {
        infoColor: BrandColors.white,
        infoIconColor: BrandColors.white,
        infoStandardBg: BrandColors.midnightInk,
        // The derived filled colour would be grey
        infoFilledBg: BrandColors.deepNavy,
        infoFilledColor: BrandColors.white,
        // Status text in dark mode is the light shade on Ink; filled alerts keep the base colours
        successColor: '#4ADE80',
        successStandardBg: BrandColors.midnightInk,
        successFilledBg: '#15803D',
        successFilledColor: BrandColors.white,
        warningColor: '#FCD34D',
        warningStandardBg: BrandColors.midnightInk,
        warningFilledBg: '#F5B300',
        warningFilledColor: BrandColors.midnightInk,
        errorColor: '#FF7A7F',
        errorStandardBg: BrandColors.midnightInk,
        errorFilledBg: '#C81E1E',
        errorFilledColor: BrandColors.white,
      },
    },
  },
};

/**
 * Default Theme - exported as `OxygenTheme`, and used by `OxygenUIThemeProvider` when no theme is passed.
 * The brand palette and the Sora typeface: Signal orange primary, Midnight Ink text and Blackout dark mode.
 * The brand uses no gradients, so the page background is the flat Paper or Blackout colour, with White
 * header, sidebar and cards in light mode.
 *
 * Usage:
 * ```tsx
 * import { OxygenUIThemeProvider } from '@wso2/oxygen-ui';
 *
 * <OxygenUIThemeProvider>
 *   <App />
 * </OxygenUIThemeProvider>
 * ```
 */
const DefaultThemeConfig = {
  // createOxygenTheme builds these over the base palettes, so the shades and channels it works out
  // come from these colours and not the base theme's
  colorSchemes: DefaultThemeColorSchemes,
  typography: typographyVariants.reduce<TypographyVariantsOptions>(
    (typography, variant) => ({ ...typography, [variant]: { fontFamily } }),
    { fontFamily },
  ),
  shape: {
    borderRadius: 12,
  },
  gradient: {
    // Unused by the theme; kept flat for apps that read theme.gradient.primary
    primary: `linear-gradient(${BrandColors.signal}, ${BrandColors.signal})`,
  },
  // Code blocks use the theme's own colours: Flare/Burn orange for calls, the theme blue for keywords, the
  // success green for strings, the warning amber for numbers and muted text for comments. Every token keeps
  // WCAG AA 4.5:1 against its background (lowest: strings at 4.6:1 in light mode).
  syntax: {
    light: {
      background: BrandColors.paper,
      text: BrandColors.midnightInk,
      comment: BrandColors.slate,
      keyword: BrandColors.cobalt,
      string: StatusColors.light.success.dark,
      function: BrandColors.burn,
      number: StatusColors.light.warning.dark,
      operator: BrandColors.midnightInk,
    },
    // A near-black well on the navy page.
    dark: {
      background: BrandColors.void,
      text: BrandColors.fog,
      comment: BrandColors.midnightText3,
      keyword: BrandColors.azure,
      string: StatusColors.dark.success.main,
      function: BrandColors.flare,
      number: StatusColors.dark.warning.main,
      operator: BrandColors.fog,
    },
  },
  components: {
    MuiAvatar: {
      styleOverrides: {
        root: ({ theme }: { theme: OxygenTheme }) => ({
          backgroundColor: theme.vars.palette.Avatar.defaultBg,
          color: theme.vars.palette.text.primary,
        }),
      },
    },
    // Icon and letter avatars in page titles use the light tint; image avatars cover it
    MuiPageTitle: {
      styleOverrides: {
        avatar: lightAvatar,
      },
    },
    MuiUserMenu: {
      styleOverrides: {
        avatar: lightAvatar,
        headerAvatar: lightAvatar,
      },
    },
    // Signal is 3.4:1 as text on white, so the selected action's light-mode label takes Burn
    MuiBottomNavigationAction: {
      styleOverrides: {
        root: ({ theme }: { theme: OxygenTheme }) => ({
          ...theme.applyStyles('light', {
            '&.Mui-selected': { color: theme.vars.palette.primary.dark },
          }),
        }),
      },
    },
    MuiButtonBase: {
      styleOverrides: {
        root: {
          '&.Mui-focusVisible': {
            outline: `2px solid ${BrandColors.cobalt}`,
            outlineOffset: 2,
          },
        },
      },
    },
    MuiButton: {
      // The guidelines' buttons are flat: no shadow at rest, on hover, when pressed or on focus
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        // States follow the brand button guidelines. Keyboard focus takes the hover colours (without
        // the lift), as in the guidelines. Hover rules come before active ones so a pressed button shows
        // its active colours.
        root: ({ theme }: { theme: OxygenTheme }) => ({
          // Every button is a pill at any height, as in the guidelines (--cl-radius-pill)
          borderRadius: 999,
          textTransform: 'none',
          fontWeight: 500,
          // Colours ease over 250ms; the lift uses the guidelines' ease-out curve
          transition: [
            theme.transitions.create(['background-color', 'border-color', 'color'], {
              duration: theme.transitions.duration.short,
            }),
            theme.transitions.create('transform', {
              duration: theme.transitions.duration.short,
              easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)',
            }),
          ].join(', '),
          // A 3px ring set 3px out: Cobalt on light surfaces, Azure on dark. Overrides the thinner
          // ButtonBase ring that other button-like components keep.
          '&.Mui-focusVisible': {
            outline: `3px solid ${theme.vars.palette.Button?.focusRing}`,
            outlineOffset: 3,
          },
          // Filled and outlined buttons lift 2px on hover and press in slightly. Text buttons stay put,
          // and so do buttons used as toggles (in a ButtonGroup or with aria-pressed): the lift would
          // pull one segment out of line with its neighbours.
          '@media (hover: hover) and (prefers-reduced-motion: no-preference)': {
            [`&${liftingButton}:hover`]: {
              transform: 'translateY(-2px)',
            },
          },
          '@media (prefers-reduced-motion: no-preference)': {
            [`&${liftingButton}:active`]: {
              transform: 'scale(0.98)',
            },
          },
          // Every variant shares one disabled style; text buttons only grey their label
          '&.Mui-disabled': {
            color: theme.vars.palette.Button?.disabledColor,
          },
          '&.Mui-disabled:not(.MuiButton-text)': {
            backgroundColor: theme.vars.palette.Button?.disabledBg,
            borderColor: 'transparent',
          },
        }),
        sizeSmall: { minHeight: 32 },
        sizeMedium: { minHeight: 40 },
        sizeLarge: { minHeight: 48 },
      },
      // The base theme's `gradient` color styles come first; a theme's own variants replace the base list.
      variants: [
        ...gradientButtonVariants,
        // MUI v9 no longer applies combined keys such as `containedPrimary`, so each variant and colour pair
        // is matched here.
        // Signal fill with a Midnight Ink label. The label stays Ink on hover and press: white on Signal
        // is 3.4:1, below the 4.5:1 that WCAG 1.4.3 asks of text.
        {
          props: { variant: 'contained', color: 'primary' },
          style: ({ theme }: { theme: OxygenTheme }) => ({
            backgroundColor: theme.vars.palette.primary.main,
            color: theme.vars.palette.primary.contrastText,
            '&:hover, &.Mui-focusVisible, &:active': {
              backgroundColor: theme.vars.palette.primary.main,
              color: theme.vars.palette.primary.contrastText,
            },
          }),
        },
        // Burn outline (Signal in dark mode); fills with Signal on hover and Action when pressed, with an
        // Ink label on both fills (white on Signal is 3.4:1, below WCAG 1.4.3's 4.5:1)
        {
          props: { variant: 'outlined', color: 'primary' },
          style: ({ theme }: { theme: OxygenTheme }) => ({
            borderColor: theme.vars.palette.Button?.outlinedColor,
            color: theme.vars.palette.Button?.outlinedColor,
            '&:hover, &.Mui-focusVisible': {
              borderColor: theme.vars.palette.primary.main,
              backgroundColor: theme.vars.palette.primary.main,
              color: theme.vars.palette.primary.contrastText,
            },
            '&:active': {
              borderColor: BrandColors.action,
              backgroundColor: BrandColors.action,
              color: BrandColors.midnightInk,
            },
          }),
        },
        // The guidelines have no text button, so it follows the link colours: Burn, then Ember on hover
        // (Signal and Flare in dark mode)
        {
          props: { variant: 'text', color: 'primary' },
          style: ({ theme }: { theme: OxygenTheme }) => ({
            color: theme.vars.palette.Button?.outlinedColor,
            '&:hover, &.Mui-focusVisible': {
              color: theme.vars.palette.Button?.textHoverColor,
            },
          }),
        },
        // Midnight Ink fill that darkens to Void on hover. Dark mode inverts it to a white fill whose
        // label turns Action on hover and Burn when pressed.
        {
          props: { variant: 'contained', color: 'secondary' },
          style: ({ theme }: { theme: OxygenTheme }) => ({
            backgroundColor: theme.vars.palette.secondary.main,
            color: theme.vars.palette.secondary.contrastText,
            '&:hover, &.Mui-focusVisible': {
              backgroundColor: theme.vars.palette.Button?.containedSecondaryHoverBg,
              color: theme.vars.palette.Button?.containedSecondaryHoverColor,
            },
            '&:active': {
              backgroundColor: theme.vars.palette.Button?.containedSecondaryHoverBg,
              color: theme.vars.palette.Button?.containedSecondaryActiveColor,
            },
          }),
        },
        // Ink outline (white in dark mode) that fills on hover and press
        {
          props: { variant: 'outlined', color: 'secondary' },
          style: ({ theme }: { theme: OxygenTheme }) => ({
            borderColor: theme.vars.palette.secondary.main,
            color: theme.vars.palette.secondary.main,
            '&:hover, &.Mui-focusVisible, &:active': {
              borderColor: theme.vars.palette.secondary.main,
              backgroundColor: theme.vars.palette.secondary.main,
              color: theme.vars.palette.secondary.contrastText,
            },
          }),
        },
        // Burn is 3.6:1 as text on the dark ground, so dark-mode accent labels take Signal
        {
          props: { variant: 'text', color: 'accent' },
          style: ({ theme }: { theme: OxygenTheme }) => ({
            ...theme.applyStyles('dark', { color: theme.vars.palette.accent.light }),
          }),
        },
        // Outlined accent works like the other outlined buttons: a solid Burn outline that fills with
        // Burn and a white label on hover and keyboard focus, and darkens to Ember when pressed
        {
          props: { variant: 'outlined', color: 'accent' },
          style: ({ theme }: { theme: OxygenTheme }) => ({
            borderColor: theme.vars.palette.accent.main,
            color: theme.vars.palette.accent.main,
            ...theme.applyStyles('dark', { color: theme.vars.palette.accent.light }),
            '&:hover, &.Mui-focusVisible': {
              borderColor: theme.vars.palette.accent.main,
              backgroundColor: theme.vars.palette.accent.main,
              color: theme.vars.palette.accent.contrastText,
            },
            '&:active': {
              borderColor: theme.vars.palette.accent.dark,
              backgroundColor: theme.vars.palette.accent.dark,
              color: theme.vars.palette.accent.contrastText,
            },
          }),
        },
        // The guidelines' action button: white label on Action, darkening to Burn on hover and Ember when pressed
        {
          props: { variant: 'subtle' },
          style: {
            backgroundColor: BrandColors.action,
            color: BrandColors.white,
            '&:hover, &.Mui-focusVisible': {
              backgroundColor: BrandColors.burn,
            },
            '&:active': {
              backgroundColor: BrandColors.ember,
            },
          },
        },
      ],
    },
    MuiFab: {
      styleOverrides: {
        primary: ({ theme }: { theme: OxygenTheme }) => ({
          backgroundColor: theme.vars.palette.primary.main,
          color: theme.vars.palette.primary.contrastText,
          '&:hover': {
            backgroundColor: BrandColors.flare,
          },
          '&:active': {
            backgroundColor: BrandColors.ember,
            color: BrandColors.white,
          },
        }),
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: ({ theme }: { theme: OxygenTheme }) => ({
          WebkitBackdropFilter: theme.blur.medium,
          backdropFilter: theme.blur.medium,
          background: theme.vars.palette.background.paper,
        }),
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: ({ theme }: { theme: OxygenTheme }) => ({
          background: theme.vars.palette.background.paper,
          // The translucent light paper lets a temporary drawer's backdrop show through, which turns
          // the surface grey and drops secondary text below 4.5:1 (WCAG 1.4.3). Solid white, like the Sidebar.
          ...theme.applyStyles('light', {
            background: BrandColors.white,
          }),
        }),
      },
    },
    MuiSidebar: {
      styleOverrides: {
        userAvatar: lightAvatar,
        root: ({ theme }: { theme: OxygenTheme }) => ({
          backgroundColor: theme.vars.palette.background.acrylic,
          WebkitBackdropFilter: theme.blur.light,
          backdropFilter: theme.blur.light,
          ...theme.applyStyles('light', {
            backgroundColor: BrandColors.white,
          }),
        }),
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: ({ theme }: { theme: OxygenTheme }) => ({
          backgroundColor: `${theme.vars.palette.background.acrylic} !important`,
          WebkitBackdropFilter: theme.blur.medium,
          backdropFilter: theme.blur.medium,
          borderRadius: 0,
          ...theme.applyStyles('light', {
            backgroundColor: `${BrandColors.white} !important`,
          }),
        }),
      },
      defaultProps: {
        color: 'transparent',
      },
    },
    MuiFormLabel: {
      styleOverrides: {
        root: ({ theme }: { theme: OxygenTheme }) => ({
          fontSize: theme.typography.body2.fontSize,
          marginBottom: '4px',
          // A select's error shows on its border and helper text, so its floating label keeps its colour.
          // Set here because InputLabel has no `error` style slot; InputLabel renders a FormLabel.
          [`${selectFormControl} > &.MuiInputLabel-root.Mui-error`]: {
            color: theme.vars.palette.text.secondary,
          },
        }),
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: ({ theme }: { theme: OxygenTheme }) => ({
          borderRadius: theme.shape.borderRadius,
          WebkitBackdropFilter: theme.blur.light,
          backdropFilter: theme.blur.light,
          border: `${theme.border.width} ${theme.border.style} ${theme.vars.palette.divider}`,
          backgroundColor: theme.vars.palette.background.acrylic,
          // Drop MUI's dark-mode elevation overlay gradient
          backgroundImage: 'none',
          boxShadow: theme.shadows[1],
        }),
      },
    },
    MuiPopover: {
      styleOverrides: {
        paper: ({ theme }: { theme: OxygenTheme }) => ({
          backgroundColor: theme.vars.palette.background.paper,
          WebkitBackdropFilter: theme.blur.medium,
          backdropFilter: theme.blur.medium,
          backgroundImage: 'none',
        }),
      },
    },
    MuiAutocomplete: {
      styleOverrides: {
        // The Autocomplete input keeps MUI's own vertical padding (7.5px, or 2.5px when small)
        root: {
          '& .MuiOutlinedInput-root:not(.MuiInputBase-sizeSmall)': {
            paddingTop: fieldPadding(fieldHeight.medium, '15px'),
            paddingBottom: fieldPadding(fieldHeight.medium, '15px'),
          },
          '& .MuiOutlinedInput-root.MuiInputBase-sizeSmall': {
            paddingTop: fieldPadding(fieldHeight.small, '5px'),
            paddingBottom: fieldPadding(fieldHeight.small, '5px'),
          },
        },
        paper: ({ theme }: { theme: OxygenTheme }) => ({
          backgroundColor: theme.vars.palette.background.paper,
          WebkitBackdropFilter: theme.blur.medium,
          backdropFilter: theme.blur.medium,
          backgroundImage: 'none',
        }),
      },
    },
    MuiChip: {
      variants: [
        // `tag`: a filled, square-cornered uppercase label. Dark blue unless a colour is set.
        {
          props: { variant: 'tag' },
          style: ({ theme }: { theme: OxygenTheme }) => ({
            borderRadius: 4,
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            ...tagStyle(theme.vars.palette.secondary.main, theme.vars.palette.secondary.contrastText),
          }),
        },
        ...tagColors.map((color) => ({
          props: { variant: 'tag' as const, color },
          style: ({ theme }: { theme: OxygenTheme }) =>
            tagStyle(theme.vars.palette[color].main, theme.vars.palette[color].contrastText),
        })),
        // Outlined chips use the colour as label text; the border keeps the brand colour
        ...fillOnlyColors.map((color) => ({
          props: { variant: 'outlined' as const, color },
          style: ({ theme }: { theme: OxygenTheme }) => theme.applyStyles('light', {
            color: theme.vars.palette[color].dark,
          }),
        })),
      ],
    },
    MuiTypography: {
      styleOverrides: {
        root: ({ theme }: { theme: OxygenTheme }) => ({
          variants: fillOnlyColors.map((color) => ({
            props: { color },
            style: theme.applyStyles('light', {
              color: theme.vars.palette[color].dark,
            }),
          })),
        }),
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: ({ theme }: { theme: OxygenTheme }) => ({
          variants: toggleColors.map((color) => ({
            props: { color },
            style: theme.applyStyles('light', {
              '&.Mui-selected': {
                color: theme.vars.palette[color].dark,
              },
            }),
          })),
        }),
      },
    },
    MuiCard: {
      styleOverrides: {
        root: ({ theme }: { theme: OxygenTheme }) => ({
          backgroundColor: theme.vars.palette.background.acrylic,
        }),
      },
    },
    MuiTab: {
      styleOverrides: {
        textColorPrimary: ({ theme }: { theme: OxygenTheme }) => theme.applyStyles('light', {
          '&.Mui-selected': {
            color: theme.vars.palette.primary.dark,
          },
        }),
      },
    },
    MuiTextField: {
      defaultProps: { size: 'small' },
    },
    MuiSelect: {
      styleOverrides: {
        select: {
          '&.MuiOutlinedInput-input': {
            paddingTop: fieldPadding(fieldHeight.medium),
            paddingBottom: fieldPadding(fieldHeight.medium),
          },
          '&.MuiOutlinedInput-input.MuiInputBase-inputSizeSmall': {
            paddingTop: fieldPadding(fieldHeight.small),
            paddingBottom: fieldPadding(fieldHeight.small),
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          // Replaces the base theme's offset for select labels, which was tuned to the old field heights
          '.MuiFormControl-root:has(.MuiSelect-select) &:not(.MuiInputLabel-shrink)': {
            top: 0,
          },
        },
        outlined: {
          '&:not(.MuiInputLabel-shrink)': {
            transform: `translate(14px, ${fieldPadding(fieldHeight.medium)}) scale(1)`,
          },
          // A label outside a sized FormControl stays medium, so follow the field's size instead
          '&.MuiInputLabel-sizeSmall:not(.MuiInputLabel-shrink), .MuiFormControl-root:has(.MuiInputBase-sizeSmall) &:not(.MuiInputLabel-shrink)': {
            transform: `translate(14px, ${fieldPadding(fieldHeight.small)}) scale(1)`,
          },
        },
        // The field's border already shows focus, so floating labels on text inputs and selects stay
        // neutral like fixed labels do.
        // `focused` rather than `root`: createOxygenTheme deep-merges objects but replaces functions,
        // so a function `root` would drop the base theme's select label offset.
        focused: ({ theme }: { theme: OxygenTheme }) => ({
          '&.Mui-focused:not(.Mui-error)': {
            color: theme.vars.palette.text.secondary,
          },
        }),
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        // Multiline fields pad the root instead
        input: ({ ownerState }: { ownerState: { size?: string; multiline?: boolean } }) => {
          if (ownerState.multiline) {
            return {};
          }
          const padding = fieldPadding(ownerState.size === 'small' ? fieldHeight.small : fieldHeight.medium);
          return { paddingTop: padding, paddingBottom: padding };
        },
        multiline: ({ ownerState }: { ownerState: { size?: string } }) => {
          const padding = fieldPadding(ownerState.size === 'small' ? fieldHeight.small : fieldHeight.medium);
          return { paddingTop: padding, paddingBottom: padding };
        },
        root: ({ theme }: { theme: OxygenTheme }) => ({
          fontSize: theme.typography.pxToRem(14),
          borderRadius: 8,
          backgroundColor: theme.vars.palette.background.acrylic,
          '&.Mui-focused:not(.Mui-error) .MuiOutlinedInput-notchedOutline': {
            borderColor: BrandColors.cobalt,
          },
          // Text inputs and fixed-label selects follow the brand's focus style (thin text-colour border,
          // ring on fixed-label fields), while floating-label selects keep the Cobalt border above.
          [`&.Mui-focused${notSelect} .MuiOutlinedInput-notchedOutline, ${onFixedLabelInput('.Mui-focused .MuiOutlinedInput-notchedOutline')}`]: {
            borderWidth: 1.5,
          },
          [`&.Mui-focused:not(.Mui-error)${notSelect} .MuiOutlinedInput-notchedOutline, ${onFixedLabelInput('.Mui-focused:not(.Mui-error) .MuiOutlinedInput-notchedOutline')}`]: {
            borderColor: theme.vars.palette.text.primary,
          },
          // A box-shadow ignores the outline's notch and would cut through a floating label.
          [onFixedLabelInput('.Mui-focused')]: {
            boxShadow: `0 0 0 3px ${BrandColors.cobalt}40`,
          },
          [onFixedLabelInput('.Mui-focused.Mui-error')]: {
            boxShadow: `0 0 0 3px rgba(${theme.vars.palette.error.mainChannel} / 0.25)`,
          },
        }),
        notchedOutline: ({ theme }: { theme: OxygenTheme }) => ({
          borderWidth: 1,
          // The field's only outline: 3:1 against the surface (WCAG 1.4.11), unlike `divider`
          borderColor: `rgba(${theme.vars.palette.common.onBackgroundChannel} / 0.46)`,
        }),
      },
    },
    MuiInput: {
      styleOverrides: {
        root: {
          '&:not(.Mui-error)::after': {
            borderBottomColor: BrandColors.cobalt,
          },
        },
      },
    },
    MuiFilledInput: {
      styleOverrides: {
        root: {
          '&:not(.Mui-error)::after': {
            borderBottomColor: BrandColors.cobalt,
          },
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: ({ theme }: { theme: OxygenTheme }) => ({
          fontSize: theme.typography.body2.fontSize,
          // A focus ring drawn inside the item, since the menu clips anything outside it. The focus
          // background alone is about 1.3:1, too faint to mark focus (WCAG 1.4.11). The button ring
          // colour suits each scheme, where Cobalt is too dark on dark menus.
          '&.Mui-focusVisible': {
            outline: `2px solid ${theme.vars.palette.Button?.focusRing}`,
            outlineOffset: -2,
          },
          // A neutral fill for the selected option, matching selected list items, instead of a primary tint.
          '&.Mui-selected, &.Mui-selected:hover, &.Mui-selected.Mui-focusVisible': {
            backgroundColor: theme.vars.palette.action.selected,
          },
        }),
      },
    },
    // ComplexSelect options match the Select's options: neutral hover and selected fills instead of
    // the component's primary tint
    MuiComplexSelectMenuItem: {
      styleOverrides: {
        root: ({ theme }: { theme: OxygenTheme }) => ({
          '&:hover': {
            backgroundColor: theme.vars.palette.action.hover,
          },
          '&.Mui-selected, &.Mui-selected:hover, &.Mui-selected.Mui-focusVisible': {
            backgroundColor: theme.vars.palette.action.selected,
          },
        }),
      },
    },
    // The outside label matches the Select's fixed label: secondary text at regular weight, 4px
    // above the field, and no colour change on focus
    MuiComplexSelect: {
      styleOverrides: {
        // Focus is a 1.5px text-colour border in every label mode, not Cobalt. With the label outside
        // or inside, the field also gets the Select's fixed-label ring. A ring would cut through a
        // border label, and a field without a label gets none, like a Select without one.
        root: ({ theme, labelAnchor }: { theme: OxygenTheme; labelAnchor?: string }) => ({
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderWidth: 1.5,
          },
          '&.Mui-focused:not(.Mui-error) .MuiOutlinedInput-notchedOutline': {
            borderColor: theme.vars.palette.text.primary,
          },
          ...((labelAnchor === 'outside' || labelAnchor === 'inside') && {
            '&.Mui-focused': {
              boxShadow: `0 0 0 3px ${BrandColors.cobalt}40`,
            },
            '&.Mui-focused.Mui-error': {
              boxShadow: `0 0 0 3px rgba(${theme.vars.palette.error.mainChannel} / 0.25)`,
            },
          }),
        }),
        inputLabel: ({ theme, labelAnchor }: { theme: OxygenTheme; labelAnchor?: string }) => (
          labelAnchor === 'outside' ? {
            color: theme.vars.palette.text.secondary,
            fontWeight: theme.typography.fontWeightRegular,
            marginBottom: 4,
            '&.Mui-focused': {
              color: theme.vars.palette.text.secondary,
            },
          } : {}
        ),
      },
    },
    // A search bar without a floating label takes the fixed-label text input ring on focus. With a
    // floating label it doesn't: a box-shadow would cut through the label's notch.
    MuiSearchBar: {
      styleOverrides: {
        root: ({ theme }: { theme: OxygenTheme }) => ({
          '&:not(:has(> .MuiInputLabel-root)) > .MuiOutlinedInput-root.Mui-focused': {
            boxShadow: `0 0 0 3px ${BrandColors.cobalt}40`,
          },
          '&:not(:has(> .MuiInputLabel-root)) > .MuiOutlinedInput-root.Mui-focused.Mui-error': {
            boxShadow: `0 0 0 3px rgba(${theme.vars.palette.error.mainChannel} / 0.25)`,
          },
        }),
      },
    },
    // Links without a `color` take the default text colour and turn orange on hover; links with a
    // palette `color` use the brand colour for it. The underline follows the `underline` prop, so
    // `none` never underlines; links default to underlining on hover.
    // Links are primary coloured and underlined in the same colour, so they stand apart from the text
    // around them. The underline goes on hover.
    MuiLink: {
      defaultProps: {
        color: 'primary',
        underline: 'always',
      },
      styleOverrides: {
        root: ({ theme }: { theme: OxygenTheme }) => ({
          variants: [
            {
              props: { color: 'textPrimary' },
              style: {
                '&:hover': {
                  color: theme.vars.palette.Link?.hoverColor,
                },
              },
            },
            ...linkColors.map((color) => ({
              props: { color },
              style: {
                color: theme.vars.palette.Link?.[`${color}Color`],
              },
            })),
            {
              // MUI tints an always-on underline; here it is the link's own colour, and hover removes it
              props: { underline: 'always' },
              style: {
                textDecorationColor: 'currentColor',
                '&:hover': {
                  textDecoration: 'none',
                },
              },
            },
          ],
          '&.Mui-focusVisible, &:focus-visible': {
            outline: `2px solid ${BrandColors.cobalt}`,
            outlineOffset: 2,
          },
        }),
      },
    },
    // The footer styles its links itself, so they need the same colours here
    MuiFooter: {
      styleOverrides: {
        link: ({ theme }: { theme: OxygenTheme }) => ({
          color: theme.vars.palette.text.primary,
          '&:hover': {
            color: theme.vars.palette.Link?.hoverColor,
          },
        }),
      },
    },
    // Slash separated, with 10px either side of the slash. Replaces the base theme's li and
    // separator styles, so the current level isn't bold and dark-mode parents aren't dimmed.
    MuiBreadcrumbs: {
      styleOverrides: {
        root: breadcrumbText,
        // Breadcrumb children are the app's own Link and Typography elements, so they're styled here
        // to match AppBreadcrumbs: caption text, and parent links that turn orange with no underline.
        li: ({ theme }: { theme: OxygenTheme }) => ({
          color: theme.vars.palette.Breadcrumbs?.linkColor,
          '&:last-child': {
            color: theme.vars.palette.text.primary,
          },
          '& > .MuiTypography-root': {
            fontSize: 'inherit',
            fontWeight: 'inherit',
            lineHeight: 'inherit',
            letterSpacing: 'inherit',
          },
          '&:not(:last-child) > .MuiLink-root': {
            color: theme.vars.palette.Breadcrumbs?.linkColor,
            textDecoration: 'none',
            '&:hover': {
              color: theme.vars.palette.Breadcrumbs?.linkHoverColor,
              textDecoration: 'none',
            },
          },
        }),
        separator: ({ theme }: { theme: OxygenTheme }) => ({
          marginLeft: 10,
          marginRight: 10,
          color: theme.vars.palette.Breadcrumbs?.separatorColor,
        }),
      },
    },
    MuiAppBreadcrumbs: {
      defaultProps: {
        separator: '/',
      },
      styleOverrides: {
        // MUI also resolves this with the root's props, where there is no item ownerState
        item: ({ theme, ownerState }: { theme: OxygenTheme; ownerState?: { isLast?: boolean; isClickable?: boolean } }) => ({
          ...breadcrumbText,
          ...(ownerState?.isLast && {
            color: theme.vars.palette.text.primary,
          }),
          ...(ownerState?.isClickable && {
            color: theme.vars.palette.Breadcrumbs?.linkColor,
            '&:hover': {
              textDecoration: 'none',
              color: theme.vars.palette.Breadcrumbs?.linkHoverColor,
            },
          }),
        }),
        ellipsis: {
          ...breadcrumbText,
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: ({ theme }: { theme: OxygenTheme }) => ({
          borderRadius: 8,
          '&.Mui-selected': {
            backgroundColor: theme.vars.palette.action.selected,
            '&:hover': {
              backgroundColor: theme.vars.palette.action.selected,
            },
          },
        }),
      },
    },
    MuiDataGrid: {
      styleOverrides: {
        root: ({ theme }: { theme: OxygenTheme }) => ({
          border: 'none',
          backgroundColor: 'transparent',
          overflow: 'hidden',
          '& .MuiDataGrid-columnHeaders': {
            backgroundColor: theme.vars.palette.action.hover,
            WebkitBackdropFilter: theme.blur.medium,
            backdropFilter: theme.blur.medium,
            borderBottom: `${theme.border.width} ${theme.border.style} ${theme.vars.palette.divider}`,
            position: 'sticky',
            top: 0,
            zIndex: 10,
          },
          '& .MuiDataGrid-virtualScroller': {
            marginTop: '0 !important',
            overflow: 'auto',
          },
        }),
        columnHeaders: ({ theme }: { theme: OxygenTheme }) => ({
          backgroundColor: theme.vars.palette.action.hover,
          WebkitBackdropFilter: theme.blur.medium,
          backdropFilter: theme.blur.medium,
          borderBottom: `${theme.border.width} ${theme.border.style} ${theme.vars.palette.divider}`,
        }),
        columnHeader: {
          backgroundColor: 'transparent',
        },
        cell: ({ theme }: { theme: OxygenTheme }) => ({
          borderBottom: `${theme.border.width} ${theme.border.style} ${theme.vars.palette.divider}`,
          backgroundColor: 'transparent',
        }),
      },
    },
  },
};

const DefaultTheme = createOxygenTheme(DefaultThemeConfig, OxygenThemeBase);

export default DefaultTheme;
