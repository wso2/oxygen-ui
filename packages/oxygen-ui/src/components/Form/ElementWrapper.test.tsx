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

import * as React from 'react';
import { describe, it, expect, afterEach } from 'vitest';
import { render, cleanup, screen, fireEvent } from '@testing-library/react';
import MenuItem from '@mui/material/MenuItem';
import OutlinedInput from '@mui/material/OutlinedInput';
import Select from '@mui/material/Select';
import TextField from '../TextField';
import { ElementWrapper } from './ElementWrapper';

afterEach(() => {
  cleanup();
});

describe('Form.ElementWrapper', () => {
  it.each([
    [
      'select',
      () => (
        <Select value="choreo-labs" onChange={() => {}}>
          <MenuItem value="choreo-labs">choreo-labs</MenuItem>
        </Select>
      ),
      'combobox',
    ],
    ['text input', () => <OutlinedInput id="organization" />, 'textbox'],
  ])('keeps the label unfocused when its %s is focused', (_, renderField, role) => {
    const { container } = render(
      <ElementWrapper label="Organization" name="organization">
        {renderField()}
      </ElementWrapper>
    );

    fireEvent.focus(screen.getByRole(role));

    expect(container.querySelector('.MuiInputBase-root')?.classList.contains('Mui-focused')).toBe(true);
    expect(screen.getByText('Organization').classList.contains('Mui-focused')).toBe(false);
  });

  it.each([
    [
      'select',
      () => (
        <Select value="choreo-labs" onChange={() => {}}>
          <MenuItem value="choreo-labs">choreo-labs</MenuItem>
        </Select>
      ),
      'combobox',
    ],
    ['input', () => <OutlinedInput id="organization" />, 'textbox'],
    ['text field', () => <TextField id="organization" />, 'textbox'],
    ['native input', () => <input id="organization" />, 'textbox'],
  ])('describes its %s with the error message, and marks it invalid', (_, renderField, role) => {
    render(
      <ElementWrapper label="Organization" name="organization" helperText="Enter an organization" error>
        {renderField()}
      </ElementWrapper>
    );

    const field = screen.getByRole(role);
    expect(field.getAttribute('aria-describedby')?.split(' ')).toContain('organization-helper-text');
    expect(document.getElementById('organization-helper-text')?.textContent).toBe('Enter an organization');
    expect(field.getAttribute('aria-invalid')).toBe('true');
  });

  it('keeps the ids a field is already described by', () => {
    render(
      <ElementWrapper label="Organization" name="organization" helperText="Hint">
        <input id="organization" aria-describedby="other" />
      </ElementWrapper>
    );

    expect(screen.getByRole('textbox').getAttribute('aria-describedby')).toBe('other organization-helper-text');
  });

  it('renders no helper text, and no description, without helperText', () => {
    render(
      <ElementWrapper label="Organization" name="organization">
        <input id="organization" />
      </ElementWrapper>
    );

    expect(screen.getByRole('textbox').hasAttribute('aria-describedby')).toBe(false);
    expect(document.getElementById('organization-helper-text')).toBeNull();
  });

  it('marks a required field', () => {
    render(
      <ElementWrapper label="Organization" name="organization" required>
        <TextField id="organization" />
      </ElementWrapper>
    );

    expect(screen.getByRole('textbox').hasAttribute('required')).toBe(true);
  });
});
