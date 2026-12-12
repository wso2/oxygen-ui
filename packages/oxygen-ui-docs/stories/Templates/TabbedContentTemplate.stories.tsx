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
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  IconButton,
  Link,
  PageContent,
  Stack,
  Tab,
  Tabs,
  Tooltip,
  Typography,
} from '@wso2/oxygen-ui';
import { ArrowLeft, ArrowRight, ArrowUpRight, Atom, Copy, House, SquarePen } from '@wso2/oxygen-ui-icons-react';
import { expect } from 'storybook/test';
import React, { useState } from 'react';

const meta: Meta = {
  title: 'Templates/Tabbed Content',
  // Templates are full pages: one preview each, no docs page
  tags: ['!autodocs', 'dev'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

const TABS = ['Overview', 'Access', 'Credentials', 'Flows', 'Customization', 'Token', 'Organization Access', 'Advanced'];
const CLIENT_ID = 'mj35CsVrB38woBsQrNiJkg';

/** A pencil button that edits the thing beside it. */
const EditButton = ({ label }: { label: string }) => (
  <Tooltip title={label}>
    <IconButton size="small" aria-label={label} sx={{ color: 'text.secondary' }}>
      <SquarePen size={18} />
    </IconButton>
  </Tooltip>
);

/** A heading for a part of a card, with a link to where it is changed. */
const SectionHeader = ({ title, action }: { title: string; action: string }) => (
  <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
    <Typography variant="overline" color="text.secondary">
      {title}
    </Typography>
    <Link href="#" underline="none" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, fontWeight: 500 }}>
      {action}
      <ArrowRight size={16} />
    </Link>
  </Stack>
);

/** The first tab: how to connect the application, and what its users see when they sign in. */
const OverviewTab = () => (
  <Grid container spacing={3}>
    <Grid size={{ xs: 12, lg: 7 }}>
      <Card variant="outlined" sx={{ height: '100%' }}>
        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
          <Stack direction="row" spacing={2} sx={{ alignItems: 'center', mb: 3 }}>
            <Avatar sx={{ width: 44, height: 44, bgcolor: 'action.hover', color: 'info.main' }}>
              <Atom size={22} />
            </Avatar>
            <Typography variant="h6" component="h2" sx={{ flex: 1 }}>
              Connect your React app
            </Typography>
            <Link href="#" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, fontWeight: 500 }}>
              Read the full guide
              <ArrowUpRight size={16} />
            </Link>
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Install the SDK, wrap the app in its provider with this client ID, then add sign-in and sign-out buttons.
          </Typography>
          <Stack
            direction="row"
            sx={{ alignItems: 'center', justifyContent: 'space-between', p: 2, border: 1, borderColor: 'divider', borderRadius: 1.5 }}
          >
            <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
              npm install @thunderid/react
            </Typography>
            <Button variant="contained" size="small" startIcon={<Copy size={16} />}>
              Copy
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Grid>
    <Grid size={{ xs: 12, lg: 5 }}>
      <Card variant="outlined" sx={{ height: '100%' }}>
        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
          <Typography variant="h6" component="h2">
            Sign-in experience
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            What users see when they sign in to Cool Clocks Enter.
          </Typography>
          <SectionHeader title="Theme used" action="Edit in customization" />
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', p: 1.5, mb: 3, border: 1, borderColor: 'divider', borderRadius: 1 }}>
            <Box sx={{ width: 18, height: 18, borderRadius: '50%', bgcolor: 'primary.main' }} />
            <Typography variant="body2">Default</Typography>
          </Stack>
          <SectionHeader title="Flows" action="Edit in flows" />
          <Typography variant="body2" sx={{ p: 1.5, border: 1, borderColor: 'divider', borderRadius: 1 }}>
            Basic login
          </Typography>
        </CardContent>
      </Card>
    </Grid>
  </Grid>
);

/** A tab with its settings. Credentials shows the client ID; the rest show what they hold. */
const SettingsTab = ({ title }: { title: string }) => (
  <Card variant="outlined">
    <CardContent sx={{ p: { xs: 3, md: 4 } }}>
      <Typography variant="h6" component="h2" sx={{ mb: 1 }}>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {title} settings for Cool Clocks Enter.
      </Typography>
      {title === 'Credentials' && (
        <>
          <Divider sx={{ my: 3 }} />
          <Typography variant="overline" color="text.secondary" component="p">
            Client ID
          </Typography>
          <Typography variant="body1" sx={{ fontFamily: 'monospace' }}>
            {CLIENT_ID}
          </Typography>
        </>
      )}
    </CardContent>
  </Card>
);

const ApplicationDetails = () => {
  const [tab, setTab] = useState(0);

  return (
    <PageContent>
      <Link href="#" underline="hover" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, mb: 3, fontWeight: 500 }}>
        <ArrowLeft size={18} />
        Back to applications
      </Link>

      <Stack direction="row" spacing={3} sx={{ alignItems: 'flex-start', mb: 4 }}>
        <Box sx={{ position: 'relative', flexShrink: 0 }}>
          <Avatar
            variant="rounded"
            sx={{ width: 72, height: 72, bgcolor: '#5C6BC0', color: '#fff', '& svg': { width: 36, height: 36 } }}
          >
            <House />
          </Avatar>
          <IconButton
            size="small"
            aria-label="Change icon"
            sx={{
              position: 'absolute',
              right: -8,
              bottom: -8,
              bgcolor: 'background.paper',
              border: 1,
              borderColor: 'divider',
              '&:hover': { bgcolor: 'background.paper' },
            }}
          >
            <SquarePen size={14} />
          </IconButton>
        </Box>
        <Box>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <Typography variant="h3" component="h1">
              Cool Clocks Enter
            </Typography>
            <EditButton label="Edit name" />
          </Stack>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 1 }}>
            <Typography variant="body1" color="text.secondary">
              No description
            </Typography>
            <EditButton label="Edit description" />
          </Stack>
          <Chip label="React" size="small" variant="outlined" color="primary" />
        </Box>
      </Stack>

      <Tabs
        value={tab}
        onChange={(_event, next: number) => setTab(next)}
        variant="scrollable"
        scrollButtons="auto"
        aria-label="Application settings"
        sx={{ mb: 4, borderBottom: 1, borderColor: 'divider' }}
      >
        {TABS.map((label, index) => (
          <Tab key={label} label={label} id={`application-tab-${index}`} aria-controls={`application-tabpanel-${index}`} />
        ))}
      </Tabs>

      <Box role="tabpanel" id={`application-tabpanel-${tab}`} aria-labelledby={`application-tab-${tab}`}>
        {tab === 0 ? <OverviewTab /> : <SettingsTab title={TABS[tab]} />}
      </Box>
    </PageContent>
  );
};

/**
 * A details page: a way back, the item's icon, name, description and type, each editable, then its
 * settings in tabs under the header. The first tab is an overview in cards; the others hold one area
 * of settings each.
 */
export const Default: Story = {
  name: 'Tabbed Content',
  render: () => <ApplicationDetails />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('tab', { name: 'Overview' })).toHaveAttribute('aria-selected', 'true');
    await userEvent.click(canvas.getByRole('tab', { name: 'Credentials' }));
    await expect(canvas.getByText(CLIENT_ID)).toBeVisible();
  },
};
