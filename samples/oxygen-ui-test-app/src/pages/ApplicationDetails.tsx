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
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CodeBlock,
  Divider,
  Grid,
  IconButton,
  Link,
  PageContent,
  Stack,
  StatusIllustration,
  Tab,
  Tabs,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
  Typography,
} from '@wso2/oxygen-ui'
import {
  ArrowRight,
  Atom,
  BookOpen,
  Bot,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  SquarePen,
} from '@wso2/oxygen-ui-icons-react'
import { useState, type JSX, type ReactNode } from 'react'
import { useParams } from 'react-router'
import BackLink from '../components/BackLink'
import { mockApplications, type Application } from '../mock-data/applications'

/** The product the sample console belongs to. */
const PRODUCT_NAME = 'Oxygen UI'

const TABS = ['Overview', 'Access', 'Credentials', 'Flows', 'Customization', 'Token', 'Organization Access', 'Advanced']

const agentPrompt = (app: Application) => `# Integrate ${PRODUCT_NAME} Authentication in ${app.type} Application (Inbuilt Mode)

## Context
I have a ${app.type} application and I want to integrate ${PRODUCT_NAME}'s authentication system using the ThunderID ${app.type} SDK with ${PRODUCT_NAME}-hosted login pages.

## Requirements
- Use @thunderid/react SDK for authentication
- Configure ${PRODUCT_NAME}-hosted login, registration and recovery pages
- Use the client ID ${app.clientId}
- Add sign-in and sign-out buttons, and show the signed-in user's name

## Steps
1. Install the SDK: npm install @thunderid/react
2. Wrap the app in <AuthProvider> with the client ID and the base URL
3. Add a <SignInButton /> and a <SignOutButton />
4. Read the signed-in user with the useUser() hook
5. Run the app and sign in with a test user`

const providerSnippet = (app: Application) => `import { AuthProvider } from '@thunderid/react'

export default function Root() {
  return (
    <AuthProvider clientId="${app.clientId}" baseUrl="https://auth.example.com">
      <App />
    </AuthProvider>
  )
}`

/** A pencil button that edits the thing beside it. */
function EditButton({ label }: { label: string }): JSX.Element {
  return (
    <Tooltip title={label}>
      <IconButton size="small" aria-label={label} onClick={() => console.log(label)} sx={{ color: 'text.secondary' }}>
        <SquarePen size={18} />
      </IconButton>
    </Tooltip>
  )
}

/** A numbered step of the setup guide. */
function Step({ number, title, children }: { number: number; title: string; children: ReactNode }): JSX.Element {
  return (
    <Stack direction="row" spacing={2.5}>
      <Box
        sx={{
          width: 28,
          height: 28,
          flexShrink: 0,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: 'action.selected',
          typography: 'caption',
          fontWeight: 600,
        }}
      >
        {number}
      </Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography variant="h6" component="h3" sx={{ mb: 1 }}>
          {title}
        </Typography>
        {children}
      </Box>
    </Stack>
  )
}

/** The prompt for a coding agent, cut short until expanded, with a button that copies all of it. */
function PromptBox({ label, prompt }: { label: string; prompt: string }): JSX.Element {
  const [expanded, setExpanded] = useState(false)
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle')

  // "Copied" only once the write succeeds; without a clipboard, or when the write fails, say so
  const copy = async () => {
    try {
      if (!navigator.clipboard) {
        throw new Error('Clipboard unavailable')
      }
      await navigator.clipboard.writeText(prompt)
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }
    setTimeout(() => setCopyState('idle'), 2000)
  }

  return (
    <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 1.5, overflow: 'hidden' }}>
      <Stack
        direction="row"
        sx={{ alignItems: 'center', justifyContent: 'space-between', px: 2, py: 1, bgcolor: 'action.hover' }}
      >
        <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
          {label}
        </Typography>
        <Button
          variant="contained"
          size="small"
          startIcon={copyState === 'copied' ? <Check size={16} /> : <Copy size={16} />}
          onClick={copy}
        >
          {copyState === 'copied' ? 'Copied' : copyState === 'failed' ? "Couldn't copy" : 'Copy prompt'}
        </Button>
      </Stack>
      <Box sx={{ position: 'relative' }}>
        <Box
          component="pre"
          sx={{
            m: 0,
            p: 2,
            maxHeight: expanded ? 'none' : 220,
            overflow: 'hidden',
            whiteSpace: 'pre-wrap',
            fontFamily: 'monospace',
            fontSize: 14,
            lineHeight: 1.7,
          }}
        >
          {prompt}
        </Box>
        {!expanded && (
          // Fades the cut-off text into the box's background
          <Box
            aria-hidden
            sx={{
              position: 'absolute',
              inset: 'auto 0 0 0',
              height: 80,
              background: (theme) =>
                `linear-gradient(transparent, ${theme.vars?.palette.background.paper ?? 'transparent'})`,
            }}
          />
        )}
      </Box>
      <Box sx={{ textAlign: 'center', pb: 1 }}>
        <Button
          variant="text"
          size="small"
          startIcon={expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
        >
          {expanded ? 'Collapse prompt' : 'Expand prompt'}
        </Button>
      </Box>
    </Box>
  )
}

/** How to connect the application: with a coding agent, or by hand. */
function ConnectCard({ app }: { app: Application }): JSX.Element {
  const [mode, setMode] = useState<'agent' | 'manual'>('agent')

  return (
    <Card variant="outlined">
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center', mb: 3 }}>
          <Avatar sx={{ width: 44, height: 44, bgcolor: 'action.hover', color: 'info.main' }}>
            <Atom size={22} />
          </Avatar>
          <Typography variant="h6" component="h2" sx={{ flex: 1 }}>
            Connect your {app.type} app
          </Typography>
          {/* The sample has no guide page: the full steps are the manual setup below */}
          <Link
            component="button"
            type="button"
            onClick={() => setMode('manual')}
            sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, fontWeight: 500 }}
          >
            Read the full guide
            <ArrowRight size={16} />
          </Link>
        </Stack>

        <ToggleButtonGroup
          exclusive
          value={mode}
          onChange={(_event, next) => next && setMode(next)}
          aria-label="Setup method"
          sx={{ mb: 4 }}
        >
          <ToggleButton value="agent" sx={{ gap: 1, px: 2, textTransform: 'none' }}>
            <Bot size={18} />
            Agent setup
          </ToggleButton>
          <ToggleButton value="manual" sx={{ gap: 1, px: 2, textTransform: 'none' }}>
            <BookOpen size={18} />
            Manual setup
          </ToggleButton>
        </ToggleButtonGroup>

        {mode === 'agent' ? (
          <Stack spacing={4}>
            <Step number={1} title="Prompt your coding agent">
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Paste this into Claude Code, Cursor, Copilot, or any coding agent. It walks the agent through installing
                the SDK and wiring up sign-in for this application.
              </Typography>
              <PromptBox label={`${app.type} prompt`} prompt={agentPrompt(app)} />
            </Step>
            <Step number={2} title="Sign in to your app">
              <Typography variant="body2" color="text.secondary">
                Run the app, select Sign in, and sign in with a user of this organization.
              </Typography>
            </Step>
          </Stack>
        ) : (
          <Stack spacing={4}>
            <Step number={1} title="Install the SDK">
              <CodeBlock code="npm install @thunderid/react" language="bash" />
            </Step>
            <Step number={2} title="Add the provider">
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Wrap your app in the provider, with this application&apos;s client ID.
              </Typography>
              <CodeBlock code={providerSnippet(app)} language="tsx" />
            </Step>
          </Stack>
        )}
      </CardContent>
    </Card>
  )
}

/** A heading for a part of the sign-in card, with a link to where it is changed. */
function SectionHeader({ title, action, onAction }: { title: string; action: string; onAction: () => void }): JSX.Element {
  return (
    <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
      <Typography variant="overline" color="text.secondary">
        {title}
      </Typography>
      <Link
        component="button"
        type="button"
        onClick={onAction}
        underline="none"
        sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, fontWeight: 500 }}
      >
        {action}
        <ArrowRight size={16} />
      </Link>
    </Stack>
  )
}

/** A small, not-to-scale picture of the sign-in page. */
function SignInPreview(): JSX.Element {
  const field = (label: string) => (
    <Box>
      <Typography sx={{ fontSize: 9, mb: 0.5 }}>{label}</Typography>
      <Box sx={{ height: 22, border: 1, borderColor: 'divider', borderRadius: 0.75 }} />
    </Box>
  )
  const button = (label: string, filled = false) => (
    <Box
      sx={{
        height: 20,
        borderRadius: 0.75,
        fontSize: 8,
        fontWeight: 600,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textTransform: 'uppercase',
        border: 1,
        borderColor: 'primary.main',
        bgcolor: filled ? 'primary.main' : 'transparent',
        color: filled ? 'primary.contrastText' : 'text.primary',
      }}
    >
      {label}
    </Box>
  )

  return (
    <Box
      aria-hidden
      sx={{ bgcolor: 'background.default', border: 1, borderColor: 'divider', borderRadius: 2, py: 5, px: 3 }}
    >
      <Stack spacing={1.25} sx={{ maxWidth: 220, mx: 'auto', p: 2, border: 1, borderColor: 'divider', borderRadius: 1 }}>
        <Typography sx={{ fontSize: 13, fontWeight: 600, textAlign: 'center' }}>Sign in</Typography>
        {field('Username')}
        {field('Password')}
        {button('Continue', true)}
        <Typography sx={{ fontSize: 8, textAlign: 'center', color: 'text.secondary' }}>OR</Typography>
        {button('Continue with Google')}
        {button('Continue with GitHub')}
        {button('Sign in with passkey', true)}
      </Stack>
    </Box>
  )
}

/** What users see when they sign in: a preview, then the theme and the flow behind it. */
function SignInCard({ app, onOpenTab }: { app: Application; onOpenTab: (label: string) => void }): JSX.Element {
  return (
    <Card variant="outlined">
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Typography variant="h6" component="h2">
          Sign-in experience
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          What users see when they sign in to {app.name}.
        </Typography>
        <SignInPreview />

        <Box sx={{ mt: 4 }}>
          <SectionHeader title="Theme used" action="Edit in customization" onAction={() => onOpenTab('Customization')} />
          <Stack
            direction="row"
            spacing={1.5}
            sx={{ alignItems: 'center', p: 1.5, border: 1, borderColor: 'divider', borderRadius: 1 }}
          >
            <Box sx={{ width: 18, height: 18, borderRadius: '50%', bgcolor: 'primary.main' }} />
            <Typography variant="body2">Default</Typography>
          </Stack>
        </Box>

        <Box sx={{ mt: 3 }}>
          <SectionHeader title="Flows" action="Edit in flows" onAction={() => onOpenTab('Flows')} />
          <Stack spacing={1}>
            {['Basic login', 'Self sign-up'].map((flow) => (
              <Typography
                key={flow}
                variant="body2"
                sx={{ p: 1.5, border: 1, borderColor: 'divider', borderRadius: 1 }}
              >
                {flow}
              </Typography>
            ))}
          </Stack>
        </Box>
      </CardContent>
    </Card>
  )
}

/** A tab the sample has not built yet. */
function PlaceholderTab({ title, app }: { title: string; app: Application }): JSX.Element {
  return (
    <Card variant="outlined">
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Typography variant="h6" component="h2" sx={{ mb: 1 }}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {title} settings for {app.name} would go here.
        </Typography>
        {title === 'Credentials' && (
          <>
            <Divider sx={{ my: 3 }} />
            <Typography variant="overline" color="text.secondary">
              Client ID
            </Typography>
            <Typography variant="body1" sx={{ fontFamily: 'monospace' }}>
              {app.clientId}
            </Typography>
          </>
        )}
      </CardContent>
    </Card>
  )
}

/** One application: its name, how to connect it, and its settings, a tab each. */
export default function ApplicationDetails(): JSX.Element {
  const { orgId, appId } = useParams<{ orgId: string; appId: string }>()
  const app = mockApplications.find((item) => item.id === appId)
  const [tab, setTab] = useState(0)

  if (!app) {
    return (
      <PageContent>
        <BackLink to={`/o/${orgId}/applications`}>Back to applications</BackLink>
        <Stack spacing={2} sx={{ alignItems: 'center', textAlign: 'center', py: 6 }}>
          <StatusIllustration status={404} width={360} decorative />
          <Typography variant="h4" component="h1">
            Application not found
          </Typography>
          <Typography variant="body1" color="text.secondary">
            There is no application with the ID “{appId}” in this organization.
          </Typography>
        </Stack>
      </PageContent>
    )
  }

  return (
    <PageContent>
      <BackLink to={`/o/${orgId}/applications`}>Back to applications</BackLink>

      <Stack direction="row" spacing={3} sx={{ alignItems: 'flex-start', mb: 4 }}>
        <Box sx={{ position: 'relative', flexShrink: 0 }}>
          <Avatar
            variant="rounded"
            sx={{ width: 72, height: 72, bgcolor: app.color, color: '#fff', '& svg': { width: 36, height: 36 } }}
          >
            {app.icon}
          </Avatar>
          <IconButton
            size="small"
            aria-label="Change icon"
            onClick={() => console.log('Change icon')}
            sx={{
              position: 'absolute',
              right: -8,
              bottom: -8,
              bgcolor: 'background.paper',
              border: 1,
              borderColor: 'divider',
              '&:hover': { bgcolor: 'background.paper' },
            }}
          >
            <SquarePen size={14} />
          </IconButton>
        </Box>
        <Box>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <Typography variant="h3" component="h1">
              {app.name}
            </Typography>
            <EditButton label="Edit name" />
          </Stack>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 1 }}>
            <Typography variant="body1" color="text.secondary">
              {app.description ?? 'No description'}
            </Typography>
            <EditButton label="Edit description" />
          </Stack>
          <Chip label={app.type} size="small" variant="outlined" color="primary" />
        </Box>
      </Stack>

      <Tabs
        value={tab}
        onChange={(_event, next: number) => setTab(next)}
        variant="scrollable"
        scrollButtons="auto"
        sx={{ mb: 4, borderBottom: 1, borderColor: 'divider' }}
      >
        {TABS.map((label, index) => (
          <Tab key={label} label={label} id={`application-tab-${index}`} aria-controls={`application-tabpanel-${index}`} />
        ))}
      </Tabs>

      <Box role="tabpanel" id={`application-tabpanel-${tab}`} aria-labelledby={`application-tab-${tab}`}>
      {tab === 0 ? (
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, lg: 7, xl: 8 }}>
            <ConnectCard app={app} />
          </Grid>
          <Grid size={{ xs: 12, lg: 5, xl: 4 }}>
            <SignInCard app={app} onOpenTab={(label) => setTab(TABS.indexOf(label))} />
          </Grid>
        </Grid>
      ) : (
        <PlaceholderTab title={TABS[tab]} app={app} />
      )}
      </Box>
    </PageContent>
  )
}
