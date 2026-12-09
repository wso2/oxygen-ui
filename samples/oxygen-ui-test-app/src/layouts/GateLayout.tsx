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

import { Outlet } from 'react-router'
import { Box, Layout, ParticleBackground, Stack } from '@wso2/oxygen-ui'
import ThemeMenu from '../components/ThemeMenu'
import type { JSX } from 'react'

export default function GateLayout(): JSX.Element {
  return (
    <Layout.Content>
      <ParticleBackground opacity={0.5} />
      <Box sx={{ height: '100%' }}>
        <Stack
          direction="row"
          spacing={2}
          sx={{
            position: 'fixed',
            top: '3.7rem',
            // Nearer the edge on phones, where the login page's controls take the row below
            left: { xs: '1rem', sm: '8rem' },
            // The same row height as the login page's top-right controls, so the two line up
            height: 46,
            alignItems: 'center',
            zIndex: 2
          }}
        >
          <ThemeMenu />
        </Stack>
        <Outlet />
      </Box>
    </Layout.Content>
  );
}
