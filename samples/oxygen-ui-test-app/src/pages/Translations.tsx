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
import { mockLanguages as LANGUAGES, type Language } from '../mock-data'


/** The languages the sign-in pages are offered in, each with its own translated text. */
export default function Translations(): JSX.Element {
  const navigate = useNavigate()
  const { orgId } = useParams<{ orgId: string }>()
  const open = (language: Language) => navigate(`/o/${orgId}/translations/${language.code}`)
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const shown = LANGUAGES.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)

  return (
    <PageContent>
      <PageTitle>
        <PageTitle.Header>Translations</PageTitle.Header>
        <PageTitle.SubHeader>Manage and customize UI text and translations for your application.</PageTitle.SubHeader>
        <PageTitle.Actions>
          <Button variant="contained" startIcon={<Plus size={18} />} onClick={() => console.log('Add language')}>
            Add language
          </Button>
        </PageTitle.Actions>
      </PageTitle>

      <ListingTable.Container disablePaper sx={{ mt: 4 }}>
        <ListingTable variant="card" density="standard">
          <ListingTable.Head>
            <ListingTable.Row>
              <ListingTable.Cell>Language</ListingTable.Cell>
              <ListingTable.Cell align="right" sx={{ width: 140 }}>
                Actions
              </ListingTable.Cell>
            </ListingTable.Row>
          </ListingTable.Head>
          <ListingTable.Body>
            {shown.map((language) => (
              <ListingTable.Row key={language.code} variant="card" hover clickable onClick={() => open(language)}>
                <ListingTable.Cell>
                  <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                    <Box
                      component="span"
                      aria-hidden
                      // The same size as the applications' icons, so the rows are as tall
                      sx={{ width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, lineHeight: 1 }}
                    >
                      {language.flag}
                    </Box>
                    {/* One line, so the rows are as tall as the other listings' rows */}
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                      {language.name}
                    </Typography>
                    <Chip label={language.code} size="small" variant="outlined" />
                  </Stack>
                </ListingTable.Cell>
                <ListingTable.Cell align="right">
                  <Stack direction="row" spacing={0.5} sx={{ justifyContent: 'flex-end' }}>
                    <Tooltip title="Edit">
                      <IconButton
                        size="small"
                        aria-label={`Edit ${language.name}`}
                        onClick={(event: MouseEvent) => {
                          event.stopPropagation()
                          open(language)
                        }}
                      >
                        <Pencil size={18} />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton
                        size="small"
                        color="error"
                        aria-label={`Delete ${language.name}`}
                        onClick={(event: MouseEvent) => {
                          event.stopPropagation()
                          console.log('Delete', language.code)
                        }}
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
          count={LANGUAGES.length}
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
