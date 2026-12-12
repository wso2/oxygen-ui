/**
 * Copyright (c) 2024, WSO2 LLC. (http://www.wso2.com).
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

import { ColorSchemeImage } from '@wso2/oxygen-ui'
import type { JSX } from 'react'

/** The Oxygen UI logo, in its light or dark version. It stays the same whichever theme is chosen. */
export default function Logo(props: { height?: number }): JSX.Element {
  return (
    <ColorSchemeImage
      src={{
        light: `${import.meta.env.BASE_URL}assets/images/oxygen-ui-logo.svg`,
        dark: `${import.meta.env.BASE_URL}assets/images/oxygen-ui-logo-inverted.svg`,
      }}
      alt={{ light: 'Oxygen UI', dark: 'Oxygen UI' }}
      height={props.height ?? 22}
      width="auto"
    />
  )
}
