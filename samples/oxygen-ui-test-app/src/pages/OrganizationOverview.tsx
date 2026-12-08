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
  Box,
  Button,
  ButtonBase,
  Card,
  CardContent,
  Divider,
  Grid,
  PageContent,
  RelativeTime,
  Stack,
  Typography,
} from '@wso2/oxygen-ui'
import { ArrowRight, Bot, Box as BoxIcon, Group, Languages, Plus } from '@wso2/oxygen-ui-icons-react'
import type { JSX, ReactNode } from 'react'
import { Link as NavigateLink, useNavigate, useParams } from 'react-router'
import { mockOrganizations, mockProjects, mockUser } from '../mock-data'

/** How many projects the overview lists before "More projects". */
const PROJECTS_SHOWN = 3

const SHORTCUTS = [
  {
    title: 'Translations',
    description: 'The words your sign-in pages show, in every language you offer.',
    action: 'Add a language',
    icon: <Languages size={22} />,
    to: 'translations',
  },
  {
    title: 'Groups',
    description: 'Users gathered so access is granted to them together.',
    action: 'Add a group',
    icon: <Group size={22} />,
    to: 'groups',
  },
  {
    title: 'Agent types',
    description: 'The attributes each kind of AI agent has, shared by every project.',
    action: 'Add an agent type',
    icon: <Bot size={22} />,
  },
]

/** An icon on a tinted square, as the cards and project rows lead with. */
function IconTile({ children, size = 48 }: { children: ReactNode; size?: number }): JSX.Element {
  return (
    <Box
      sx={{
        width: size,
        height: size,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 1.5,
        color: 'primary.main',
        bgcolor: (theme) => `rgba(${theme.vars?.palette.primary.mainChannel} / 0.12)`,
      }}
    >
      {children}
    </Box>
  )
}

/** A full-width row that opens something, with its label on the left and an arrow on the right. */
function ActionRow({ children, to = '#' }: { children: ReactNode; to?: string }): JSX.Element {
  return (
    <ButtonBase
      component={NavigateLink}
      to={to}
      sx={{
        width: '100%',
        justifyContent: 'space-between',
        px: 3,
        py: 2,
        typography: 'body1',
        fontWeight: 500,
        color: 'text.primary',
        '&:hover': { bgcolor: 'action.hover' },
      }}
    >
      {children}
      <ArrowRight size={18} />
    </ButtonBase>
  )
}

export default function OrganizationOverview(): JSX.Element {
  const navigate = useNavigate()
  const { orgId } = useParams<{ orgId: string }>()
  const organization = mockOrganizations.find((org) => org.orgId === orgId) ?? mockOrganizations[0]
  const projectsPath = `/o/${organization.orgId}/projects`

  return (
    <PageContent>
      <Typography variant="h2" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
        Hello,{' '}
        <Box component="span" sx={{ color: 'primary.main' }}>
          {mockUser.name}
        </Box>
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 5 }}>
        Shared settings here apply to every project. Each project manages its resources in isolation and propagates
        them to your production runtime environment through a dedicated pipeline.
      </Typography>

      <Grid container spacing={3} sx={{ mb: 6 }}>
        {SHORTCUTS.map((shortcut) => (
          <Grid key={shortcut.title} size={{ xs: 12, md: 4 }}>
            <Card variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ p: 3, flex: 1 }}>
                <Stack direction="row" spacing={2.5}>
                  <IconTile>{shortcut.icon}</IconTile>
                  <Box>
                    <Typography variant="body1" component="h2" sx={{ fontWeight: 600, mb: 0.5 }}>
                      {shortcut.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {shortcut.description}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
              <Divider />
              <ActionRow to={shortcut.to ? `/o/${organization.orgId}/${shortcut.to}` : undefined}>
                {shortcut.action}
              </ActionRow>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card variant="outlined">
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center', px: 3, py: 2 }}>
          <Typography variant="h6" component="h2" sx={{ fontWeight: 600 }}>
            Projects
          </Typography>
          <Divider orientation="vertical" flexItem />
          <Typography variant="body1" color="text.secondary">
            {mockProjects.length}
          </Typography>
          <Box sx={{ flex: 1 }} />
          <Button variant="outlined" startIcon={<Plus size={18} />} onClick={() => navigate(`${projectsPath}/new`)}>
            Create project
          </Button>
        </Stack>
        <Divider />
        {mockProjects.slice(0, PROJECTS_SHOWN).map((project) => (
          <Box key={project.id}>
            <ButtonBase
              component={NavigateLink}
              to={`${projectsPath}/${project.id}`}
              sx={{
                width: '100%',
                justifyContent: 'flex-start',
                gap: 2,
                px: 3,
                py: 2.5,
                textAlign: 'left',
                '&:hover': { bgcolor: 'action.hover' },
              }}
            >
              <IconTile size={40}>
                <BoxIcon size={20} />
              </IconTile>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  {project.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" noWrap>
                  {project.description}
                </Typography>
              </Box>
              {project.lastUpdated && <RelativeTime time={project.lastUpdated} />}
            </ButtonBase>
            <Divider />
          </Box>
        ))}
        <Stack direction="row" sx={{ justifyContent: 'flex-end' }}>
          <Box sx={{ width: 'auto' }}>
            <ActionRow to={projectsPath}>
              <Box component="span" sx={{ mr: 1 }}>
                More projects
              </Box>
            </ActionRow>
          </Box>
        </Stack>
      </Card>
    </PageContent>
  )
}
