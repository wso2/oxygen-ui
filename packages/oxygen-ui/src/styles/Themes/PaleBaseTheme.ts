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

import type {} from '@mui/x-data-grid/themeAugmentation';
import OxygenThemeBase, { type TextShadePalette } from '../OxygenThemeBase';
import { createOxygenTheme } from '../../utils/createOxygenTheme';
import type { OxygenTheme } from '../OxygenThemeBase';

// Extend the TypeBackground interface to include acrylic
declare module '@mui/material/styles' {
  interface TypeBackground {
    acrylic?: string;
  }
}

/**
 * PaleBaseTheme - Base theme for flat design with solid colors and no blur effects
 * Features: Clean minimalist design, solid colors, no blur effects, minimal shadows
 * This base theme contains all common flat design component styles.
 * Extend this theme to create color variants (PaleGray, PaleIndigo, etc.)
 */
/**
 * The variant's shade of a palette colour. Each Pale variant sets `TextShade` in its colour schemes:
 * the colours it draws as text, states and focused outlines where its palette `main` is too light or
 * too dark (4.5:1 for text, 3:1 for states, WCAG 1.4.3 and 1.4.11). Each is a CSS variable that follows
 * the active colour scheme, so a product's own `sx` colour still wins. Undefined (MUI's colour) for others.
 */
const shade = (theme: OxygenTheme, color: unknown): string | undefined =>
  typeof color === 'string' ? theme.vars?.palette.TextShade?.[color as keyof TextShadePalette] : undefined;

const createPaleBaseConfig = () => {
  return {
    shape: {
      borderRadius: 8,
    },
    components: {
      MuiTypography: {
        styleOverrides: {
          root: ({ theme, ownerState }: { theme: OxygenTheme; ownerState: { color?: string } }) => ({ color: shade(theme, ownerState.color) }),
        },
      },
      MuiChip: {
        styleOverrides: {
          outlined: ({ theme, ownerState }: { theme: OxygenTheme; ownerState: { color?: string } }) => ({ color: shade(theme, ownerState.color) }),
        },
      },
      // Not `root`: the base theme styles the tab root, and this override would replace it
      MuiTab: {
        styleOverrides: {
          textColorPrimary: ({ theme }: { theme: OxygenTheme }) => ({ '&.Mui-selected': { color: shade(theme, 'primary') } }),
          textColorSecondary: ({ theme }: { theme: OxygenTheme }) => ({
            '&.Mui-selected': { color: shade(theme, 'secondary') },
          }),
        },
      },
      MuiBottomNavigationAction: {
        styleOverrides: {
          root: ({ theme }: { theme: OxygenTheme }) => ({ '&.Mui-selected': { color: shade(theme, 'primary') } }),
        },
      },
      MuiToggleButton: {
        styleOverrides: {
          root: ({ theme, ownerState }: { theme: OxygenTheme; ownerState: { color?: string } }) => ({
            // MUI's 54% black (`action.active`) is below 4.5:1 on grey backgrounds
            color: theme.vars!.palette.text.secondary,
            '&.Mui-selected': { color: shade(theme, ownerState.color) },
          }),
        },
      },
      MuiCheckbox: {
        styleOverrides: {
          root: ({ theme, ownerState }: { theme: OxygenTheme; ownerState: { color?: string } }) => ({
            '&.Mui-checked, &.MuiCheckbox-indeterminate': { color: shade(theme, ownerState.color ?? 'primary') },
          }),
        },
      },
      MuiRadio: {
        styleOverrides: {
          root: ({ theme, ownerState }: { theme: OxygenTheme; ownerState: { color?: string } }) => ({
            '&.Mui-checked': { color: shade(theme, ownerState.color ?? 'primary') },
          }),
        },
      },
      MuiSwitch: {
        styleOverrides: {
          switchBase: ({ theme, ownerState }: { theme: OxygenTheme; ownerState: { color?: string } }) => ({
            '&.Mui-checked': { color: shade(theme, ownerState.color ?? 'primary') },
          }),
        },
      },
      MuiSlider: {
        styleOverrides: {
          root: ({ theme, ownerState }: { theme: OxygenTheme; ownerState: { color?: string } }) => ({ color: shade(theme, ownerState.color ?? 'primary') }),
        },
      },
      MuiAvatar: {
        styleOverrides: {
          root: ({ theme }: { theme: OxygenTheme }) => ({
            backgroundColor: theme.vars!.palette.secondary.main,
            // The secondary fill's own text colour: text.primary is 3.5:1 on it in light mode
            color: theme.vars!.palette.secondary.contrastText,
          }),
        },
      },
      MuiButton: {
        styleOverrides: {
          text: ({ theme, ownerState }: { theme: OxygenTheme; ownerState: { color?: string } }) => ({ color: shade(theme, ownerState.color) }),
          outlined: ({ theme, ownerState }: { theme: OxygenTheme; ownerState: { color?: string } }) => ({ color: shade(theme, ownerState.color) }),
          root: {
            borderRadius: 4,
            textTransform: 'none',
            fontWeight: 400,
          },
        },
        variants: [
          // MUI v9 no longer applies combined keys such as `containedPrimary`, so each variant and colour pair
          // is matched here.
          {
            props: { variant: 'contained', color: 'primary' },
            style: ({ theme }: { theme: OxygenTheme }) => ({
              '&:not(:disabled)': {
                // Flat design with subtle gradient
                background: `${theme.gradient.primary} !important`,
                color: `${theme.vars!.palette.primary.contrastText} !important`,
                '&:hover': {
                  background: `${theme.gradient.primary} !important`,
                  opacity: 0.9,
                  color: `${theme.vars!.palette.primary.contrastText} !important`,
                },
              }
            }),
          },
          {
            props: { variant: 'outlined', color: 'primary' },
            style: ({ theme }: { theme: OxygenTheme }) => ({
              // Flat design - solid borders and colors
              borderColor: theme.vars!.palette.primary.main,
              color: shade(theme, 'primary'),
              '&:hover': {
                borderColor: theme.vars!.palette.primary.dark,
                backgroundColor: theme.vars!.palette.action.hover,
                color: theme.vars!.palette.primary.dark,
              },
            }),
          },
          {
            props: { variant: 'contained', color: 'secondary' },
            style: ({ theme }: { theme: OxygenTheme }) => ({
              // Flat design - solid colors
              backgroundColor: theme.vars!.palette.secondary.main,
              color: theme.vars!.palette.secondary.contrastText,
              '&:hover': {
                backgroundColor: theme.vars!.palette.secondary.dark,
                color: theme.vars!.palette.secondary.contrastText,
              },
            }),
          },
          {
            props: { variant: 'outlined', color: 'secondary' },
            style: ({ theme }: { theme: OxygenTheme }) => ({
              borderColor: theme.vars!.palette.divider,
              color: theme.vars!.palette.text.primary,
              '&:hover': {
                borderColor: theme.vars!.palette.text.secondary,
                backgroundColor: theme.palette.action.hover,
              },
            }),
          },
        ],
      },
      MuiFab: {
        styleOverrides: {
          primary: ({ theme }: { theme: OxygenTheme }) => ({
            // Flat design with subtle gradient
            background: theme.gradient.primary,
            color: theme.vars!.palette.primary.contrastText,
            '&:hover': {
              background: theme.gradient.primary,
              opacity: 0.9,
              color: theme.vars!.palette.primary.contrastText,
            },
          }),
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: ({ theme }: { theme: OxygenTheme }) => ({
            // Flat design - no blur, solid background
            background: theme.vars!.palette.background.paper,
          }),
        }
      },
      MuiDrawer: {
        styleOverrides: {
          paper: ({ theme }: { theme: OxygenTheme }) => ({
            // Paper background is already set by colorSchemes
            background: theme.vars!.palette.background.paper,
          }),
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: ({ theme }: { theme: OxygenTheme }) => ({
            // Flat design - solid background, no blur
            backgroundColor: `${theme.vars!.palette.background.paper} !important`,
            borderRadius: 0,
          }),
        },
        defaultProps: {
          color: 'transparent',
        },
      },
      MuiFormLabel: {
        styleOverrides: {
          root: ({ theme, ownerState }: { theme: OxygenTheme; ownerState: { color?: string } }) => ({
            '&.Mui-focused:not(.Mui-error)': { color: shade(theme, ownerState.color ?? 'primary') },
            fontSize: theme.typography.body2.fontSize,
            marginBottom: '2px'
          }),
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: ({ theme }: { theme: OxygenTheme }) => ({
            borderRadius: theme.shape.borderRadius,
            // Flat design - solid background, no blur, minimal shadow
            border: `${theme.border.width} ${theme.border.style} ${theme.vars!.palette.divider}`,
            backgroundColor: theme.vars!.palette.background.paper,
            boxShadow: 'none',
          }),
        }
      },
      MuiPopover: {
        styleOverrides: {
          paper: ({ theme }: { theme: OxygenTheme }) => ({
            // Flat design - solid background
            background: theme.vars!.palette.background.paper,
          })
        }
      },
      MuiCard: {
        styleOverrides: {
          root: ({ theme }: { theme: OxygenTheme }) => ({
            // Flat design - solid background
            backgroundColor: theme.vars!.palette.background.paper,
          }),
        }
      },
      MuiTextField: {
        defaultProps: { size: 'small' },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: ({ theme, ownerState }: { theme: OxygenTheme; ownerState: { color?: string } }) => ({
            '&.Mui-focused:not(.Mui-error) .MuiOutlinedInput-notchedOutline': {
              borderColor: shade(theme, ownerState.color ?? 'primary'),
            },
            fontSize: theme.typography.body2.fontSize,
            borderRadius: 8,
            // Flat design - solid background
            backgroundColor: theme.vars!.palette.background.paper,
          }),
          notchedOutline: ({ theme }: { theme: OxygenTheme }) => ({
            borderWidth: 1,
            // The field's only outline: 3:1 against the surface (WCAG 1.4.11), unlike `divider`
            borderColor: `rgba(${theme.vars!.palette.common.onBackgroundChannel} / 0.46)`,
          }),
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: ({ theme }: { theme: OxygenTheme }) => ({
            fontSize: theme.typography.body2.fontSize,
          }),
        },
      },
      MuiLink: {
        styleOverrides: {
          root: ({ theme }: { theme: OxygenTheme }) => ({
            // Flat design - solid link colors
            color: shade(theme, 'primary'),
            // Underlined, so a link in a sentence stands apart by more than color (WCAG 1.4.1)
            textDecoration: 'underline',
            '&:hover': {
              color: theme.vars!.palette.primary.dark,
              textDecorationThickness: 2,
            },
          }),
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: ({ theme }: { theme: OxygenTheme }) => ({
            borderRadius: 8,
            '&.Mui-selected': {
              // Flat design - solid selected background
              backgroundColor: theme.vars!.palette.action.selected,
              '&:hover': {
                backgroundColor: theme.vars!.palette.action.hover,
              },
            },
          }),
        },
      },
      MuiTableRow: {
        styleOverrides: {
          root: ({ theme }: { theme: OxygenTheme }) => ({
            '&.Mui-selected': {
              backgroundColor: theme.vars!.palette.action.selected,
              '&:hover': {
                backgroundColor: theme.vars!.palette.action.hover,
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
              // Flat design - solid background, no blur
              backgroundColor: theme.vars!.palette.action.hover,
              borderBottom: `${theme.border.width} ${theme.border.style} ${theme.vars!.palette.divider}`,
              position: 'sticky',
              top: 0,
              zIndex: 10,
            },
            '& .MuiDataGrid-virtualScroller': {
              marginTop: '0 !important',
              overflow: 'auto',
            }
          }),
          columnHeaders: ({ theme }: { theme: OxygenTheme }) => ({
            // Flat design - solid background, no blur
            backgroundColor: theme.vars!.palette.action.hover,
            borderBottom: `${theme.border.width} ${theme.border.style} ${theme.vars!.palette.divider}`,
          }),
          columnHeader: {
            backgroundColor: 'transparent',
          },
          cell: ({ theme }: { theme: OxygenTheme }) => ({
            borderBottom: `${theme.border.width} ${theme.border.style} ${theme.vars!.palette.divider}`,
            backgroundColor: 'transparent',
          }),
        },
      },
    },
  };
};

// LowColor base theme uses subtle gradients for primary elements
const lowColorBaseGradient = {
  gradient: {
    primary: 'linear-gradient(90deg, var(--oxygen-palette-primary-main) 0%, var(--oxygen-palette-primary-dark) 100%)',
  },
};

const PaleBaseTheme = createOxygenTheme(createPaleBaseConfig(), OxygenThemeBase);

Object.assign(PaleBaseTheme, lowColorBaseGradient);
if (PaleBaseTheme.vars) {
  Object.assign(PaleBaseTheme.vars, lowColorBaseGradient);
}

export default PaleBaseTheme;
