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

import { Divider, Form, PageTitle, PageContent, Stack, Typography } from '@wso2/oxygen-ui'
import { useState, type JSX } from 'react'
import { useParams } from 'react-router'
import BackLink from '../components/BackLink'
import { ChoreoLabs, ExternalLinkIcon, Import, Network } from '@wso2/oxygen-ui-icons-react'
import {
  IntegrationTypeCard,
  IntegrationWizard,
  SampleAppCard,
  SampleIntegrationsSection,
} from '../components/ComponentCreate'

export default function ComponentCreate(): JSX.Element {
  const { orgId, id } = useParams<{ orgId: string; id?: string }>()

  const [page, setPage] = useState<'select-type' | 'configuration'>('select-type')

  if (page === 'select-type') {
    return (
      <PageContent>
        <BackLink to={`/o/${orgId}/projects/${id}/integrations`}>Back to integrations</BackLink>
        <PageTitle>
          <PageTitle.Header>Get started  with your Integration</PageTitle.Header>
          <PageTitle.SubHeader>Follow the steps below to create a new integration</PageTitle.SubHeader>
        </PageTitle>

        <Stack spacing={2} sx={{ maxWidth: 'xl', mx: 'auto' }}>
          <Stack direction="row" spacing={2}>
            <Form.Stack direction="row" sx={{ width: 'md' }}>
              <IntegrationTypeCard
                icon={Network}
                title="Create a new Integration"
                description="Start developing in a complete, browser-based development environment."
                tooltipText="What is this?"
                onClick={() => setPage('configuration')}
              />
              <IntegrationTypeCard
                icon={Import}
                title="Import an Integration"
                description="Connect your existing code repository, and start building instantly"
                tooltipText="What is this?"
              />
            </Form.Stack>
            <Divider orientation="vertical" flexItem />
            <SampleIntegrationsSection>
              <SampleAppCard
                title="Sample Integration 1"
                subtitle="Sample Integration 1"
                description="Sample Integration 1"
                icon={<ChoreoLabs />}
              />
              <SampleAppCard
                title="Sample Integration 2"
                subtitle="Sample Integration 2"
                description="Sample Integration 2"
                icon={<ChoreoLabs />}
              />
              <SampleAppCard
                title="Sample Integration 2"
                subtitle="Sample Integration 2"
                description="Sample Integration 2"
                icon={<ChoreoLabs />}
              />
              {/* The card is the control, so its label is text: a button inside it would be a second control */}
              <Form.CardButton alignItems="center" sx={{ width: 280 }}>
                <Typography
                  component="span"
                  variant="button"
                  // Orange text on a light surface uses the darker shade, as the theme's links do
                  sx={(theme) => ({
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.5,
                    color: theme.vars?.palette.primary.main,
                    ...theme.applyStyles('light', { color: theme.vars?.palette.primary.dark }),
                  })}
                >
                  View more samples
                  <ExternalLinkIcon size={16} aria-hidden />
                </Typography>
              </Form.CardButton>
            </SampleIntegrationsSection>
          </Stack>
        </Stack>
      </PageContent>
    )
  }

  return (
    <PageContent>
      <BackLink onClick={() => setPage('select-type')}>Back to integration types</BackLink>
      <PageTitle>
        <PageTitle.Header>Import your Integration</PageTitle.Header>
        <PageTitle.SubHeader>Follow the steps below to import your integration</PageTitle.SubHeader>
      </PageTitle>
      <IntegrationWizard />
    </PageContent>
  )
}
