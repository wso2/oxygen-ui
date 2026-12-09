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

import { Box, Button, Link, StatusIllustration, Typography } from '@wso2/oxygen-ui';
import { ArrowLeft, Home, RefreshCw } from '@wso2/oxygen-ui-icons-react';
import React from 'react';

// The error page the 404 and 500 templates share. Not a story file, so it is not in the sidebar.
export interface ErrorPageProps {
  /** Where Go to homepage leads. It navigates, so it is a link. */
  homeHref?: string;
  status: 404 | 500;
  title: string;
  message: string;
  suggestion: string;
}

/**
 * An error page, centred on the screen: the status illustration, what happened and what to do, Go back,
 * then the main action, and a line to reach support. An error that may pass on its own, such as a 500,
 * offers Retry as the main action, in place of going home.
 */
export const ErrorPage = ({ status, title, message, suggestion, homeHref = '/' }: ErrorPageProps) => {
  const canRetry = status === 500;
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', p: 3 }}>
      <Box sx={{ maxWidth: 640, width: '100%', textAlign: 'center' }}>
        {/* The illustration shows the status, and is named by it for screen readers */}
        <StatusIllustration status={status} width="100%" sx={{ maxWidth: 560, mx: 'auto', mb: 3, display: 'block' }} />
        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 600 }}>
          {title}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 1 }}>
          {message}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          {suggestion}
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap', mb: 3 }}>
          <Button variant="outlined" startIcon={<ArrowLeft size={18} />}>
            Go back
          </Button>
          {canRetry ? (
            <Button variant="contained" startIcon={<RefreshCw size={18} />}>
              Retry
            </Button>
          ) : (
            <Button variant="contained" href={homeHref} startIcon={<Home size={18} />}>
              Go to homepage
            </Button>
          )}
        </Box>
        <Typography variant="body2" color="text.secondary">
          Still having trouble? <Link href="#support">Contact support</Link>
        </Typography>
      </Box>
    </Box>
  );
};

export const NOT_FOUND: ErrorPageProps = {
  status: 404,
  title: 'Page not found',
  message: "The page you're looking for doesn't exist or has been moved.",
  suggestion: 'Check the URL or go back to the homepage.',
};

export const SERVER_ERROR: ErrorPageProps = {
  status: 500,
  title: 'Internal server error',
  message: 'Something went wrong on our end. Please try again later.',
  suggestion: 'If the problem persists, contact support.',
};
