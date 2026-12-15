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

import { Box, Button, Card, CardContent, ColorSchemeSVG, Grid, Link, PageContent, Stack, Typography } from '@wso2/oxygen-ui'
import {
  Apple,
  ArrowRight,
  Bot,
  Lightbulb,
  Lock,
  LogIn,
  MCP,
  Mountain,
  Plus,
  Rocket,
  Smartphone,
  Users,
  WalletCards,
  Webhook,
} from '@wso2/oxygen-ui-icons-react'
import type { JSX, ReactNode } from 'react'
import { useNavigate, useParams } from 'react-router'
import { mockProjects, mockUser } from '../mock-data'

const SUPPORTED = [
  { label: 'CrewAI', icon: <Bot size={18} />, color: 'primary.main' },
  { label: 'Nuxt', icon: <Mountain size={18} />, color: 'success.main' },
  { label: 'iOS', icon: <Apple size={18} />, color: 'text.primary' },
  { label: 'Android', icon: <Smartphone size={18} />, color: 'success.main' },
]

interface ExploreLink {
  label: string
  icon?: ReactNode
}

interface ExploreGroup {
  title: string
  icon: ReactNode
  links: ExploreLink[]
}

const EXPLORE: ExploreGroup[] = [
  {
    title: 'Use Cases',
    icon: <Lightbulb size={20} />,
    links: [
      { label: 'Secure an MCP server', icon: <MCP size={16} /> },
      { label: 'Protect an API', icon: <Webhook size={16} /> },
      { label: 'Issue digital wallet credentials', icon: <WalletCards size={16} /> },
    ],
  },
  {
    title: 'Secure',
    icon: <Lock size={20} />,
    links: [{ label: 'Applications' }, { label: 'Agents' }, { label: 'Resource servers' }],
  },
  {
    title: 'Identity Setup',
    icon: <Users size={20} />,
    links: [{ label: 'Users' }, { label: 'Groups' }, { label: 'Roles' }],
  },
  {
    title: 'Sign-in Experience',
    icon: <LogIn size={20} />,
    links: [{ label: 'Flows' }, { label: 'Design' }],
  },
]

/** A link with a trailing arrow, as the cards' actions. */
function ArrowLink({ children, href = '#' }: { children: ReactNode; href?: string }): JSX.Element {
  return (
    <Link
      href={href}
      underline="none"
      sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, fontWeight: 500 }}
    >
      {children}
      <ArrowRight size={16} />
    </Link>
  )
}

/** A card beside the hero: an icon and title, a description and its links. */
function ShortcutCard({
  icon,
  title,
  description,
  children,
}: {
  icon: ReactNode
  title: string
  description: string
  children: ReactNode
}): JSX.Element {
  return (
    <Card variant="outlined" sx={{ flex: 1 }}>
      <CardContent sx={{ p: 3 }}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 1.5 }}>
          <Box sx={{ color: 'primary.main', display: 'flex' }}>{icon}</Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            {title}
          </Typography>
        </Stack>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
          {description}
        </Typography>
        <Stack direction="row" spacing={3} sx={{ flexWrap: 'wrap' }}>
          {children}
        </Stack>
      </CardContent>
    </Card>
  )
}

/**
 * A padlock drawn in nested lines, with a person in its keyhole and scan marks either side.
 * ColorSchemeSVG maps `primary` and `accent` to the theme's colours, so it follows the chosen theme.
 */
function LockIllustration(): JSX.Element {
  const shackles = [0, 1, 2, 3, 4]
  const bodies = [0, 1, 2, 3, 4, 5, 6]
  const dots: Array<[number, number]> = [
    [252, 70],
    [146, 92],
    [20, 228],
    [340, 270],
    [134, 216],
    [262, 226],
    [20, 380],
    [178, 424],
    [300, 418],
    [312, 344],
  ]
  const scanMarks = Array.from({ length: 9 }, (_, i) => i)
  const line = { fill: 'none', stroke: 'primary', strokeWidth: 2 }

  return (
    <ColorSchemeSVG
      viewBox="0 0 360 440"
      aria-hidden
      sx={{ width: '100%', maxWidth: 240, height: 'auto', display: 'block' }}
    >
      {shackles.map((i) => {
        const r = 78 - i * 9
        return <path key={`s${i}`} {...line} d={`M ${180 - r} 172 V 120 A ${r} ${r} 0 0 1 ${180 + r} 120 V 172`} />
      })}
      {bodies.map((i) => (
        <rect
          key={`b${i}`}
          {...line}
          x={14 + i * 12}
          y={172 + i * 12}
          width={332 - i * 24}
          height={256 - i * 24}
          rx={44 - i * 5}
        />
      ))}
      <circle {...line} cx={180} cy={268} r={22} />
      <circle {...line} cx={180} cy={268} r={12} />
      <path {...line} d="M 130 360 V 344 A 50 50 0 0 1 230 344 V 360" />
      <path {...line} d="M 148 360 V 348 A 32 32 0 0 1 212 348 V 360" />
      {dots.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} fill="primary" cx={cx} cy={cy} r={3} />
      ))}
      {scanMarks.map((i) => (
        <line key={`l${i}`} stroke="accent" strokeWidth={2} x1={14 + i * 7} x2={14 + i * 7} y1={326} y2={354} opacity={1 - i * 0.1} />
      ))}
      {scanMarks.map((i) => (
        <line key={`r${i}`} stroke="accent" strokeWidth={2} x1={346 - i * 7} x2={346 - i * 7} y1={326} y2={354} opacity={1 - i * 0.1} />
      ))}
    </ColorSchemeSVG>
  )
}

export default function ProjectOverview(): JSX.Element {
  const navigate = useNavigate()
  const { id, orgId } = useParams<{ id: string; orgId: string }>()
  const project = mockProjects.find((p) => p.id === id) ?? mockProjects[0]

  return (
    <PageContent>
      <Typography variant="h2" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
        Hello,{' '}
        <Box component="span" sx={{ color: 'primary.main' }}>
          {mockUser.name}
        </Box>
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 5 }}>
        You&apos;re in the{' '}
        <Box component="strong" sx={{ color: 'text.primary' }}>
          {project.name}
        </Box>{' '}
        project. Secure its applications, AI agents and APIs.
      </Typography>

      <Grid container spacing={3} sx={{ mb: 6 }}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card
            variant="outlined"
            sx={{
              height: '100%',
              borderColor: (theme) => `rgba(${theme.vars?.palette.primary.mainChannel} / 0.4)`,
              background: (theme) =>
                `linear-gradient(135deg, rgba(${theme.vars?.palette.primary.mainChannel} / 0.12) 0%, transparent 55%)`,
            }}
          >
            {/* MUI gives the last CardContent a smaller bottom padding; keep it even so the content sits centred */}
            <CardContent sx={{ p: { xs: 3, md: 5 }, '&:last-child': { pb: { xs: 3, md: 5 } }, height: '100%' }}>
              <Stack direction="row" spacing={4} sx={{ alignItems: 'center', height: '100%' }}>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography
                    variant="overline"
                    sx={{ color: 'primary.main', fontWeight: 600, letterSpacing: '0.12em' }}
                  >
                    Start here
                  </Typography>
                  <Typography variant="h3" component="h2" sx={{ fontWeight: 700, mt: 1, mb: 2, maxWidth: 520 }}>
                    Secure workforce, customer, and agent access
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 560 }}>
                    Give every person, application and agent its own identity and scoped access to your tools and
                    APIs.
                  </Typography>

                  <Stack direction="row" spacing={3} sx={{ alignItems: 'center', flexWrap: 'wrap', rowGap: 1, mb: 4 }}>
                    <Typography variant="body1" color="text.secondary">
                      Supports
                    </Typography>
                    {SUPPORTED.map(({ label, icon, color }) => (
                      <Stack key={label} direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
                        <Box sx={{ color, display: 'flex' }}>{icon}</Box>
                        <Typography variant="body2">{label}</Typography>
                      </Stack>
                    ))}
                  </Stack>

                  <Stack direction="row" spacing={2} sx={{ flexWrap: 'wrap', rowGap: 1 }}>
                    <Button variant="contained" startIcon={<Plus size={18} />}>
                      New agent
                    </Button>
                    <Button
                      variant="outlined"
                      startIcon={<Plus size={18} />}
                      onClick={() => navigate(`/o/${orgId}/applications/new`)}
                    >
                      New application
                    </Button>
                  </Stack>
                </Box>
                <Box sx={{ display: { xs: 'none', md: 'block' }, width: 240, flexShrink: 0 }}>
                  <LockIllustration />
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <Stack spacing={3} sx={{ height: '100%' }}>
            <ShortcutCard
              icon={<Users size={22} />}
              title="Users"
              description="The people who sign in to this project's applications, and the groups and roles that give them access."
            >
              <ArrowLink>Add a user</ArrowLink>
              <ArrowLink>Manage users</ArrowLink>
            </ShortcutCard>
            <ShortcutCard
              icon={<Rocket size={22} />}
              title="Deployment"
              description="Configure here, deploy to your first environment, then promote through the rest."
            >
              <ArrowLink>Open the pipeline</ArrowLink>
            </ShortcutCard>
          </Stack>
        </Grid>
      </Grid>

      <Typography variant="h6" component="h2" sx={{ fontWeight: 600, mb: 2 }}>
        Explore More
      </Typography>
      <Card variant="outlined">
        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
          <Grid container spacing={4}>
            {EXPLORE.map((group) => (
              <Grid key={group.title} size={{ xs: 12, sm: 6, md: 3 }}>
                <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center', mb: 1.5 }}>
                  <Box sx={{ color: 'primary.main', display: 'flex' }}>{group.icon}</Box>
                  <Typography variant="body1" component="h3" sx={{ fontWeight: 600 }}>
                    {group.title}
                  </Typography>
                </Stack>
                <Stack spacing={1.25}>
                  {group.links.map((link) => (
                    // eslint-disable-next-line jsx-a11y/anchor-is-valid -- placeholder: the sample has no pages for these yet
                    <Link
                      key={link.label}
                      href="#"
                      color="textPrimary"
                      underline="hover"
                      sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}
                    >
                      <Box sx={{ display: 'flex', color: 'text.secondary' }}>
                        {link.icon ?? <ArrowRight size={16} />}
                      </Box>
                      {link.label}
                    </Link>
                  ))}
                </Stack>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>
    </PageContent>
  )
}
