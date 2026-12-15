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
import { describe, it, expect, afterEach, vi } from 'vitest';
import { render, cleanup, screen } from '@testing-library/react';
import Tooltip from '@mui/material/Tooltip';
import IconButton from './IconButton';
import { getAccessibleName } from '../../hooks/useAccessibleNameWarning/useAccessibleNameWarning';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const Icon = () => <svg aria-hidden="true" />;

describe('IconButton', () => {
  it('is named by aria-label', () => {
    render(<IconButton aria-label="Delete"><Icon /></IconButton>);

    expect(screen.getByRole('button', { name: 'Delete' })).toBeTruthy();
  });

  it('forwards its ref', () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(<IconButton ref={ref} aria-label="Delete"><Icon /></IconButton>);

    expect(ref.current?.tagName).toBe('BUTTON');
  });

  it('does not warn when it has a name', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(<IconButton aria-label="Delete"><Icon /></IconButton>);

    expect(warn).not.toHaveBeenCalled();
  });

  it('does not warn when a plain-text Tooltip names it', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(
      <Tooltip title="Delete">
        {/* @ts-expect-error -- the types ask for an explicit name; the Tooltip gives one at runtime */}
        <IconButton><Icon /></IconButton>
      </Tooltip>,
    );

    expect(warn).not.toHaveBeenCalled();
  });

  it('warns in development when it has no name', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    // @ts-expect-error -- an icon-only button without a name is what the types rule out
    render(<IconButton><Icon /></IconButton>);

    expect(warn).toHaveBeenCalledTimes(1);
    expect(String(warn.mock.calls[0][0])).toContain('IconButton has no accessible name');
  });
});

describe('getAccessibleName', () => {
  it.each([
    ['aria-label', '<button aria-label="Close"></button>', 'Close'],
    ['text', '<button>Save <svg aria-hidden="true"></svg></button>', 'Save'],
    ['title', '<button title="Help"></button>', 'Help'],
    ['nothing but a hidden icon', '<button><span aria-hidden="true">x</span></button>', ''],
  ])('reads the name from %s', (_, html, name) => {
    document.body.innerHTML = html;

    expect(getAccessibleName(document.body.firstElementChild!)).toBe(name);
  });

  it('reads the name from aria-labelledby', () => {
    document.body.innerHTML = '<span id="l">Rename</span><button aria-labelledby="l"></button>';

    expect(getAccessibleName(document.querySelector('button')!)).toBe('Rename');
  });
});
