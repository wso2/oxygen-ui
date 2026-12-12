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
  ColorSchemeImage,
  ColorSchemeToggle,
  Divider,
  Grid,
  Link,
  Menu,
  MenuItem,
  Paper,
  ParticleBackground,
  Stack,
  Typography,
} from '@wso2/oxygen-ui';
import { Bot, Building2, ChevronDown, ChoreoLabs, GitHub, Google, Hexagon, Lock, Workflow } from '@wso2/oxygen-ui-icons-react';
import { expect, screen } from 'storybook/test';
import React, { useState, type ReactNode } from 'react';

const meta: Meta = {
  title: 'Templates/Login',
  // Templates are full pages: one preview each, no docs page
  tags: ['!autodocs', 'dev'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

const FEATURES: { icon: ReactNode; title: string; description: string }[] = [
  {
    icon: <Bot size={22} />,
    title: 'Govern every agent and AI service',
    description:
      'Control which agents and AI services run, keep AI costs in check, and protect the data they touch, wherever they are hosted.',
  },
  {
    icon: <Hexagon size={22} />,
    title: 'Govern and manage every API',
    description: 'Publish, secure, and monitor every API from one control plane.',
  },
  {
    icon: <Workflow size={22} />,
    title: 'Connect agents with systems and data',
    description: 'Build integrations and automations, and give AI agents governed access to the systems they need.',
  },
  {
    icon: <Lock size={22} />,
    title: 'Secure every identity',
    description: 'One identity layer for workforce, customer, and agent access.',
  },
];

const REGIONS = ['US', 'EU'];

/** Where the account's data is kept, picked before signing in. */
const RegionMenu = () => {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [region, setRegion] = useState(REGIONS[0]);

  return (
    <>
      <Button
        variant="outlined"
        color="secondary"
        size="small"
        endIcon={<ChevronDown size={16} />}
        onClick={(event) => setAnchor(event.currentTarget)}
        aria-haspopup="menu"
        aria-expanded={Boolean(anchor)}
      >
        Data region: {region}
      </Button>
      <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
        {REGIONS.map((option) => (
          <MenuItem
            key={option}
            selected={option === region}
            onClick={() => {
              setRegion(option);
              setAnchor(null);
            }}
          >
            {option}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

/** A sign-in provider: white with a dark label in both colour schemes, as provider buttons usually are. */
const ProviderButton = ({ label, icon }: { label: string; icon: ReactNode }) => (
  <Button
    fullWidth
    variant="outlined"
    size="large"
    startIcon={icon}
    sx={{
      bgcolor: '#FFFFFF',
      color: '#1F2328',
      borderColor: 'rgba(31, 35, 40, 0.25)',
      '&:hover, &.Mui-focusVisible, &:active': {
        bgcolor: '#F2F3F5',
        color: '#1F2328',
        borderColor: 'rgba(31, 35, 40, 0.4)',
      },
    }}
  >
    {label}
  </Button>
);

/**
 * Sign-in on a full-height split screen: what the product does on the left, and a slightly see-through
 * sign-in panel on the right with the sign-in providers. The colour scheme and data region controls sit
 * at the top right.
 */
export const Default: Story = {
  name: 'Login',
  render: () => (
    <Box sx={{ height: '100vh', display: 'flex', position: 'relative' }}>
      <ParticleBackground opacity={0.5} />
      <Stack
        direction="row"
        spacing={2}
        sx={{ position: 'absolute', top: '2.5rem', right: '3rem', zIndex: 2, alignItems: 'center' }}
      >
        <ColorSchemeToggle />
        <RegionMenu />
      </Stack>
      <Grid container sx={{ flex: 1, position: 'relative' }}>
        <Grid
          size={{ xs: 12, md: 8 }}
          sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', px: { md: 10, lg: 18 }, py: 10 }}
        >
          <Stack spacing={4} sx={{ maxWidth: 640, alignItems: 'flex-start' }}>
            <ColorSchemeImage
              src={{ light: 'oxygen-ui-logo.svg', dark: 'oxygen-ui-logo-inverted.svg' }}
              alt={{ light: 'Oxygen UI', dark: 'Oxygen UI' }}
              height={52}
              width="auto"
            />
            <Box>
              <Typography variant="h2" component="p" sx={{ fontWeight: 700, mb: 2 }}>
                One platform for your APIs, AI agents, integrations, and identity.
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Sign in to Oxygen UI, or create your account and start a free 30-day trial.
              </Typography>
            </Box>
            <Stack component="ul" spacing={3.5} sx={{ listStyle: 'none', p: 0, m: 0 }}>
              {FEATURES.map((feature) => (
                <Stack component="li" key={feature.title} direction="row" spacing={2.5}>
                  <Box sx={{ color: 'text.secondary', display: 'flex', pt: 0.25 }}>{feature.icon}</Box>
                  <Box>
                    <Typography variant="h6" component="h2" sx={{ fontWeight: 600 }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {feature.description}
                    </Typography>
                  </Box>
                </Stack>
              ))}
            </Stack>
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Paper
            square
            sx={(theme) => ({
              // Slightly see-through, so the particle background shows faintly behind the panel
              bgcolor: 'rgba(255, 255, 255, 0.65)',
              backdropFilter: 'blur(8px)',
              ...theme.applyStyles('dark', { bgcolor: 'rgba(14, 23, 51, 0.7)', backgroundImage: 'none' }),
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              p: { xs: 3, sm: 6 },
            })}
          >
            <Box sx={{ width: '100%', maxWidth: 440 }}>
              <Stack spacing={2} sx={{ alignItems: 'center', textAlign: 'center', mb: 5 }}>
                <ChoreoLabs size={48} aria-hidden />
                <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
                  Sign in to Oxygen UI
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  New here? Continue with Google, GitHub or SSO to create your account and start your 30-day trial. No
                  credit card required.
                </Typography>
              </Stack>
              <Stack spacing={2}>
                <ProviderButton label="Continue with Google" icon={<Google />} />
                <ProviderButton label="Continue with GitHub" icon={<GitHub />} />
              </Stack>
              <Divider sx={{ my: 4 }}>OR</Divider>
              <ProviderButton label="Continue with SSO" icon={<Building2 />} />
              <Divider sx={{ mt: 5, mb: 3 }} />
              <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
                By continuing, you agree to the{' '}
                <Link href="#terms" color="textPrimary">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="#privacy" color="textPrimary">
                  Privacy Policy
                </Link>
                .
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Data region: US' }));
    // The menu opens in a portal, outside the canvas
    await userEvent.click(await screen.findByRole('menuitem', { name: 'EU' }));
    await expect(canvas.getByRole('button', { name: 'Data region: EU' })).toBeVisible();
  },
};
