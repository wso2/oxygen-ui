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

import { Box, Button, Typography, Link, StatusIllustration, type StatusIllustrationProps } from '@wso2/oxygen-ui'
import { Home, RefreshCw, ArrowLeft } from '@wso2/oxygen-ui-icons-react'
import { useNavigate, useSearchParams } from 'react-router'
import type { JSX } from 'react'

interface ErrorType {
  code: string
  /** The Oxygen UI illustration for this error */
  illustration: StatusIllustrationProps['status']
  title: string
  message: string
  suggestion: string
}

const errorTypes: Record<string, ErrorType> = {
  '404': {
    code: '404',
    illustration: 404,
    title: 'Page Not Found',
    message: "The page you're looking for doesn't exist or has been moved.",
    suggestion: 'Check the URL or navigate back to the homepage.',
  },
  '403': {
    code: '403',
    illustration: 403,
    title: 'Access Denied',
    message: "You don't have permission to access this resource.",
    suggestion: 'Contact your administrator if you believe this is a mistake.',
  },
  '500': {
    code: '500',
    illustration: 500,
    title: 'Internal Server Error',
    message: 'Something went wrong on our end. Please try again later.',
    suggestion: 'If the problem persists, contact support.',
  },
  'network': {
    code: 'Network Error',
    illustration: 'failed',
    title: 'Connection Problem',
    message: 'Unable to connect to the server. Please check your internet connection.',
    suggestion: 'Try refreshing the page or check your network settings.',
  },
  'timeout': {
    code: 'Timeout',
    illustration: 408,
    title: 'Request Timeout',
    message: 'The request took too long to complete.',
    suggestion: 'Please try again or check your connection.',
  },
  'unauthorized': {
    code: '401',
    illustration: 401,
    title: 'Unauthorized',
    message: 'You need to be logged in to access this page.',
    suggestion: 'Please sign in to continue.',
  },
  'maintenance': {
    code: 'Maintenance',
    illustration: 503,
    title: 'Under Maintenance',
    message: "We're currently performing scheduled maintenance.",
    suggestion: "We'll be back shortly. Please check back later.",
  },
}

export default function ErrorPage(): JSX.Element {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const errorType = searchParams.get('type') || '404'
  const error = errorTypes[errorType] || errorTypes['404']
  const canRetry = errorType === 'network' || errorType === 'timeout' || errorType === '500'

  const handleGoHome = () => {
    navigate('/')
  }

  const handleGoBack = () => {
    navigate(-1)
  }

  const handleRefresh = () => {
    window.location.reload()
  }

  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        p: 3,
      }}
    >
      <Box sx={{ maxWidth: 640, width: '100%', textAlign: 'center' }}>
        {/* The illustration shows the status, and is named by it for screen readers */}
        <StatusIllustration
          status={error.illustration}
          width="100%"
          sx={{ maxWidth: 560, mx: 'auto', mb: 3, display: 'block' }}
        />

        {/* Error Title */}
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
          {error.title}
        </Typography>

        {/* Error Message */}
        <Typography variant="body1" color="text.secondary" sx={{ mb: 1 }}>
          {error.message}
        </Typography>

        {/* Suggestion */}
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          {error.suggestion}
        </Typography>

        {/* Action Buttons */}
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap', mb: 3 }}>
          <Button variant="outlined" startIcon={<ArrowLeft size={18} />} onClick={handleGoBack}>
            Go Back
          </Button>
          {/* An error that may pass on its own offers Retry as the main action, in place of going home */}
          {canRetry ? (
            <Button variant="contained" startIcon={<RefreshCw size={18} />} onClick={handleRefresh}>
              Retry
            </Button>
          ) : (
            <Button variant="contained" startIcon={<Home size={18} />} onClick={handleGoHome}>
              Go to Homepage
            </Button>
          )}
        </Box>

        {/* Help, in one line so the page stays centred */}
        <Typography variant="body2" color="text.secondary">
          Still having trouble?{' '}
          <Link href="#support">
            Contact support
          </Link>
        </Typography>
      </Box>

      {/* Development only. Pinned to the bottom so it does not push the centred content up. */}
      {import.meta.env.DEV && (
        <Typography
          variant="caption"
          color="text.disabled"
          sx={{ position: 'absolute', bottom: 16, left: 0, right: 0, textAlign: 'center', fontFamily: 'monospace' }}
        >
          Error type: {errorType} · {window.location.href} · {new Date().toISOString()}
        </Typography>
      )}
    </Box>
  )
}
