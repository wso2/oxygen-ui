/*
 * Copyright (c) 2026, WSO2 LLC. (https://www.wso2.com).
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

import * as React from 'react';
import MuiIconButton, { type IconButtonProps as MuiIconButtonProps } from '@mui/material/IconButton';
import { useForkRef } from '@mui/material/utils';
import { useAccessibleNameWarning } from '../../hooks/useAccessibleNameWarning/useAccessibleNameWarning';

/**
 * What an icon-only button is called by screen readers: an `aria-label`, or `aria-labelledby` pointing
 * at visible text. A `Tooltip` around the button is not enough, since its title names the button only
 * when it is plain text and `describeChild` is off.
 */
export type IconButtonAccessibleName =
  | { 'aria-label': string; 'aria-labelledby'?: string }
  | { 'aria-labelledby': string; 'aria-label'?: string };

export type IconButtonProps<
  RootComponent extends React.ElementType = 'button',
  AdditionalProps = object,
> = MuiIconButtonProps<RootComponent, AdditionalProps> & IconButtonAccessibleName;

/**
 * MUI's IconButton, with an accessible name required (WCAG 4.1.2): an icon alone tells a screen
 * reader nothing, so the button must have an `aria-label` or `aria-labelledby`. In development builds
 * it also warns in the console when the rendered button has no name, for code the types don't reach.
 */
const IconButton = React.forwardRef<HTMLButtonElement, MuiIconButtonProps & Partial<IconButtonAccessibleName>>(
  function IconButton(props, ref) {
    const ownRef = React.useRef<HTMLButtonElement>(null);
    const handleRef = useForkRef(ref, ownRef);
    useAccessibleNameWarning(ownRef, 'IconButton');

    return <MuiIconButton ref={handleRef} {...props} />;
  },
) as <RootComponent extends React.ElementType = 'button'>(
  props: IconButtonProps<RootComponent> & { ref?: React.Ref<HTMLButtonElement> },
) => React.JSX.Element;

export default IconButton;
