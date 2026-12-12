/**
 * Copyright (c) 2025, WSO2 LLC. (https://www.wso2.com).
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

import { Box, ColorSchemeToggle, Grid, Paper, Stack, Typography } from '@wso2/oxygen-ui'
import { Bot, Hexagon, Lock, Workflow } from '@wso2/oxygen-ui-icons-react'
import type { JSX, ReactNode } from 'react'
import LoginBox from '../components/LoginBox'
import RegionMenu from '../components/RegionMenu'
import Logo from '../components/Logo'

/** The product the sample console belongs to. */
const PRODUCT_NAME = 'Oxygen UI'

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
    description:
      'Build integrations and automations, and give AI agents governed access to the systems they need.',
  },
  {
    icon: <Lock size={22} />,
    title: 'Secure every identity',
    description: 'One identity layer for workforce, customer, and agent access.',
  },
]

/** Sign-in: what the product does on the left, and the full-height sign-in panel on the right. */
export default function LoginPage(): JSX.Element {
  return (
    <Box sx={{ height: '100vh', display: 'flex' }}>
      {/* Top right, level with the theme controls at the top left, and as near the edge as the error pages' controls */}
      <Stack
        direction="row"
        spacing={2}
        sx={{
          position: 'fixed',
          // On phones the theme menu fills the first row, so these take the row below it
          top: { xs: 'calc(3.7rem + 54px)', sm: '3.7rem' },
          right: { xs: '1rem', sm: '3rem' },
          zIndex: 2,
          height: 46,
          alignItems: 'center',
        }}
      >
        <ColorSchemeToggle />
        <RegionMenu />
      </Stack>
      <Grid container sx={{ flex: 1 }}>
        <Grid
          size={{ xs: 12, md: 8 }}
          sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', px: { md: 10, lg: 18 }, py: 10 }}
        >
          <Stack spacing={4} sx={{ maxWidth: 640, alignItems: 'flex-start' }}>
            <Logo height={52} />
            <Box>
              <Typography variant="h2" component="p" sx={{ fontWeight: 700, mb: 2 }}>
                One platform for your APIs, AI agents, integrations, and identity.
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Sign in to {PRODUCT_NAME}, or create your account and start a free 30-day trial.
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
              // Slightly see-through, so the particle background shows faintly behind the panel:
              // navy in dark mode, white in light mode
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
              <LoginBox />
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}
