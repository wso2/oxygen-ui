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

import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import {
  Button,
  IconButton,
  InputAdornment,
  Box,
  TextField,
  Select,
  MenuItem,
  Autocomplete,
  Form,
} from '@wso2/oxygen-ui'
import { PencilIcon, GitBranchIcon, BoxIcon } from '@wso2/oxygen-ui-icons-react'

/**
 * Individual form elements and components for building custom forms.
 * This collection includes text inputs, selects, autocomplete, typography, stacks, and card buttons.
 *
 * Built using MUI components with Form wrappers for consistent styling.
 */
const meta: Meta = {
  title: 'App Elements/Form Elements',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A collection of individual form elements and components. \n\n' +
          'Use these building blocks to create custom forms with consistent styling and behavior.',
      },
    },
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj

// ========================================
// Text Input Components
// ========================================

/**
 * TextInput - Basic text input with label
 */
export const TextInputBasic: Story = {
  render: () => {
    const [value, setValue] = useState('')
    return (
      <Box sx={{ maxWidth: 400 }}>
        <Form.ElementWrapper label="Display Name" name="displayName">
          <TextField
            id="displayName"
            placeholder="Enter display name"
            value={value}
            onChange={e => setValue(e.target.value)}
            fullWidth
          />
        </Form.ElementWrapper>
      </Box>
    )
  },
}

/**
 * TextInput - With icon adornment
 */
export const TextInputWithAdornment: Story = {
  render: () => {
    const [value, setValue] = useState('/')
    return (
      <Box sx={{ maxWidth: 400 }}>
        <Form.ElementWrapper label="Component Directory" name="componentDirectory">
          <TextField
            id="componentDirectory"
            value={value}
            onChange={e => setValue(e.target.value)}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton size="small" edge="end" aria-label="Edit component directory">
                      <PencilIcon size={16} />
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
            fullWidth
          />
        </Form.ElementWrapper>
      </Box>
    )
  },
}

/**
 * TextInput - Helper text. ElementWrapper links the text to the field with
 * `aria-describedby`, so a screen reader reads it with the field.
 */
export const TextInputWithHelperText: Story = {
  render: () => {
    const [value, setValue] = useState('')
    return (
      <Box sx={{ maxWidth: 400 }}>
        <Form.ElementWrapper
          label="Display Name"
          name="displayNameHelp"
          helperText="Shown to other members of your organization."
        >
          <TextField
            id="displayNameHelp"
            value={value}
            onChange={e => setValue(e.target.value)}
            fullWidth
          />
        </Form.ElementWrapper>
      </Box>
    )
  },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Display Name' })
    await expect(input).toHaveAccessibleDescription('Shown to other members of your organization.')
    await expect(input).not.toBeInvalid()
  },
}

/**
 * TextInput - Required field with an error. The field is marked invalid and
 * the error message is its description.
 */
export const TextInputWithError: Story = {
  render: () => {
    const [value, setValue] = useState('')
    return (
      <Box sx={{ maxWidth: 400 }}>
        <Form.ElementWrapper
          label="Display Name"
          name="displayNameError"
          helperText="Enter a display name."
          error
          required
        >
          <TextField
            id="displayNameError"
            value={value}
            onChange={e => setValue(e.target.value)}
            fullWidth
          />
        </Form.ElementWrapper>
      </Box>
    )
  },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: /Display Name/ })
    await expect(input).toBeInvalid()
    await expect(input).toBeRequired()
    await expect(input).toHaveAccessibleDescription('Enter a display name.')
  },
}

/**
 * SelectInput - Required select with an error.
 */
export const SelectInputWithError: Story = {
  render: () => {
    const [value, setValue] = useState('')
    return (
      <Box sx={{ maxWidth: 400 }}>
        <Form.ElementWrapper
          label="Organization"
          name="organizationError"
          helperText="Select an organization."
          error
          required
        >
          <Select
            id="organizationError"
            value={value}
            onChange={e => setValue(e.target.value as string)}
            displayEmpty
            fullWidth
          >
            <MenuItem value="">None</MenuItem>
            <MenuItem value="acme">Acme Corp</MenuItem>
            <MenuItem value="globex">Globex</MenuItem>
          </Select>
        </Form.ElementWrapper>
      </Box>
    )
  },
  play: async ({ canvas }) => {
    const select = canvas.getByRole('combobox', { name: /Organization/ })
    await expect(select).toHaveAccessibleDescription('Select an organization.')
  },
}

/**
 * TextInput - Multiline textarea
 */
export const TextInputMultiline: Story = {
  render: () => {
    const [value, setValue] = useState('')
    return (
      <Box sx={{ maxWidth: 400 }}>
        <Form.ElementWrapper label="Description" name="description">
          <TextField
            id="description"
            placeholder="Enter description here"
            value={value}
            onChange={e => setValue(e.target.value)}
            multiline
            minRows={3}
            fullWidth
          />
        </Form.ElementWrapper>
      </Box>
    )
  },
}

// ========================================
// Select Input Components
// ========================================

/**
 * SelectInput - Basic select dropdown
 */
export const SelectInputBasic: Story = {
  render: () => {
    const [value, setValue] = useState('choreo-labs')
    return (
      <Box sx={{ maxWidth: 400 }}>
        <Form.ElementWrapper label="Organization" name="organization">
          <Select
            id="organization"
            value={value}
            onChange={e => setValue(e.target.value as string)}
            fullWidth
          >
            <MenuItem value="choreo-labs">choreo-labs</MenuItem>
            <MenuItem value="asgardeo">asgardeo</MenuItem>
            <MenuItem value="choreo">choreo</MenuItem>
          </Select>
        </Form.ElementWrapper>
      </Box>
    )
  },
}

/**
 * SelectInput - With icon adornment
 */
export const SelectInputWithIcon: Story = {
  render: () => {
    const [value, setValue] = useState('main')
    return (
      <Box sx={{ maxWidth: 400 }}>
        <Form.ElementWrapper label="Branch" name="branch">
          <Select
            id="branch"
            value={value}
            onChange={e => setValue(e.target.value as string)}
            startAdornment={
              <InputAdornment position="start">
                <GitBranchIcon size={16} />
              </InputAdornment>
            }
            fullWidth
          >
            <MenuItem value="main">main</MenuItem>
            <MenuItem value="develop">develop</MenuItem>
            <MenuItem value="staging">staging</MenuItem>
            <MenuItem value="production">production</MenuItem>
          </Select>
        </Form.ElementWrapper>
      </Box>
    )
  },
}

// ========================================
// Autocomplete Input Components
// ========================================

/**
 * AutocompleteInput - Basic autocomplete with search
 */
export const AutocompleteInputBasic: Story = {
  render: () => {
    const options = ['React', 'Vue', 'Angular', 'Svelte', 'Ember', 'Backbone']
    const [value, setValue] = useState<string | null>(null)

    return (
      <Box sx={{ maxWidth: 400 }}>
        <Form.ElementWrapper label="Framework" name="framework">
          <Autocomplete
            id="framework"
            options={options}
            value={value}
            onChange={(_, newValue) => setValue(newValue)}
            renderInput={params => <TextField {...params} placeholder="Select a framework" />}
            fullWidth
          />
        </Form.ElementWrapper>
      </Box>
    )
  },
}

/**
 * AutocompleteInput - Multiple selection
 */
export const AutocompleteInputMultiple: Story = {
  render: () => {
    const options = ['Python', 'Java', 'JavaScript', 'Go', 'Rust', 'C++', 'Ruby', 'PHP']
    const [value, setValue] = useState<string[]>([])

    return (
      <Box sx={{ maxWidth: 400 }}>
        <Form.ElementWrapper label="Programming Languages" name="languages">
          <Autocomplete
            id="languages"
            options={options}
            value={value}
            onChange={(_, newValue) => setValue(newValue)}
            multiple
            renderInput={params => <TextField {...params} placeholder="Select languages" />}
            fullWidth
          />
        </Form.ElementWrapper>
      </Box>
    )
  },
}

// ========================================
// Typography Components
// ========================================

/**
 * Typography - Header component (h4 variant)
 */
export const TypographyHeader: Story = {
  render: () => <Form.Header>Create a Service</Form.Header>,
}

/**
 * Typography - Subheader component (h5 variant)
 */
export const TypographySubheader: Story = {
  render: () => <Form.Subheader>Repository Details</Form.Subheader>,
}

/**
 * Typography - Body component (body2 variant)
 */
export const TypographyBody: Story = {
  render: () => <Form.Body>Configure your repository settings for deployment</Form.Body>,
}

// ========================================
// Stack Layout Components
// ========================================

/**
 * Stack - Vertical layout with spacing
 */
export const StackVertical: Story = {
  render: () => (
    <Form.Stack>
      <Form.Header>Title</Form.Header>
      <Form.Subheader>Subtitle</Form.Subheader>
      <Form.Body>This is body text with consistent spacing between elements.</Form.Body>
      <Button variant="contained">Action Button</Button>
    </Form.Stack>
  ),
}

/**
 * Stack - Horizontal layout
 */
export const StackHorizontal: Story = {
  render: () => {
    const [org, setOrg] = useState('choreo-labs')
    const [repo, setRepo] = useState('banking-app')

    return (
      <Form.Stack direction="row" sx={{ maxWidth: 800 }}>
        <Form.ElementWrapper label="Organization" name="organization">
          <Select
            id="organization"
            value={org}
            onChange={e => setOrg(e.target.value as string)}
            fullWidth
          >
            <MenuItem value="choreo-labs">choreo-labs</MenuItem>
            <MenuItem value="asgardeo">asgardeo</MenuItem>
          </Select>
        </Form.ElementWrapper>
        <Form.ElementWrapper label="Repository" name="repository">
          <Select
            id="repository"
            value={repo}
            onChange={e => setRepo(e.target.value as string)}
            fullWidth
          >
            <MenuItem value="banking-app">banking-app</MenuItem>
            <MenuItem value="ecommerce-service">ecommerce-service</MenuItem>
          </Select>
        </Form.ElementWrapper>
      </Form.Stack>
    )
  },
}

// ========================================
// Card Button Components
// ========================================

/**
 * CardButton - Basic selectable card
 */
export const CardButtonBasic: Story = {
  render: () => {
    const [selected, setSelected] = useState(false)

    return (
      <Box sx={{ maxWidth: 200 }}>
        <Form.CardButton onClick={() => setSelected(!selected)} selected={selected}>
          <Form.CardHeader
            title={
              <Form.Stack direction="row" spacing={2} sx={{ justifyContent: 'center', alignItems: 'center' }}>
                <BoxIcon size={32} />
                <Form.Body>Python</Form.Body>
              </Form.Stack>
            }
          />
        </Form.CardButton>
      </Box>
    )
  },
  play: async ({ canvas, userEvent }) => {
    // The card's content names the button, and aria-pressed reports selection.
    const card = canvas.getByRole('button', { name: 'Python' })
    await expect(card).toHaveAttribute('aria-pressed', 'false')
    await userEvent.click(card)
    await expect(card).toHaveAttribute('aria-pressed', 'true')
  },
}

/**
 * CardButton - Grid of selectable cards
 */
export const CardButtonGrid: Story = {
  render: () => {
    const [selected, setSelected] = useState<string | null>(null)
    const options = [
      { id: 'python', label: 'Python' },
      { id: 'java', label: 'Java' },
      { id: 'nodejs', label: 'NodeJS' },
      { id: 'go', label: 'Go' },
    ]

    return (
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, maxWidth: 600 }}>
        {options.map(option => (
          <Form.CardButton
            key={option.id}
            sx={{ width: 150 }}
            onClick={() => setSelected(option.id)}
            selected={selected === option.id}
          >
            <Form.CardHeader
              title={
                <Form.Stack direction="row" spacing={1} sx={{ justifyContent: 'center', alignItems: 'center' }}>
                  <BoxIcon size={24} />
                  <Form.Body>{option.label}</Form.Body>
                </Form.Stack>
              }
            />
          </Form.CardButton>
        ))}
      </Box>
    )
  },
}
