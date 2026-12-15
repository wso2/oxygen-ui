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
} from '@wso2/oxygen-ui';
import { ArrowRight, Bot, Box as BoxIcon, Group, Languages, Plus } from '@wso2/oxygen-ui-icons-react';
import React, { type ReactNode } from 'react';

const meta: Meta = {
  title: 'Templates/Dashboard',
  // Templates are full pages: one preview each, no docs page
  tags: ['!autodocs', 'dev'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

const SHORTCUTS = [
  {
    title: 'Translations',
    description: 'The words your sign-in pages show, in every language you offer.',
    action: 'Add a language',
    icon: <Languages size={22} />,
  },
  {
    title: 'Groups',
    description: 'Users gathered so access is granted to them together.',
    action: 'Add a group',
    icon: <Group size={22} />,
  },
  {
    title: 'Agent types',
    description: 'The attributes each kind of AI agent has, shared by every project.',
    action: 'Add an agent type',
    icon: <Bot size={22} />,
  },
];

const PROJECTS = [
  { name: 'Default', description: 'Applications, AI agents and APIs secured by default', updated: '1 minute ago' },
  { name: 'E-Commerce Platform', description: 'Authentication and user management for e-commerce', updated: '2 hours ago' },
  { name: 'Banking Application', description: 'Secure authentication flows for banking services', updated: '1 day ago' },
];

/** An icon on a tinted square of the primary colour, as the cards and project rows lead with. */
const IconTile = ({ children, size = 48 }: { children: ReactNode; size?: number }) => (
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
);

/** A full-width row that opens something, with its label on the left and an arrow on the right. */
const ActionRow = ({ children }: { children: ReactNode }) => (
  <ButtonBase
    component="a"
    href="#"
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
);

/**
 * An organization's home: a greeting, shortcut cards for the shared settings, and the latest projects
 * with a way to the rest.
 */
export const Default: Story = {
  name: 'Dashboard',
  render: () => (
    <PageContent>
      <Typography variant="h2" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
        Hello,{' '}
        {/* Typography's `color` prop: each theme draws primary text at 4.5:1, where the fill orange is lighter */}
        <Typography component="span" variant="inherit" color="primary">
          Administrator
        </Typography>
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
              <ActionRow>{shortcut.action}</ActionRow>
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
            {PROJECTS.length}
          </Typography>
          <Box sx={{ flex: 1 }} />
          <Button variant="outlined" startIcon={<Plus size={18} />}>
            Create project
          </Button>
        </Stack>
        <Divider />
        {PROJECTS.map((project) => (
          <Box key={project.name}>
            <ButtonBase
              component="a"
              href="#"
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
              <RelativeTime time={project.updated} />
            </ButtonBase>
            <Divider />
          </Box>
        ))}
        <Stack direction="row" sx={{ justifyContent: 'flex-end' }}>
          <Box>
            <ActionRow>
              <Box component="span" sx={{ mr: 1 }}>
                More projects
              </Box>
            </ActionRow>
          </Box>
        </Stack>
      </Card>
    </PageContent>
  ),
};
