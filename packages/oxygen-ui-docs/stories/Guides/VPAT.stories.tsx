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

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import {
  Box,
  Button,
  Chip,
  Divider,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@wso2/oxygen-ui';
import type { ChipProps } from '@wso2/oxygen-ui';
import { Download } from '@wso2/oxygen-ui-icons-react';
import React from 'react';
import CenterContentLayout from '../../layouts/CenterContentLayout';
import {
  EVALUATION,
  RGAA,
  RGAA_CRITERIA,
  RGAA_THEMES,
  WCAG21_CONFORMANCE,
  conformanceCsv,
  type ConformanceLevel,
} from './wcag21Conformance';

const STATUS_COLORS: Record<ConformanceLevel, ChipProps['color']> = {
  Supports: 'success',
  'Partially Supports': 'warning',
  'Does Not Support': 'error',
  'Not Applicable': 'default',
  'Not Evaluated': 'info',
};

const STEPS: Array<{ title: string; text: string }> = [
  { title: 'Get the template', text: 'Download the VPAT 2.5 from the Information Technology Industry Council (itic.org). Use the WCAG edition, or the INT edition if you also sell to US federal (Section 508) or EU (EN 301 549) customers.' },
  { title: 'Set the scope', text: 'Name the product and version, the pages and flows evaluated, and the platforms and browsers. Leave out nothing a customer uses.' },
  { title: 'Evaluate the product', text: 'Run the automated checks from "Building Accessible Products", then test by hand: keyboard only, a screen reader (VoiceOver, NVDA or JAWS), 200% and 400% zoom, and every theme you offer. Record which tools and versions you used.' },
  { title: 'Fill in each criterion', text: 'For each WCAG 2.1 A and AA criterion, choose Supports, Partially Supports, Does Not Support or Not Applicable for your product, and explain any problem in the remarks. Use the table below as evidence for the parts built from Oxygen UI, never as your answer: your content and custom code decide the result.' },
  { title: 'Review and publish', text: 'Have someone other than the evaluator review it. Date it, publish it where customers can find it, and update it with each major release. List known problems with a plan to fix them, rather than leaving them out.' },
];

const RGAA_STEPS: Array<{ title: string; text: string }> = [
  { title: 'Check the version', text: `This page maps to RGAA ${RGAA.version}. DINUM has announced RGAA 5 for the end of 2026: check accessibilite.numerique.gouv.fr for the version in force before you audit.` },
  { title: 'Choose the sample', text: 'Audit a sample of pages, not components: the home page, contact, legal notice, accessibility statement, help and login pages where they exist, and every step of each key task, such as creating an application.' },
  { title: 'Audit the 106 criteria', text: 'Mark each criterion Conforming, Non-conforming or Not applicable on every page. A criterion conforms only if it conforms on every page where it applies. The conformance rate is the conforming criteria divided by the applicable criteria.' },
  { title: 'Publish the accessibility statement', text: 'The déclaration d\'accessibilité gives the status (fully conforming at 100%, partially conforming from 50%, not conforming below 50%), the content that is not accessible, any exemptions, a way to contact you, and the right to refer to the Défenseur des droits.' },
  { title: 'Publish the plans', text: 'Organisations under the obligation also publish a multi-year accessibility plan (schéma pluriannuel) and a yearly action plan. Put the known problems and their fixes there.' },
];

/**
 * How to write a VPAT (Accessibility Conformance Report) or an RGAA audit for a
 * product built with Oxygen UI, and Oxygen UI's own conformance to each WCAG 2.1
 * criterion with the matching RGAA criteria.
 */
const meta: Meta = {
  title: 'Guides/Accessibility/VPAT and Conformance',
  // Only the page itself, no Docs entry that repeats it
  tags: ['dev', '!autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj;

const downloadCsv = () => {
  const url = URL.createObjectURL(new Blob([conformanceCsv()], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'oxygen-ui-wcag-2.1-conformance.csv';
  link.click();
  URL.revokeObjectURL(url);
};

export const Overview: Story = {
  name: 'VPAT and Conformance',
  render: () => (
    <CenterContentLayout>
      <Stack spacing={4}>
        <Box>
          <Typography variant="h2" gutterBottom>
            VPAT and Conformance
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Customers, especially governments and large enterprises, often ask for a VPAT: a Voluntary
            Product Accessibility Template that, once filled in, becomes the product's Accessibility
            Conformance Report (ACR). It states, for each WCAG success criterion, how well the product
            conforms. Oxygen UI is a component library, so it has no VPAT of its own to hand to customers.
            This page explains how to write one for your product, and gives Oxygen UI's conformance per
            criterion as evidence for the parts built from it.
          </Typography>
        </Box>

        <Divider />

        <Box component="section" aria-labelledby="vpat-steps">
          <Typography id="vpat-steps" variant="h6" component="h3" gutterBottom>
            Writing a VPAT for your product
          </Typography>
          <Box component="ol" sx={{ m: 0, pl: 3 }}>
            {STEPS.map((step) => (
              <Typography key={step.title} component="li" variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                <strong>{step.title}.</strong> {step.text}
              </Typography>
            ))}
          </Box>
        </Box>

        <Box component="section" aria-labelledby="vpat-table">
          <Stack direction="row" spacing={2} sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
            <Typography id="vpat-table" variant="h6" component="h3">
              Oxygen UI conformance to WCAG 2.1
            </Typography>
            <Button variant="outlined" startIcon={<Download size={16} />} onClick={downloadCsv}>
              Download CSV
            </Button>
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            {EVALUATION.standard}, evaluated {EVALUATION.date}. Scope: {EVALUATION.scope} Methods:{' '}
            {EVALUATION.methods}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            "Not Applicable" means the criterion depends on product content or design, not on the
            components: the "Product" column says what to check. The CSV follows the column order of the
            VPAT tables, so you can paste the rows in and then replace the Oxygen UI columns with your
            product's results.
          </Typography>
          <TableContainer sx={{ border: 1, borderColor: 'divider', borderRadius: 1 }}>
            <Table size="small" aria-labelledby="vpat-table">
              <TableHead>
                <TableRow>
                  <TableCell>Criterion</TableCell>
                  <TableCell>Level</TableCell>
                  <TableCell>Oxygen UI</TableCell>
                  <TableCell>What Oxygen UI does</TableCell>
                  <TableCell>Product</TableCell>
                  <TableCell>RGAA {RGAA.version}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {WCAG21_CONFORMANCE.map((criterion) => (
                  <TableRow key={criterion.id}>
                    <TableCell component="th" scope="row" sx={{ verticalAlign: 'top', minWidth: 160 }}>
                      {criterion.id} {criterion.name}
                    </TableCell>
                    <TableCell sx={{ verticalAlign: 'top' }}>{criterion.level}</TableCell>
                    <TableCell sx={{ verticalAlign: 'top', whiteSpace: 'nowrap' }}>
                      <Chip size="small" variant="outlined" color={STATUS_COLORS[criterion.status]} label={criterion.status} />
                    </TableCell>
                    <TableCell sx={{ verticalAlign: 'top' }}>{criterion.library}</TableCell>
                    <TableCell sx={{ verticalAlign: 'top' }}>{criterion.product}</TableCell>
                    <TableCell sx={{ verticalAlign: 'top', minWidth: 96 }}>
                      {RGAA_CRITERIA[criterion.id]?.length ? RGAA_CRITERIA[criterion.id].join(', ') : 'None'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>

        <Divider />

        <Box component="section" aria-labelledby="rgaa">
          <Typography id="rgaa" variant="h6" component="h3" gutterBottom>
            RGAA (France)
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            The RGAA (Référentiel général d'amélioration de l'accessibilité) is the French standard for
            digital accessibility. French public bodies must meet it, and since June 2025, when France
            applied the European Accessibility Act, so must many private businesses. RGAA {RGAA.version} is a
            test method for WCAG 2.1 A and AA: 106 criteria in 13 themes, each tied to WCAG success criteria.
            The last column of the table above lists them, so results you record for a VPAT carry over to an
            RGAA audit and back. Every WCAG criterion has a match, except 1.2.4 Captions (Live).
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Like a VPAT, an RGAA audit scores a product's pages, not its components. Oxygen UI cannot be
            "RGAA conforming" on its own; it gives conforming parts to build from.
          </Typography>

          <Typography id="rgaa-steps" variant="subtitle1" component="h4" gutterBottom>
            Auditing your product
          </Typography>
          <Box component="ol" aria-labelledby="rgaa-steps" sx={{ m: 0, pl: 3, mb: 3 }}>
            {RGAA_STEPS.map((step) => (
              <Typography key={step.title} component="li" variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                <strong>{step.title}.</strong> {step.text}
              </Typography>
            ))}
          </Box>

          <Typography id="rgaa-themes" variant="subtitle1" component="h4" gutterBottom>
            RGAA themes and who covers them
          </Typography>
          <TableContainer sx={{ border: 1, borderColor: 'divider', borderRadius: 1 }}>
            <Table size="small" aria-labelledby="rgaa-themes">
              <TableHead>
                <TableRow>
                  <TableCell>Theme</TableCell>
                  <TableCell>Covered by</TableCell>
                  <TableCell>Notes</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {RGAA_THEMES.map((theme) => (
                  <TableRow key={theme.id}>
                    <TableCell component="th" scope="row" sx={{ verticalAlign: 'top', minWidth: 200 }}>
                      {theme.id}. <span lang="fr">{theme.name}</span> ({theme.english})
                    </TableCell>
                    <TableCell sx={{ verticalAlign: 'top', whiteSpace: 'nowrap' }}>{theme.responsibility}</TableCell>
                    <TableCell sx={{ verticalAlign: 'top' }}>{theme.notes}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Stack>
    </CenterContentLayout>
  ),
  play: async ({ canvas }) => {
    const table = canvas.getByRole('table', { name: 'Oxygen UI conformance to WCAG 2.1' });
    // Every WCAG 2.1 Level A and AA criterion, plus the header row
    await expect(table.querySelectorAll('tr')).toHaveLength(51);
    await expect(canvas.getByRole('button', { name: 'Download CSV' })).toBeEnabled();
    const themes = canvas.getByRole('table', { name: 'RGAA themes and who covers them' });
    // The 13 RGAA themes, plus the header row
    await expect(themes.querySelectorAll('tr')).toHaveLength(14);
  },
};
