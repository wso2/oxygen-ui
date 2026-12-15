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

import * as React from 'react';
import { describe, it, expect, afterEach, vi } from 'vitest';
import { render, cleanup, screen, fireEvent } from '@testing-library/react';
import { CardButton, CardContent, CardActions } from './CardButton';

afterEach(() => {
  cleanup();
});

const renderCard = (props: Partial<React.ComponentProps<typeof CardButton>> = {}) =>
  render(
    <CardButton {...props}>
      <CardContent>Service</CardContent>
      <CardActions>
        <button type="button">Learn more</button>
      </CardActions>
    </CardButton>,
  );

describe('Form.CardButton', () => {
  it('is a button named by the card text', () => {
    renderCard();

    expect(screen.getByRole('button', { name: 'Service Learn more' })).toBeTruthy();
  });

  it('does not nest the card content controls inside its button', () => {
    renderCard();

    const cardButton = screen.getByRole('button', { name: 'Service Learn more' });
    const inner = screen.getByRole('button', { name: 'Learn more' });
    expect(cardButton.contains(inner)).toBe(false);
  });

  it('calls onClick when the card button is clicked', () => {
    const onClick = vi.fn();
    renderCard({ onClick });

    fireEvent.click(screen.getByRole('button', { name: 'Service Learn more' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('uses aria-label as the name when given', () => {
    renderCard({ 'aria-label': 'Create a service' });

    expect(screen.getByRole('button', { name: 'Create a service' })).toBeTruthy();
  });

  it('exposes selected as a pressed toggle', () => {
    renderCard({ selected: true, 'aria-label': 'Service' });

    expect(screen.getByRole('button', { name: 'Service' }).getAttribute('aria-pressed')).toBe('true');
  });

  it('leaves aria-pressed out when selected is not set', () => {
    renderCard({ 'aria-label': 'Service' });

    expect(screen.getByRole('button', { name: 'Service' }).hasAttribute('aria-pressed')).toBe(false);
  });

  it('disables the card button', () => {
    renderCard({ disabled: true, 'aria-label': 'Service' });

    expect((screen.getByRole('button', { name: 'Service' }) as HTMLButtonElement).disabled).toBe(true);
  });

  it('forwards its ref to the card', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <CardButton ref={ref} aria-label="Service">
        Service
      </CardButton>,
    );

    expect(ref.current?.classList.contains('MuiCard-root')).toBe(true);
  });
});
