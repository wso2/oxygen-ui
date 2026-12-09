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

import { Meta, StoryObj } from '@storybook/react-vite'

import {
  Alert,
  AppBreadcrumbs,
  Avatar,
  Box,
  Button,
  Checkbox,
  Collapse,
  Divider,
  FormControl,
  FormControlLabel,
  FormLabel,
  FullScreenWizard,
  IconButton,
  MenuItem,
  Paper,
  Radio,
  RadioGroup,
  Select,
  Stack,
  Switch,
  TextField,
  Typography,
  useWizardSteps,
} from '@wso2/oxygen-ui'
import {
  ChevronDown,
  ChevronUp,
  GitHub,
  Google,
  KeyRound,
  Lightbulb,
  Mail,
  MessageSquare,
  ShieldCheck,
  Smartphone,
  User,
  Waypoints,
  Workflow,
} from '@wso2/oxygen-ui-icons-react'
import { expect } from 'storybook/test'
import React, { useState, type JSX, type ReactNode } from 'react'

type OptionId = 'password' | 'magicLink' | 'passkey' | 'google' | 'github' | 'totp' | 'smsOtp'

interface Method {
  id: string
  title: string
  options: { id: OptionId; label: string; icon: ReactNode }[]
}

/** The ways to sign in, each a group of options the user switches on. */
const METHODS: Method[] = [
  {
    id: 'credentials',
    title: 'Prompt for credentials',
    options: [{ id: 'password', label: 'Username & password', icon: <User size={20} /> }],
  },
  {
    id: 'passwordless',
    title: 'Passwordless login',
    options: [
      { id: 'magicLink', label: 'Magic link by email', icon: <Mail size={20} /> },
      { id: 'passkey', label: 'Passkey', icon: <KeyRound size={20} /> },
    ],
  },
  {
    id: 'social',
    title: 'Social login',
    options: [
      { id: 'google', label: 'Google', icon: <Google size={20} /> },
      { id: 'github', label: 'GitHub', icon: <GitHub size={20} /> },
    ],
  },
  {
    id: 'mfa',
    title: 'Multi-factor login',
    options: [
      { id: 'totp', label: 'Authenticator app', icon: <Smartphone size={20} /> },
      { id: 'smsOtp', label: 'SMS one-time code', icon: <MessageSquare size={20} /> },
    ],
  },
]

const FLOWS = [
  { value: 'basic', label: 'Basic login' },
  { value: 'self-sign-up', label: 'Self sign-up' },
  { value: 'passwordless', label: 'Passwordless' },
]

const ORGANIZATION_UNITS = ['Default', 'Engineering', 'Sales']

const NO_OPTIONS: Record<OptionId, boolean> = {
  password: false,
  magicLink: false,
  passkey: false,
  google: false,
  github: false,
  totp: false,
  smsOtp: false,
}

/** The sign-in options each pre-configured flow uses, for the preview */
const FLOW_OPTIONS: Record<string, Record<OptionId, boolean>> = {
  basic: { ...NO_OPTIONS, password: true },
  'self-sign-up': { ...NO_OPTIONS, password: true, google: true },
  passwordless: { ...NO_OPTIONS, magicLink: true, passkey: true },
}

/** The heading of a step: what to do, and a line of help under it. */
function StepHeading({ title, children }: { title: string; children?: ReactNode }): JSX.Element {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h3" component="h1" sx={{ mb: 2 }}>
        {title}
      </Typography>
      {children}
    </Box>
  )
}

/** An icon on a tinted square of the primary colour. */
function IconTile({ children }: { children: ReactNode }): JSX.Element {
  return (
    <Avatar
      variant="rounded"
      sx={{
        width: 40,
        height: 40,
        color: 'primary.main',
        bgcolor: (theme) => `rgba(${theme.vars?.palette.primary.mainChannel} / 0.12)`,
      }}
    >
      {children}
    </Avatar>
  )
}

/**
 * A sign-in method: a checkbox that switches all its options on or off, and a separate button that shows
 * them. Two controls side by side, so neither is inside the other.
 */
function MethodRow({
  method,
  enabled,
  onToggleOption,
  onToggleAll,
  expanded,
  onExpand,
}: {
  method: Method
  enabled: Record<OptionId, boolean>
  onToggleOption: (id: OptionId) => void
  onToggleAll: (on: boolean) => void
  expanded: boolean
  onExpand: () => void
}): JSX.Element {
  const onCount = method.options.filter((option) => enabled[option.id]).length
  const panelId = `method-${method.id}-options`

  return (
    <Box>
      <Stack direction="row" sx={{ alignItems: 'center', px: 3, py: 1.5 }}>
        <FormControlLabel
          sx={{ flex: 1, m: 0, '& .MuiFormControlLabel-label': { fontWeight: 600, ml: 1 } }}
          control={
            <Checkbox
              checked={onCount === method.options.length}
              indeterminate={onCount > 0 && onCount < method.options.length}
              onChange={(event) => onToggleAll(event.target.checked)}
            />
          }
          label={method.title}
        />
        <IconButton
          aria-label={`${expanded ? 'Hide' : 'Show'} ${method.title.toLowerCase()} options`}
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={onExpand}
        >
          {expanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </IconButton>
      </Stack>
      <Collapse in={expanded} id={panelId}>
        {method.options.map((option) => (
          <Box key={option.id}>
            <Divider />
            <Stack direction="row" spacing={2} sx={{ alignItems: 'center', pl: 9, pr: 3, py: 1.5 }}>
              <IconTile>{option.icon}</IconTile>
              <Typography variant="body1" sx={{ flex: 1, fontWeight: 500 }}>
                {option.label}
              </Typography>
              <Switch
                checked={enabled[option.id]}
                onChange={() => onToggleOption(option.id)}
                slotProps={{ input: { 'aria-label': option.label } }}
              />
            </Stack>
          </Box>
        ))}
      </Collapse>
    </Box>
  )
}

/** A small picture of the sign-in page the chosen methods make. It follows the choices as they change. */
function SignInPreview({ appName, enabled }: { appName: string; enabled: Record<OptionId, boolean> }): JSX.Element {
  const field = (label: string) => (
    <Box>
      <Typography variant="caption" component="p" sx={{ mb: 0.5 }}>
        {label}
        <Box component="span" sx={{ color: 'error.main' }}>
          {' '}*
        </Box>
      </Typography>
      <Box
        sx={{ px: 1.5, py: 1, border: 1, borderColor: 'divider', borderRadius: 1, typography: 'body2', color: 'text.secondary' }}
      >
        Enter your {label}
      </Box>
    </Box>
  )
  const button = (label: string, filled = false) => (
    <Box
      key={label}
      sx={{
        py: 1,
        textAlign: 'center',
        borderRadius: 999,
        typography: 'body2',
        fontWeight: 500,
        border: 1,
        borderColor: 'primary.main',
        bgcolor: filled ? 'primary.main' : 'transparent',
        color: filled ? 'primary.contrastText' : 'text.primary',
      }}
    >
      {label}
    </Box>
  )
  const social = [enabled.google && 'Continue with Google', enabled.github && 'Continue with GitHub'].filter(Boolean)
  const passwordless = [enabled.magicLink && 'Email me a sign-in link', enabled.passkey && 'Sign in with a passkey'].filter(
    Boolean,
  )
  const second = [enabled.totp && 'an authenticator app', enabled.smsOtp && 'an SMS code'].filter(Boolean)
  const anyFirstStep = enabled.password || social.length > 0 || passwordless.length > 0

  return (
    <Paper variant="outlined" sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, px: 2, py: 1.5, borderBottom: 1, borderColor: 'divider' }}>
        <Stack direction="row" spacing={0.75} aria-hidden>
          {(['error.main', 'warning.main', 'success.main'] as const).map((color) => (
            <Box key={color} sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: color }} />
          ))}
        </Stack>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ flex: 1, py: 0.5, textAlign: 'center', borderRadius: 1, bgcolor: 'action.hover' }}
        >
          {appName || 'Your app'} — preview
        </Typography>
      </Box>
      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', p: 4, bgcolor: 'background.default' }}>
        <Paper variant="outlined" sx={{ width: '100%', maxWidth: 380, p: 4 }}>
          <Stack spacing={2}>
            <Avatar variant="rounded" sx={{ width: 52, height: 52, alignSelf: 'center', bgcolor: '#2E8B8B', color: '#fff' }}>
              <Waypoints size={28} />
            </Avatar>
            <Typography variant="h5" component="p">
              Sign In
            </Typography>
            {enabled.password && (
              <>
                {field('Username')}
                {field('Password')}
                {button('Sign In', true)}
              </>
            )}
            {enabled.password && (social.length > 0 || passwordless.length > 0) && (
              <Divider>
                <Typography variant="caption" color="text.secondary">
                  or
                </Typography>
              </Divider>
            )}
            {passwordless.map((label) => button(label as string))}
            {social.map((label) => button(label as string))}
            {!anyFirstStep && (
              <Typography variant="body2" color="text.secondary">
                Choose a way to sign in to see it here.
              </Typography>
            )}
            {second.length > 0 && anyFirstStep && (
              <Typography variant="caption" color="text.secondary">
                Then a second step with {second.join(' or ')}.
              </Typography>
            )}
          </Stack>
        </Paper>
      </Box>
    </Paper>
  )
}

/** Create an application: where it lives, what it is called, and how its users sign in. */
function CreateApplicationWizard(): JSX.Element {
  const wizard = useWizardSteps(['organizationUnit', 'details', 'security'])
  // The draft as it was when created: the confirmation shows only while the draft still matches it
  const [createdDraft, setCreatedDraft] = useState<string | null>(null)

  const [organizationUnit, setOrganizationUnit] = useState(ORGANIZATION_UNITS[0])
  const [name, setName] = useState('Twenty Houses Roll')
  const [url, setUrl] = useState('https://localhost:3000')
  const [enabled, setEnabled] = useState<Record<OptionId, boolean>>({
    password: true,
    magicLink: false,
    passkey: false,
    google: false,
    github: false,
    totp: false,
    smsOtp: false,
  })
  const [expanded, setExpanded] = useState<string | null>('credentials')
  const [flowOpen, setFlowOpen] = useState(false)
  const [flow, setFlow] = useState('')
  // A chosen flow decides the sign-in options; without one, the manual choices do
  const signIn = (flow && FLOW_OPTIONS[flow]) || enabled
  const draft = JSON.stringify({ organizationUnit, name, url, enabled, flow })
  const created = createdDraft === draft

  // A template has no app to return to: closing starts over
  const close = () => {
    setCreatedDraft(null)
    wizard.goTo('organizationUnit')
  }
  const toggleAll = (method: Method, on: boolean) =>
    setEnabled((current) => ({ ...current, ...Object.fromEntries(method.options.map((option) => [option.id, on])) }))

  const stepLabels: Record<string, string> = {
    organizationUnit: 'Organization unit',
    details: 'Details',
    security: 'Security',
  }
  const steps = wizard.steps.slice(0, wizard.activeIndex + 1)

  return (
    <FullScreenWizard onClose={close} aria-label="Create an application">
      <FullScreenWizard.Progress
        value={wizard.progress}
        valueText={`Step ${wizard.activeIndex + 1} of ${wizard.count}`}
      />
      <FullScreenWizard.Header>
        <AppBreadcrumbs
          items={[
            { key: 'applications', label: 'Applications', onClick: close },
            ...steps.map((step, index) => ({
              key: step,
              label: stepLabels[step],
              // Earlier steps go back to themselves; the current step is the last crumb
              onClick: index < steps.length - 1 ? () => wizard.goTo(step) : undefined,
            })),
          ]}
        />
      </FullScreenWizard.Header>

      <FullScreenWizard.Content focusKey={wizard.activeStep}>
        {wizard.activeStep === 'organizationUnit' && (
          <>
            <StepHeading title="Where does this application belong?">
              <Typography variant="body1" color="text.secondary">
                Its users and settings live in the organization unit you choose.
              </Typography>
            </StepHeading>
            <FormControl>
              <FormLabel id="organization-unit-label">Organization unit</FormLabel>
              <RadioGroup
                aria-labelledby="organization-unit-label"
                value={organizationUnit}
                onChange={(event) => setOrganizationUnit(event.target.value)}
              >
                {ORGANIZATION_UNITS.map((unit) => (
                  <FormControlLabel key={unit} value={unit} control={<Radio />} label={unit} />
                ))}
              </RadioGroup>
            </FormControl>
          </>
        )}

        {wizard.activeStep === 'details' && (
          <>
            <StepHeading title="Name your application">
              <Typography variant="body1" color="text.secondary">
                Users see the name when they sign in.
              </Typography>
            </StepHeading>
            <Stack spacing={3} sx={{ maxWidth: 560 }}>
              <FormControl>
                <FormLabel htmlFor="application-name">Name</FormLabel>
                <TextField id="application-name" value={name} onChange={(event) => setName(event.target.value)} fullWidth />
              </FormControl>
              <FormControl>
                <FormLabel htmlFor="application-url">URL</FormLabel>
                <TextField id="application-url" value={url} onChange={(event) => setUrl(event.target.value)} fullWidth />
              </FormControl>
            </Stack>
          </>
        )}

        {wizard.activeStep === 'security' && (
          <>
            {created && (
              <Alert severity="success" sx={{ mb: 3 }}>
                {name} is created.
              </Alert>
            )}
            <StepHeading title="Choose how people sign in to your application">
              <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                <Box sx={{ display: 'flex', color: 'warning.main' }}>
                  <Lightbulb size={20} aria-hidden />
                </Box>
                <Typography variant="body1" color="text.secondary">
                  You can always change these settings later in the application settings.
                </Typography>
              </Stack>
            </StepHeading>

            <Paper variant="outlined" sx={{ overflow: 'hidden' }}>
              {METHODS.map((method, index) => (
                <Box key={method.id}>
                  {index > 0 && <Divider />}
                  <MethodRow
                    method={method}
                    enabled={enabled}
                    onToggleOption={(id) => setEnabled((current) => ({ ...current, [id]: !current[id] }))}
                    onToggleAll={(on) => toggleAll(method, on)}
                    expanded={expanded === method.id}
                    onExpand={() => setExpanded((current) => (current === method.id ? null : method.id))}
                  />
                </Box>
              ))}
            </Paper>

            <Divider sx={{ my: 4 }}>
              <Typography variant="body2" color="text.secondary">
                or
              </Typography>
            </Divider>

            <Paper variant="outlined" sx={{ borderStyle: 'dashed', bgcolor: 'transparent' }}>
              <Stack direction="row" spacing={2} sx={{ alignItems: 'center', px: 3, py: 2 }}>
                <IconTile>
                  <Workflow size={20} />
                </IconTile>
                <Typography variant="body1" sx={{ flex: 1, fontWeight: 600 }}>
                  Use a pre-configured flow instead
                </Typography>
                <IconButton
                  aria-label={`${flowOpen ? 'Hide' : 'Show'} pre-configured flows`}
                  aria-expanded={flowOpen}
                  aria-controls="preconfigured-flows"
                  onClick={() => setFlowOpen((open) => !open)}
                >
                  {flowOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </IconButton>
              </Stack>
              <Collapse in={flowOpen} id="preconfigured-flows">
                <Box sx={{ px: 3, pb: 3 }}>
                  <FormControl fullWidth>
                    <FormLabel id="preconfigured-flow-label">Flow</FormLabel>
                    <Select
                      labelId="preconfigured-flow-label"
                      value={flow}
                      displayEmpty
                      onChange={(event) => setFlow(String(event.target.value))}
                    >
                      <MenuItem value="" disabled>
                        Choose a flow
                      </MenuItem>
                      {FLOWS.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Box>
              </Collapse>
            </Paper>
          </>
        )}
      </FullScreenWizard.Content>

      <FullScreenWizard.Footer>
        <Button variant="outlined" onClick={wizard.isFirst ? close : wizard.back} sx={{ mr: 'auto' }}>
          {wizard.isFirst ? 'Cancel' : 'Back'}
        </Button>
        <Button
          variant="contained"
          startIcon={wizard.isLast ? <ShieldCheck size={18} /> : undefined}
          onClick={wizard.isLast ? () => setCreatedDraft(draft) : wizard.next}
        >
          {wizard.isLast ? 'Create application' : 'Continue'}
        </Button>
      </FullScreenWizard.Footer>

      <FullScreenWizard.Preview>
        <SignInPreview appName={name} enabled={signIn} />
      </FullScreenWizard.Preview>
    </FullScreenWizard>
  )
}

const meta: Meta = {
  // Named as its one story, so the sidebar shows it as a single entry under Templates
  title: 'Templates/Full-Screen Wizard',
  // Templates are full pages: one preview each, no docs page
  tags: ['!autodocs', 'dev'],
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta

type Story = StoryObj<typeof meta>

/**
 * A create flow that takes over the screen: a progress bar, a close button and breadcrumbs that follow the
 * steps, the active step, Back and Continue, and a live preview of what the choices make. The last step
 * chooses how people sign in: each method is a checkbox row that opens to its options, and the preview
 * shows the sign-in page they make.
 */
export const Default: Story = {
  name: 'Full-Screen Wizard',
  render: () => <CreateApplicationWizard />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Continue' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Continue' }))
    await expect(canvas.getByRole('heading', { name: 'Choose how people sign in to your application' })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Show social login options' }))
    await userEvent.click(canvas.getByRole('switch', { name: 'Google' }))
    await expect(canvas.getByText('Continue with Google')).toBeVisible()
  },
}
