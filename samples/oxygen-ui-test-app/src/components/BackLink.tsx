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

import { Link } from '@wso2/oxygen-ui'
import { ArrowLeft } from '@wso2/oxygen-ui-icons-react'
import type { JSX, ReactNode } from 'react'
import { Link as NavigateLink } from 'react-router'

interface BackLinkProps {
  /** Where the link goes. Leave it out and set `onClick` for a step back within the page. */
  to?: string
  onClick?: () => void
  /** What the link goes back to, such as "Back to applications" */
  children: ReactNode
}

/** The way back from a page, above its title: an arrow and "Back to …", in the link colour. */
export default function BackLink({ to, onClick, children }: BackLinkProps): JSX.Element {
  const sx = { display: 'inline-flex', alignItems: 'center', gap: 0.5, mb: 3, fontWeight: 500 }
  const content = (
    <>
      <ArrowLeft size={18} />
      {children}
    </>
  )

  return to ? (
    <Link component={NavigateLink} to={to} underline="hover" sx={sx}>
      {content}
    </Link>
  ) : (
    <Link component="button" type="button" onClick={onClick} underline="hover" sx={sx}>
      {content}
    </Link>
  )
}
