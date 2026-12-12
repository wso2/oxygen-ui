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

import {
  Alert,
  Box,
  Card,
  FormControl,
  FormHelperText,
  FormLabel,
  MenuItem,
  PageContent,
  Select,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@wso2/oxygen-ui'
import { Braces, List } from '@wso2/oxygen-ui-icons-react'
import { useState, type JSX } from 'react'
import { useParams } from 'react-router'
import { mockLanguages as LANGUAGES } from '../mock-data'
import BackLink from '../components/BackLink'

type Strings = Record<string, string>

/** The sample's namespaces: each is a page, or a section of one, with its own keys. */
const NAMESPACES: Record<string, { label: string; strings: Strings }> = {
  'agent-onboarding': {
    label: 'Agent Onboarding',
    strings: {
      'forms.agent_details.actions.submit.label': 'Create Agent',
      'forms.agent_details.fields.model_provider.label': 'Model Provider',
      'forms.agent_details.fields.model_provider.placeholder': 'Select a model provider',
      'forms.agent_details.fields.name.label': 'Name',
      'forms.agent_details.fields.name.placeholder': 'Enter a name for the agent',
      'forms.agent_details.subtitle': 'Fill in the details of the agent.',
      'forms.agent_details.title': 'Agent Details',
      'forms.agent_type.actions.next.label': 'Continue',
      'forms.agent_type.fields.type.label': 'Agent Type',
      'forms.agent_type.fields.type.placeholder': 'Select an agent type',
      'forms.agent_type.subtitle': 'Pick the type whose schema describes this agent.',
      'forms.agent_type.title': 'Choose an agent type',
      'forms.credentials.agent_id_label': 'Agent ID',
      'forms.credentials.client_id_label': 'Client ID',
      'forms.credentials.client_secret_label': 'Client Secret',
      'forms.credentials.message': 'Copy the client secret now. It is shown only once and cannot be retrieved later.',
    },
  },
  'sign-in': {
    label: 'Sign In',
    strings: {
      'sign_in.title': 'Sign in',
      'sign_in.subtitle': 'Welcome back. Sign in to continue.',
      'sign_in.fields.username.label': 'Username',
      'sign_in.fields.password.label': 'Password',
      'sign_in.actions.submit.label': 'Sign in',
      'sign_in.actions.forgot_password.label': 'Forgot password?',
    },
  },
}

const toJson = (strings: Strings) => JSON.stringify(strings, null, 2)

/**
 * Reads edited JSON back into strings. Keys are fixed, so the edit is kept only when it is valid JSON
 * with exactly the namespace's keys, each with a text value.
 */
function parseStrings(text: string, keys: string[]): Strings | string {
  let parsed: unknown
  try {
    parsed = JSON.parse(text)
  } catch {
    return 'This is not valid JSON.'
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    return 'The JSON must be an object of keys and values.'
  }
  const entries = Object.entries(parsed as Record<string, unknown>)
  const sameKeys = entries.length === keys.length && entries.every(([key]) => keys.includes(key))
  if (!sameKeys) {
    return 'Keys are fixed in this namespace. Change only the values.'
  }
  if (entries.some(([, value]) => typeof value !== 'string')) {
    return 'Every value must be text.'
  }
  return parsed as Strings
}

/** One language's text, a namespace at a time, edited as JSON or as a form. */
export default function TranslationDetails(): JSX.Element {
  const { orgId, code } = useParams<{ orgId: string; code: string }>()
  const language = LANGUAGES.find((lang) => lang.code === code) ?? LANGUAGES[0]

  const [namespace, setNamespace] = useState(Object.keys(NAMESPACES)[0])
  const [strings, setStrings] = useState<Strings>(NAMESPACES[namespace].strings)
  const [json, setJson] = useState(() => toJson(NAMESPACES[namespace].strings))
  const [jsonError, setJsonError] = useState<string | null>(null)
  const [tab, setTab] = useState(0)
  // Each namespace's unsaved edits, so switching away and back keeps them
  const [drafts, setDrafts] = useState<Record<string, { strings: Strings; json: string; jsonError: string | null }>>({})
  const keys = Object.keys(NAMESPACES[namespace].strings)

  const changeNamespace = (next: string) => {
    setDrafts((current) => ({ ...current, [namespace]: { strings, json, jsonError } }))
    const draft = drafts[next]
    setNamespace(next)
    setStrings(draft?.strings ?? NAMESPACES[next].strings)
    setJson(draft?.json ?? toJson(NAMESPACES[next].strings))
    setJsonError(draft?.jsonError ?? null)
  }

  const editJson = (text: string) => {
    setJson(text)
    const result = parseStrings(text, keys)
    if (typeof result === 'string') {
      setJsonError(result)
    } else {
      setJsonError(null)
      setStrings(result)
    }
  }

  const editField = (key: string, value: string) => {
    const next = { ...strings, [key]: value }
    setStrings(next)
    setJson(toJson(next))
    setJsonError(null)
  }

  return (
    <PageContent>
      <BackLink to={`/o/${orgId}/translations`}>Back to translations</BackLink>

      <Stack direction="row" spacing={2} sx={{ alignItems: 'center', mb: 5 }}>
        <Box component="span" aria-hidden sx={{ fontSize: 32, lineHeight: 1 }}>
          {language.flag}
        </Box>
        <Typography variant="h3" component="h1">
          {language.name}
        </Typography>
      </Stack>

      <FormControl sx={{ width: '100%', maxWidth: 720, mb: 3 }}>
        <FormLabel id="namespace-label">Namespace</FormLabel>
        <Select
          labelId="namespace-label"
          value={namespace}
          onChange={(event) => changeNamespace(String(event.target.value))}
        >
          {Object.entries(NAMESPACES).map(([id, { label }]) => (
            <MenuItem key={id} value={id}>
              {label}
            </MenuItem>
          ))}
        </Select>
        <FormHelperText>
          A namespace typically represents a page or a section within a page. It helps group and organize related
          translation keys for better structure and maintainability.
        </FormHelperText>
      </FormControl>

      <Card variant="outlined">
        <Tabs value={tab} onChange={(_event, next: number) => setTab(next)} sx={{ px: 2 }}>
          <Tab icon={<Braces size={18} />} iconPosition="start" label="JSON" />
          <Tab icon={<List size={18} />} iconPosition="start" label="Fields" />
        </Tabs>

        {tab === 0 ? (
          <>
            <Alert severity="info" sx={{ borderRadius: 0 }}>
              Keys are fixed in this namespace. Only values can be edited.
            </Alert>
            <TextField
              multiline
              fullWidth
              minRows={16}
              value={json}
              onChange={(event) => editJson(event.target.value)}
              error={Boolean(jsonError)}
              helperText={jsonError ?? ' '}
              slotProps={{ htmlInput: { 'aria-label': `${NAMESPACES[namespace].label} translations as JSON`, spellCheck: false } }}
              sx={{
                p: 2,
                '& textarea': { fontFamily: 'monospace', fontSize: 14, lineHeight: 1.7 },
              }}
            />
          </>
        ) : (
          <Stack spacing={2.5} sx={{ p: 3 }}>
            {keys.map((key) => (
              <TextField
                key={key}
                fullWidth
                label={key}
                value={strings[key]}
                onChange={(event) => editField(key, event.target.value)}
              />
            ))}
          </Stack>
        )}
      </Card>
    </PageContent>
  )
}
