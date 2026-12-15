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

import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn } from 'storybook/test'
import { Box, IconButton, Stack, Tooltip, Typography } from '@wso2/oxygen-ui'
import { PencilIcon, SettingsIcon, Trash2Icon, XIcon } from '@wso2/oxygen-ui-icons-react'
import React from 'react'

/**
 * A button that shows only an icon. An icon has no text for a screen reader to
 * read, so Oxygen UI's `IconButton` requires a name: `aria-label`, or
 * `aria-labelledby` pointing at visible text. TypeScript reports an
 * `IconButton` without one, and in development the component also warns when
 * the rendered button has no name.
 */
const meta: Meta<typeof IconButton> = {
  component: IconButton,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Wraps the MUI icon button and requires an accessible name (WCAG 4.1.2). ' +
          'A `Tooltip` does not name the button: give it the same text as `aria-label`.\n\n' +
          'Read the MUI documentation for the full API: ' +
          '[https://mui.com/material-ui/react-button/#icon-button](https://mui.com/material-ui/react-button/#icon-button)',
      },
    },
  },
  args: {
    'aria-label': 'Edit',
    onClick: fn(),
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof IconButton>

export const Default: Story = {
  render: args => (
    <IconButton {...args}>
      <PencilIcon size={20} />
    </IconButton>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Edit' }))
    await expect(args.onClick).toHaveBeenCalledTimes(1)
  },
}

export const Colors: Story = {
  render: () => (
    <Stack direction="row" spacing={1}>
      <IconButton aria-label="Edit">
        <PencilIcon size={20} />
      </IconButton>
      <IconButton color="primary" aria-label="Settings">
        <SettingsIcon size={20} />
      </IconButton>
      <IconButton color="secondary" aria-label="Close">
        <XIcon size={20} />
      </IconButton>
      <IconButton color="error" aria-label="Delete">
        <Trash2Icon size={20} />
      </IconButton>
    </Stack>
  ),
}

export const Sizes: Story = {
  render: () => (
    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
      <IconButton size="small" aria-label="Edit (small)">
        <PencilIcon size={16} />
      </IconButton>
      <IconButton size="medium" aria-label="Edit (medium)">
        <PencilIcon size={20} />
      </IconButton>
      <IconButton size="large" aria-label="Edit (large)">
        <PencilIcon size={24} />
      </IconButton>
    </Stack>
  ),
}

export const Disabled: Story = {
  args: { disabled: true },
  render: args => (
    <IconButton {...args} aria-label="Delete">
      <Trash2Icon size={20} />
    </IconButton>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Delete' })).toBeDisabled()
  },
}

/**
 * A tooltip shows the name to sighted mouse users. The button still needs
 * `aria-label`, with the same text.
 */
export const WithTooltip: Story = {
  render: args => (
    <Tooltip title="Settings">
      <IconButton {...args} aria-label="Settings">
        <SettingsIcon size={20} />
      </IconButton>
    </Tooltip>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Settings' })).toBeInTheDocument()
  },
}

/**
 * When text on screen already names the action, point at it with
 * `aria-labelledby` instead of repeating it in `aria-label`.
 */
export const LabelledByVisibleText: Story = {
  render: () => (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Typography id="api-key-heading" variant="body1">
        Remove API key
      </Typography>
      <IconButton aria-labelledby="api-key-heading" color="error">
        <Trash2Icon size={20} />
      </IconButton>
    </Box>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Remove API key' })).toBeInTheDocument()
  },
}
