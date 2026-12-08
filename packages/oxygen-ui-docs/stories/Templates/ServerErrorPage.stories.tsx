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

import { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import React from 'react';
import { ErrorPage, SERVER_ERROR } from './ErrorPageTemplate';

const meta: Meta = {
  // One story named as the template, so the sidebar shows it as a single entry under Templates
  title: 'Templates/500 Error Page',
  // Templates are full pages: one preview each, no docs page
  tags: ['!autodocs', 'dev'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '500 Error Page',
  render: () => <ErrorPage {...SERVER_ERROR} />,
  play: async ({ canvas }) => {
    // An error that may pass on its own offers Retry in place of going home
    await expect(canvas.getByRole('button', { name: 'Retry' })).toBeVisible();
    await expect(canvas.queryByRole('button', { name: 'Go to homepage' })).toBeNull();
  },
};
