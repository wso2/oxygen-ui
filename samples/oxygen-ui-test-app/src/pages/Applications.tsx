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
  Stack,
  TablePagination,
  Tooltip,
  Typography,
} from '@wso2/oxygen-ui'
import { Pencil, Plus, Trash2 } from '@wso2/oxygen-ui-icons-react'
import { useState, type JSX, type MouseEvent } from 'react'
import { useNavigate, useParams } from 'react-router'
import { mockProjects } from '../mock-data'
import { mockApplications as APPLICATIONS, type Application } from '../mock-data/applications'
import StatusDot from '../components/StatusDot'

/** The organization's applications, from every project. The Project column says where each one lives. */
export default function Applications(): JSX.Element {
  const navigate = useNavigate()
  const { orgId } = useParams<{ orgId: string }>()
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const applications = APPLICATIONS
  const shown = applications.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)

  const appPath = (app: Application) => `/o/${orgId}/applications/${app.id}`
  const projectName = (id: string) => mockProjects.find((project) => project.id === id)?.name ?? id
  // Actions sit inside a clickable row, so they must not also open the application.
  const stop = (event: MouseEvent, action: () => void) => {
    event.stopPropagation()
    action()
  }

  return (
    <PageContent>
      <PageTitle>
        <PageTitle.Header>Applications</PageTitle.Header>
        <PageTitle.SubHeader>Manage your applications and services</PageTitle.SubHeader>
        <PageTitle.Actions>
          <Button
            variant="contained"
            startIcon={<Plus size={18} />}
            onClick={() => navigate(`/o/${orgId}/applications/new`)}
          >
            Add application
          </Button>
        </PageTitle.Actions>
      </PageTitle>

      <ListingTable.Container disablePaper sx={{ mt: 4 }}>
        <ListingTable variant="card" density="standard">
          <ListingTable.Head>
            <ListingTable.Row>
              <ListingTable.Cell>Name</ListingTable.Cell>
              <ListingTable.Cell>Project</ListingTable.Cell>
              <ListingTable.Cell>Type</ListingTable.Cell>
              <ListingTable.Cell>Client ID</ListingTable.Cell>
              <ListingTable.Cell>Status</ListingTable.Cell>
              <ListingTable.Cell>Actions</ListingTable.Cell>
            </ListingTable.Row>
          </ListingTable.Head>
          <ListingTable.Body>
            {shown.map((app) => (
              <ListingTable.Row key={app.id} variant="card" hover clickable onClick={() => navigate(appPath(app))}>
                <ListingTable.Cell>
                  <ListingTable.CellIcon
                    icon={
                      <Avatar variant="rounded" sx={{ width: 36, height: 36, bgcolor: app.color, color: '#fff' }}>
                        {app.icon}
                      </Avatar>
                    }
                    primary={app.name}
                  />
                </ListingTable.Cell>
                <ListingTable.Cell>{projectName(app.projectId)}</ListingTable.Cell>
                <ListingTable.Cell>
                  <Chip label={app.type} size="small" variant="outlined" color="primary" />
                </ListingTable.Cell>
                <ListingTable.Cell>
                  <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                    {app.clientId}
                  </Typography>
                </ListingTable.Cell>
                <ListingTable.Cell>
                  <StatusDot active={app.status === 'active'} label={app.status === 'active' ? 'Active' : 'Inactive'} />
                </ListingTable.Cell>
                <ListingTable.Cell>
                  <Stack direction="row" spacing={0.5}>
                    <Tooltip title="Edit">
                      <IconButton
                        size="small"
                        aria-label={`Edit ${app.name}`}
                        onClick={(event) => stop(event, () => navigate(appPath(app)))}
                      >
                        <Pencil size={18} />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton
                        size="small"
                        color="error"
                        aria-label={`Delete ${app.name}`}
                        onClick={(event) => stop(event, () => console.log('Delete', app.name))}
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
          count={applications.length}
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
