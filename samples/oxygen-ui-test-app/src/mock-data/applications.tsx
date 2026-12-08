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

import { Compass, House, ShoppingBag, Smartphone } from '@wso2/oxygen-ui-icons-react'
import type { ReactNode } from 'react'

/** An application that signs its users in through the organization. */
export interface Application {
  id: string
  name: string
  type: string
  clientId: string
  status: 'active' | 'inactive'
  projectId: string
  description?: string
  icon: ReactNode
  /** Background of the application's icon */
  color: string
}

export const mockApplications: Application[] = [
  {
    id: '1',
    name: 'Cool Clocks Enter',
    type: 'React',
    clientId: 'mj35CsVrB38woBsQrNiJkg',
    status: 'active',
    projectId: 'default',
    icon: <House size={18} />,
    color: '#5C6BC0',
  },
  {
    id: '2',
    name: 'Giant Clocks Do',
    type: 'React',
    clientId: 'VTqVAKgrkkBbtMDAdGT2mA',
    status: 'active',
    projectId: 'default',
    icon: <Compass size={18} />,
    color: '#43A047',
  },
  {
    id: '3',
    name: 'Shopfront',
    type: 'Next.js',
    clientId: 'p8RzQ1mYwLk3sTn6VbXc0A',
    status: 'active',
    projectId: '1',
    icon: <ShoppingBag size={18} />,
    color: '#F4511E',
  },
  {
    id: '4',
    name: 'Mobile Banking',
    type: 'iOS',
    clientId: 'Zx4Hq7JdN2vRm9KfLs1TgQ',
    status: 'inactive',
    projectId: '2',
    icon: <Smartphone size={18} />,
    color: '#8E24AA',
  },
]

