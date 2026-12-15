/**
 * Copyright (c) 2025, WSO2 LLC. (https://www.wso2.com).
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

import React, { useId } from 'react';
import { Card, ButtonBase, Box, styled, BoxProps } from '@mui/material';

type CardProps = React.ComponentProps<typeof Card>

export interface CardButtonProps extends Omit<CardProps, 'onClick'> {
  alignItems?: 'flex-start' | 'center' | 'flex-end'
  children: React.ReactNode
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void
  disabled?: boolean
  /** Marks the card as chosen, as in a set of options. Announced as a pressed toggle when set. */
  selected?: boolean
  /** Accessible name of the card's button. Defaults to the card's text. */
  'aria-label'?: string
}

interface StyledCardButtonProps extends Omit<CardProps, 'selected' | 'disabled'> {
  selected?: boolean
  disabled?: boolean
}

/** Class of the element that receives clicks and focus: a button covering the whole card. */
const ACTION_CLASS = 'OxygenCardButton-action';
/** Class of the hints and actions slot (`DisappearingCardButtonContent`). */
const DISAPPEARING_CLASS = 'creation-flow-card-actions';

const StyledCardButton = styled(Card, {
  shouldForwardProp: (prop) => prop !== 'selected' && prop !== 'disabled',
})<StyledCardButtonProps>(({ theme, selected, disabled }) => ({
  position: 'relative',
  display: 'flex',
  textAlign: 'left',
  transition: 'all 0.3s ease',
  cursor: disabled ? 'default' : 'pointer',
  "&.MuiCard-root": {
    backgroundColor: selected
      ? (theme.vars || theme).palette.background.paper
      : (theme.vars || theme).palette.background.default,
    // The selected border is a state indicator: 3:1 against the surface (WCAG 1.4.11), which the darker
    // primary reaches in light mode and `main` in dark mode
    borderColor: selected ? (theme.vars || theme).palette.primary.dark : undefined,
    ...(selected && theme.applyStyles('dark', { borderColor: (theme.vars || theme).palette.primary.main })),
  },
  [`.${DISAPPEARING_CLASS}`]: {
    opacity: 0,
    transition: 'opacity 0.3s ease',
  },
  // The card's button has the keyboard focus: outline the whole card
  [`&:has(.${ACTION_CLASS}.Mui-focusVisible)`]: {
    outline: `2px solid ${(theme.vars || theme).palette.primary.dark}`,
    // The darker primary reaches 3:1 on light surfaces (WCAG 1.4.11), as `main` does on dark ones
    ...theme.applyStyles('dark', { outlineColor: (theme.vars || theme).palette.primary.main }),
    outlineOffset: 2,
    [`.${DISAPPEARING_CLASS}`]: { opacity: 1 },
  },
  '&:hover': {
    [`.${DISAPPEARING_CLASS}`]: {
      opacity: disabled ? 0 : 1,
    },
    ...(!disabled && {
      borderColor: (theme.vars || theme).palette.primary.main,
      boxShadow: theme.shadows[1],
    }),
  },
}));

/**
 * A card that acts as one button, such as an option in a creation flow.
 *
 * The card is not itself a `<button>`: a button covering the card takes clicks and keyboard focus,
 * named by the card's text, and the content sits on top of it. So the content may hold its own
 * buttons and links, which stay separate controls instead of controls nested inside a button
 * (WCAG 4.1.2). Text and icons pass clicks through to the card's button; focusable elements and
 * `DisappearingCardButtonContent` keep their own.
 */
export const CardButton = React.forwardRef<HTMLDivElement, CardButtonProps>(function CardButton(props, ref) {
  const {
    disabled,
    selected,
    alignItems = 'flex-start',
    onClick,
    children,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
    'aria-describedby': ariaDescribedBy,
    ...rest
  } = props;
  const contentId = useId();

  return (
    <StyledCardButton ref={ref} selected={selected} disabled={disabled} {...rest}>
      <ButtonBase
        className={ACTION_CLASS}
        onClick={onClick}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabel ? undefined : (ariaLabelledBy ?? contentId)}
        aria-describedby={ariaDescribedBy}
        aria-pressed={selected === undefined ? undefined : selected}
        sx={{ position: 'absolute', inset: 0, zIndex: 0, borderRadius: 'inherit' }}
      />
      <Box
        id={contentId}
        sx={{
          position: 'relative',
          zIndex: 1,
          flex: 1,
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems,
          // Clicks on text and icons go through to the card's button
          pointerEvents: 'none',
          [`& a, & button, & input, & select, & textarea, & label, & [role="button"], & [tabindex]:not([tabindex="-1"]), & .${DISAPPEARING_CLASS}`]:
            { pointerEvents: 'auto' },
        }}
      >
        {children}
      </Box>
    </StyledCardButton>
  );
});

export const DisappearingCardButtonContent = (props: BoxProps) => (
  <Box className={DISAPPEARING_CLASS} {...props} />
);

export {CardHeader, CardContent, CardActions, CardMedia} from "@mui/material";
