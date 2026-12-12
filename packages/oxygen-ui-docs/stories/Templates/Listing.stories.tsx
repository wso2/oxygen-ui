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
  Avatar,
  Box,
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
} from '@wso2/oxygen-ui';
import { Compass, House, Pencil, Plus, ShoppingBag, Smartphone, Trash2 } from '@wso2/oxygen-ui-icons-react';
import { expect } from 'storybook/test';
import React, { useState, type ReactNode } from 'react';

const meta: Meta = {
  // Templates are full pages: one preview each, no docs page
  tags: ['!autodocs', 'dev'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

interface Application {
  name: string;
  type: string;
  clientId: string;
  active: boolean;
  icon: ReactNode;
  color: string;
}

const APPLICATIONS: Application[] = [
  { name: 'Cool Clocks Enter', type: 'React', clientId: 'mj35CsVrB38woBsQrNiJkg', active: true, icon: <House size={18} />, color: '#5C6BC0' },
  { name: 'Giant Clocks Do', type: 'React', clientId: 'VTqVAKgrkkBbtMDAdGT2mA', active: true, icon: <Compass size={18} />, color: '#2E7D32' },
  { name: 'Shopfront', type: 'Next.js', clientId: 'p8RzQ1mYwLk3sTn6VbXc0A', active: true, icon: <ShoppingBag size={18} />, color: '#BF360C' },
  { name: 'Mobile Banking', type: 'iOS', clientId: 'Zx4Hq7JdN2vRm9KfLs1TgQ', active: false, icon: <Smartphone size={18} />, color: '#7B1FA2' },
];

/** A status as a coloured dot and its name. */
const StatusDot = ({ active }: { active: boolean }) => (
  <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
    <Box
      component="span"
      sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: active ? 'success.main' : 'text.disabled' }}
    />
    <Typography variant="body2">{active ? 'Active' : 'Inactive'}</Typography>
  </Stack>
);

const ApplicationsList = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const shown = APPLICATIONS.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <PageContent>
      <PageTitle>
        <PageTitle.Header>Applications</PageTitle.Header>
        <PageTitle.SubHeader>Manage your applications and services</PageTitle.SubHeader>
        <PageTitle.Actions>
          <Button variant="contained" startIcon={<Plus size={18} />}>
            Add application
          </Button>
        </PageTitle.Actions>
      </PageTitle>

      <ListingTable.Container disablePaper sx={{ mt: 4 }}>
        <ListingTable variant="card" density="standard">
          <ListingTable.Head>
            <ListingTable.Row>
              <ListingTable.Cell>Name</ListingTable.Cell>
              <ListingTable.Cell>Type</ListingTable.Cell>
              <ListingTable.Cell>Client ID</ListingTable.Cell>
              <ListingTable.Cell>Status</ListingTable.Cell>
              <ListingTable.Cell>Actions</ListingTable.Cell>
            </ListingTable.Row>
          </ListingTable.Head>
          <ListingTable.Body>
            {shown.map((app) => (
              <ListingTable.Row key={app.clientId} variant="card" hover>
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
                <ListingTable.Cell>
                  <Chip label={app.type} size="small" variant="outlined" color="primary" />
                </ListingTable.Cell>
                <ListingTable.Cell>
                  <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                    {app.clientId}
                  </Typography>
                </ListingTable.Cell>
                <ListingTable.Cell>
                  <StatusDot active={app.active} />
                </ListingTable.Cell>
                <ListingTable.Cell>
                  <Stack direction="row" spacing={0.5}>
                    <Tooltip title="Edit">
                      <IconButton size="small" aria-label={`Edit ${app.name}`}>
                        <Pencil size={18} />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton size="small" color="error" aria-label={`Delete ${app.name}`}>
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
          count={APPLICATIONS.length}
          page={page}
          rowsPerPage={rowsPerPage}
          rowsPerPageOptions={[2, 10, 25]}
          onPageChange={(_event, next) => setPage(next)}
          onRowsPerPageChange={(event) => {
            setRowsPerPage(Number(event.target.value));
            setPage(0);
          }}
          sx={{ borderTop: 1, borderColor: 'divider' }}
        />
      </ListingTable.Container>
    </PageContent>
  );
};

/**
 * A list of items as card rows: an icon and name, a tag, a monospaced ID, a status dot, and edit and
 * delete actions named for their row, with pagination under the rows.
 */
export const Default: Story = {
  name: 'Listing',
  render: () => <ApplicationsList />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Edit Cool Clocks Enter' })).toBeVisible();
    // Ten rows a page fit every item, so there is no next page
    await expect(canvas.getByRole('button', { name: 'Go to next page' })).toBeDisabled();
  },
};
