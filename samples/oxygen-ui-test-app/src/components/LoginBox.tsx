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

import type { JSX, ReactNode } from 'react'
import { Box, Button, Divider, Stack, Typography } from '@wso2/oxygen-ui'
import { Building2, ChoreoLabs, GitHub, Google } from '@wso2/oxygen-ui-icons-react'
import { useNavigate } from 'react-router'

/** The product the sample console belongs to. */
const PRODUCT_NAME = 'Oxygen UI'

/** The sign-in panel: a provider to continue with, which also creates the account on first use. */
export default function LoginBox(): JSX.Element {
  const navigate = useNavigate()
  // The sample has no real sign-in, so every way in opens the console
  const signIn = () => navigate('/o/default')

  const providerButton = (label: string, icon: ReactNode) => (
    <Button
      fullWidth
      variant="outlined"
      size="large"
      startIcon={icon}
      onClick={signIn}
      // White, with a dark label, in both colour schemes, as provider buttons usually are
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
  )

  return (
    <Box>
      <Stack spacing={2} sx={{ alignItems: 'center', textAlign: 'center', mb: 5 }}>
        <ChoreoLabs size={48} aria-hidden />
        <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
          Sign in to {PRODUCT_NAME}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          New here? Continue with Google, GitHub or SSO to create your account and start your 30-day trial. No credit
          card required.
        </Typography>
      </Stack>

      <Stack spacing={2}>
        {providerButton('Continue with Google', <Google />)}
        {providerButton('Continue with GitHub', <GitHub />)}
      </Stack>

      <Divider sx={{ my: 4 }}>OR</Divider>

      {providerButton('Continue with SSO', <Building2 />)}

      <Divider sx={{ mt: 5, mb: 3 }} />
      <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
        {/* The sample has no policy pages, so the names are text, not links that go nowhere */}
        By continuing, you agree to the{' '}
        <Box component="span" sx={{ color: 'text.primary', fontWeight: 500 }}>
          Terms of Service
        </Box>{' '}
        and{' '}
        <Box component="span" sx={{ color: 'text.primary', fontWeight: 500 }}>
          Privacy Policy
        </Box>
        .
      </Typography>
    </Box>
  )
}
