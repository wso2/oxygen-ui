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

import {
  Box,
  Button,
  Grid,
  ListingCard,
  PageContent,
  PageTitle,
  SearchBar,
  Stack,
  StatusIllustration,
  Typography,
} from '@wso2/oxygen-ui'
import { Plus } from '@wso2/oxygen-ui-icons-react'
import { useNavigate, useParams } from 'react-router'
import { useState, type JSX } from 'react'
import { mockProjects } from '../mock-data'

export default function Projects(): JSX.Element {
  const navigate = useNavigate()
  const { orgId } = useParams<{ orgId: string }>()
  const [searchQuery, setSearchQuery] = useState('')

  const query = searchQuery.trim().toLowerCase()
  const projects = mockProjects.filter(
    (project) => project.name.toLowerCase().includes(query) || (project.description ?? '').toLowerCase().includes(query)
  )

  return (
    <PageContent>
      <PageTitle>
        <PageTitle.Header>All projects</PageTitle.Header>
        <PageTitle.Actions>
          <Button variant="contained" startIcon={<Plus size={18} />} onClick={() => navigate(`/o/${orgId}/projects/new`)}>
            Add project
          </Button>
        </PageTitle.Actions>
      </PageTitle>

      <Box sx={{ maxWidth: 480, mt: 4, mb: 3 }}>
        <SearchBar
          fullWidth
          placeholder="Search projects"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          slotProps={{ htmlInput: { 'aria-label': 'Search projects' } }}
        />
      </Box>

      {projects.length > 0 ? (
        <Grid container spacing={2}>
          {projects.map((project) => (
            <Grid key={project.id} size={{ xs: 12, sm: 6, lg: 4, xl: 3 }}>
              <ListingCard
                title={project.name}
                description={project.description}
                updatedLabel="Created"
                updatedTime={project.lastUpdated}
                onClick={() => navigate(`/o/${orgId}/projects/${project.id}`)}
              />
            </Grid>
          ))}
        </Grid>
      ) : (
        <Stack spacing={2} sx={{ alignItems: 'center', textAlign: 'center', py: 6 }}>
          {/* The heading below says what is empty, so the illustration is decorative */}
          <StatusIllustration status="no-records" width={360} decorative />
          <Typography variant="h5">No projects found</Typography>
          <Typography variant="body2" color="text.secondary">
            No project matches &ldquo;{searchQuery}&rdquo;. Try a different search.
          </Typography>
        </Stack>
      )}
    </PageContent>
  )
}
