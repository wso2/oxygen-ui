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
import { Button, Card, PageContent, PageTitle, Stack, StatusIllustration, Typography } from '@wso2/oxygen-ui';
import { Plus } from '@wso2/oxygen-ui-icons-react';
import React from 'react';

const meta: Meta = {
  title: 'Templates/Empty State',
  // Templates are full pages: one preview each, no docs page
  tags: ['!autodocs', 'dev'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * A list page with nothing in it yet: the page title, then a card with the `no-records` illustration,
 * what is missing and why it is useful, and the one action that fills it. The action is the primary
 * button in the card, not in the page title, so there is one way to start.
 */
export const Default: Story = {
  name: 'Empty State',
  render: () => (
    <PageContent>
      <PageTitle>
        <PageTitle.Header>Groups</PageTitle.Header>
        <PageTitle.SubHeader>Gather users so access is granted to them together.</PageTitle.SubHeader>
      </PageTitle>

      <Card variant="outlined" sx={{ mt: 4 }}>
        <Stack spacing={2} sx={{ alignItems: 'center', textAlign: 'center', py: 8, px: 3 }}>
          {/* The heading below says what is empty, so the illustration is decorative */}
          <StatusIllustration status="no-records" width={360} decorative />
          <Typography variant="h5" component="h2">
            No groups yet
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 420 }}>
            Create a group, add users to it, then give the group a role. Everyone in it gets the same access.
          </Typography>
          <Button variant="contained" startIcon={<Plus size={18} />}>
            Add group
          </Button>
        </Stack>
      </Card>
    </PageContent>
  ),
};
