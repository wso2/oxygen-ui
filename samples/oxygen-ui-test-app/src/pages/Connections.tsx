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
  Card,
  CardActionArea,
  CardContent,
  Chip,
  Grid,
  PageContent,
  PageTitle,
  SearchBar,
  Stack,
  Typography,
} from '@wso2/oxygen-ui'
import { GitHub, Google, MessageSquare, Plus, Send } from '@wso2/oxygen-ui-icons-react'
import { useState, type JSX, type ReactNode } from 'react'

/** The product the sample console belongs to. */
const PRODUCT_NAME = 'Oxygen UI'

type Category = 'Social login' | 'SMS'

interface Connection {
  id: string
  name: string
  description: string
  category: Category
  configured: boolean
  icon: ReactNode
}

const CATEGORIES: Category[] = ['Social login', 'SMS']

const CONNECTIONS: Connection[] = [
  {
    id: 'google',
    name: 'Google Login',
    description: 'Let users sign in with their Google account.',
    category: 'Social login',
    configured: false,
    icon: <Google size={40} />,
  },
  {
    id: 'github',
    name: 'GitHub Login',
    description: 'Let users sign in with their GitHub account.',
    category: 'Social login',
    configured: false,
    icon: <GitHub size={40} />,
  },
  {
    id: 'twilio',
    name: 'Twilio SMS',
    description: 'Send SMS one-time passcodes via Twilio.',
    category: 'SMS',
    configured: false,
    icon: <MessageSquare size={36} />,
  },
  {
    id: 'vonage',
    name: 'Vonage SMS',
    description: 'Deliver SMS and email passcodes through Vonage.',
    category: 'SMS',
    configured: false,
    icon: <Send size={36} />,
  },
]

/** A connection from the catalog: its logo, name, whether it is set up, what it does and its category. */
function ConnectionCard({ connection }: { connection: Connection }): JSX.Element {
  return (
    <Card variant="outlined" sx={{ height: '100%' }}>
      <CardActionArea onClick={() => console.log('Open', connection.name)} sx={{ height: '100%' }}>
        <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
          <Box sx={{ display: 'flex', height: 48, alignItems: 'center', mb: 3 }}>{connection.icon}</Box>
          <Typography variant="h6" component="h2" sx={{ fontWeight: 600, mb: 1 }}>
            {connection.name}
          </Typography>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 1 }}>
            <Box
              component="span"
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                bgcolor: connection.configured ? 'success.main' : 'text.disabled',
              }}
            />
            <Typography variant="body2" color="text.secondary">
              {connection.configured ? 'Configured' : 'Not configured'}
            </Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ flex: 1, mb: 3 }}>
            {connection.description}
          </Typography>
          <Typography variant="caption" color="text.disabled">
            #{connection.category.toLowerCase()}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  )
}

/** The last card: set up a connection that the catalog does not have. */
function AddConnectionCard(): JSX.Element {
  return (
    <Card variant="outlined" sx={{ height: '100%', borderStyle: 'dashed', bgcolor: 'transparent' }}>
      <CardActionArea onClick={() => console.log('Add custom connection')} sx={{ height: '100%' }}>
        <Stack spacing={2} sx={{ alignItems: 'center', textAlign: 'center', p: 4 }}>
          <Box
            sx={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: 'action.hover',
            }}
          >
            <Plus size={24} />
          </Box>
          <Typography variant="h6" component="h2" sx={{ fontWeight: 600 }}>
            Add custom connection
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Set up a connection that isn&apos;t in the catalog.
          </Typography>
        </Stack>
      </CardActionArea>
    </Card>
  )
}

/** The organization's connections to external services, such as social logins and SMS providers. */
export default function Connections(): JSX.Element {
  const [searchQuery, setSearchQuery] = useState('')
  const [category, setCategory] = useState<Category | 'All'>('All')

  const query = searchQuery.trim().toLowerCase()
  const connections = CONNECTIONS.filter(
    (connection) =>
      (category === 'All' || connection.category === category) &&
      (connection.name.toLowerCase().includes(query) || connection.description.toLowerCase().includes(query))
  )

  return (
    <PageContent>
      <PageTitle>
        <PageTitle.Header>Connections</PageTitle.Header>
        <PageTitle.SubHeader>Configure the external services {PRODUCT_NAME} connects to.</PageTitle.SubHeader>
      </PageTitle>

      <Box sx={{ mt: 4, mb: 2 }}>
        <SearchBar
          fullWidth
          placeholder="Search connections"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          slotProps={{ htmlInput: { 'aria-label': 'Search connections' } }}
        />
      </Box>

      <Stack direction="row" spacing={1} sx={{ mb: 2 }} role="group" aria-label="Filter by category">
        {(['All', ...CATEGORIES] as const).map((option) => {
          const selected = option === category
          return (
            <Chip
              key={option}
              label={option}
              clickable
              color={selected ? 'primary' : 'default'}
              variant={selected ? 'filled' : 'outlined'}
              aria-pressed={selected}
              onClick={() => setCategory(option)}
            />
          )
        })}
      </Stack>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }} aria-live="polite">
        Showing {connections.length} {connections.length === 1 ? 'connection' : 'connections'}
      </Typography>

      <Grid container spacing={3}>
        {connections.map((connection) => (
          <Grid key={connection.id} size={{ xs: 12, sm: 6, lg: 3 }}>
            <ConnectionCard connection={connection} />
          </Grid>
        ))}
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <AddConnectionCard />
        </Grid>
      </Grid>
    </PageContent>
  )
}
