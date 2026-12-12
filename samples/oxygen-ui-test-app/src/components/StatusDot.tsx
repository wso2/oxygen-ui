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

import { Box, Stack, Typography } from '@wso2/oxygen-ui'
import type { JSX } from 'react'

/** A status as a coloured dot and its name: green when active, grey otherwise. */
export default function StatusDot({ active, label }: { active: boolean; label: string }): JSX.Element {
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
      <Box
        component="span"
        sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: active ? 'success.main' : 'text.disabled' }}
      />
      <Typography variant="body2">{label}</Typography>
    </Stack>
  )
}
