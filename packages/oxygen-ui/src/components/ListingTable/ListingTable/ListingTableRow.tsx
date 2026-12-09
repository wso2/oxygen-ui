/*
 * Copyright (c) 2026, WSO2 LLC. (http://www.wso2.com).
 *
 * WSO2 LLC. licenses this file to you under the Apache License,
 * Version 2.0 (the "License"); you may not use this file except
 * in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

import { ReactElement } from 'react';
import MuiTableRow, { TableRowProps as MuiTableRowProps } from '@mui/material/TableRow';
import { styled } from '@mui/material/styles';
import { ListingTableVariant } from '../shared/types';
import type { OxygenTheme } from '../../../styles/OxygenThemeBase';

export interface ListingTableRowProps extends MuiTableRowProps {
  /**
   * Make the row clickable with pointer cursor
   * @default false
   */
  clickable?: boolean;
  /**
   * Display variant - controls card-like styling
   * When 'card', applies rounded corners and border
   * @default 'table'
   */
  variant?: ListingTableVariant;
}

interface StyledTableRowProps {
  clickable?: boolean;
  variant?: ListingTableVariant;
}

const StyledTableRow = styled(MuiTableRow, {
  shouldForwardProp: (prop) => !['clickable', 'variant'].includes(prop as string),
})<StyledTableRowProps>(({ theme: muiTheme, clickable, variant = 'table' }) => {
  const theme = muiTheme as OxygenTheme;
  const borderRadius = 8;

  // The cells draw the card's outline, in the divider colour that outlined cards use, so card rows and cards
  // match in every theme and colour scheme.
  const cellBorders = (borderColor: string) => ({
    '& .MuiTableCell-root': {
      borderTop: `1px solid ${borderColor}`,
      borderBottom: `1px solid ${borderColor}`,
      '&:first-of-type': {
        borderLeft: `1px solid ${borderColor}`,
      },
      '&:last-of-type': {
        borderRight: `1px solid ${borderColor}`,
      },
    },
  });

  return {
    ...(clickable && {
      cursor: 'pointer',
    }),
    // Card variant specific styles
    ...(variant === 'card' && (() => {
      return {
        // Use acrylic background for glassmorphism effect, consistent with MuiCard/MuiPaper
        backgroundColor: theme.vars?.palette.background.acrylic ?? (theme.vars || theme).palette.background.paper,
        backdropFilter: theme.blur?.light,
        WebkitBackdropFilter: theme.blur?.light,
        borderRadius,
        // `& >` keeps this key apart from the cell borders' `& .MuiTableCell-root`, so the two merge
        '& > .MuiTableCell-root': {
          backgroundColor: 'transparent',
          '&:first-of-type': {
            borderTopLeftRadius: borderRadius,
            borderBottomLeftRadius: borderRadius,
          },
          '&:last-of-type': {
            borderTopRightRadius: borderRadius,
            borderBottomRightRadius: borderRadius,
          },
        },
        ...cellBorders((theme.vars || theme).palette.divider),
        '&:hover': {
          backgroundColor: (theme.vars || theme).palette.action.hover,
        },
      };
    })()),
    // Table variant - remove last child border
    ...(variant === 'table' && {
      '&:last-child td, &:last-child th': {
        border: 0,
      },
    }),
  };
});

export function ListingTableRow({
  clickable = false,
  variant = 'table',
  children,
  ...props
}: ListingTableRowProps): ReactElement {
  return (
    <StyledTableRow clickable={clickable} variant={variant} {...props}>
      {children}
    </StyledTableRow>
  );
}

export default ListingTableRow;
