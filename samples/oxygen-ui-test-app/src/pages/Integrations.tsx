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
  Button,
  Chip,
  IconButton,
  ListingTable,
  PageContent,
  PageTitle,
  RelativeTime,
  Stack,
  TablePagination,
  Tooltip,
} from '@wso2/oxygen-ui'
import { Cable, Pencil, Plus, Timer, Trash2, Webhook, Workflow } from '@wso2/oxygen-ui-icons-react'
import { useState, type JSX, type MouseEvent, type ReactNode } from 'react'
import { useNavigate, useParams } from 'react-router'
import StatusDot from '../components/StatusDot'

interface Integration {
  id: string
  name: string
  description: string
  type: 'API' | 'Event' | 'Scheduled' | 'Webhook'
  status: 'running' | 'stopped'
  lastUpdated: string
}

const INTEGRATIONS: Integration[] = [
  { id: '1', name: 'Order Sync', description: 'Keeps orders in step between the store and the warehouse', type: 'API', status: 'running', lastUpdated: '2 hours ago' },
  { id: '2', name: 'Customer Events', description: 'Publishes sign-ups and profile changes to the CRM', type: 'Event', status: 'running', lastUpdated: '1 day ago' },
  { id: '3', name: 'Nightly Report', description: 'Sends the day’s sign-in report to the security team', type: 'Scheduled', status: 'stopped', lastUpdated: '3 days ago' },
  { id: '4', name: 'Payment Webhooks', description: 'Receives payment updates from the payment provider', type: 'Webhook', status: 'running', lastUpdated: '1 week ago' },
]

const TYPE_ICONS: Record<Integration['type'], ReactNode> = {
  API: <Cable size={18} />,
  Event: <Workflow size={18} />,
  Scheduled: <Timer size={18} />,
  Webhook: <Webhook size={18} />,
}

/** A project's integrations: each opens in the integration editor, and "Add integration" starts a new one. */
export default function Integrations(): JSX.Element {
  const navigate = useNavigate()
  const { orgId, id } = useParams<{ orgId: string; id: string }>()
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const projectPath = `/o/${orgId}/projects/${id}`
  const shown = INTEGRATIONS.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
  const open = (integration: Integration) => navigate(`${projectPath}/components/${integration.id}`)
  // Actions sit inside a clickable row, so they must not also open the integration.
  const stop = (event: MouseEvent, action: () => void) => {
    event.stopPropagation()
    action()
  }

  return (
    <PageContent>
      <PageTitle>
        <PageTitle.Header>Integrations</PageTitle.Header>
        <PageTitle.SubHeader>Connect this project to other systems, and keep their data in step</PageTitle.SubHeader>
        <PageTitle.Actions>
          <Button variant="contained" startIcon={<Plus size={18} />} onClick={() => navigate(`${projectPath}/components/new`)}>
            Add integration
          </Button>
        </PageTitle.Actions>
      </PageTitle>

      <ListingTable.Container disablePaper sx={{ mt: 4 }}>
        <ListingTable variant="card" density="standard">
          <ListingTable.Head>
            <ListingTable.Row>
              <ListingTable.Cell>Name</ListingTable.Cell>
              <ListingTable.Cell>Type</ListingTable.Cell>
              <ListingTable.Cell>Status</ListingTable.Cell>
              <ListingTable.Cell>Last updated</ListingTable.Cell>
              <ListingTable.Cell>Actions</ListingTable.Cell>
            </ListingTable.Row>
          </ListingTable.Head>
          <ListingTable.Body>
            {shown.map((integration) => (
              <ListingTable.Row key={integration.id} variant="card" hover clickable onClick={() => open(integration)}>
                <ListingTable.Cell>
                  <ListingTable.CellIcon
                    icon={
                      <Avatar
                        variant="rounded"
                        sx={{
                          width: 36,
                          height: 36,
                          color: 'primary.main',
                          bgcolor: (theme) => `rgba(${theme.vars?.palette.primary.mainChannel} / 0.12)`,
                        }}
                      >
                        {TYPE_ICONS[integration.type]}
                      </Avatar>
                    }
                    primary={integration.name}
                    secondary={integration.description}
                  />
                </ListingTable.Cell>
                <ListingTable.Cell>
                  <Chip label={integration.type} size="small" variant="outlined" color="primary" />
                </ListingTable.Cell>
                <ListingTable.Cell>
                  <StatusDot
                    active={integration.status === 'running'}
                    label={integration.status === 'running' ? 'Running' : 'Stopped'}
                  />
                </ListingTable.Cell>
                <ListingTable.Cell>
                  <RelativeTime time={integration.lastUpdated} size="small" />
                </ListingTable.Cell>
                <ListingTable.Cell>
                  <Stack direction="row" spacing={0.5}>
                    <Tooltip title="Edit">
                      <IconButton
                        size="small"
                        aria-label={`Edit ${integration.name}`}
                        onClick={(event) => stop(event, () => open(integration))}
                      >
                        <Pencil size={18} />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton
                        size="small"
                        color="error"
                        aria-label={`Delete ${integration.name}`}
                        onClick={(event) => stop(event, () => console.log('Delete', integration.name))}
                      >
                        <Trash2 size={18} />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </ListingTable.Cell>
              </ListingTable.Row>
            ))}
          </ListingTable.Body>
        </ListingTable>
        <TablePagination
          component="div"
          count={INTEGRATIONS.length}
          page={page}
          rowsPerPage={rowsPerPage}
          rowsPerPageOptions={[5, 10, 25]}
          onPageChange={(_event, next) => setPage(next)}
          onRowsPerPageChange={(event) => {
            setRowsPerPage(Number(event.target.value))
            setPage(0)
          }}
          sx={{ borderTop: 1, borderColor: 'divider' }}
        />
      </ListingTable.Container>
    </PageContent>
  )
}
