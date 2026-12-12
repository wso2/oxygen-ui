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

import { type RouteProps, Navigate } from 'react-router'
import DefaultLayout from '../layouts/DefaultLayout'
import LoginPage from '../pages/LoginPage'
import ComponentList from '../pages/ComponentList'
import GateLayout from '../layouts/GateLayout'
import ProjectOverview from '../pages/ProjectOverview'
import ComponentCreate from '../pages/ComponentCreate'
import Applications from '../pages/Applications'
import ApplicationDetails from '../pages/ApplicationDetails'
import CreateApplication from '../pages/CreateApplication'
import Integrations from '../pages/Integrations'
import EmptyComponentList from '../pages/EmptyComponentList'
import LogView from '../pages/LogView'
import LoginEditorView from '../pages/LoginEditorView'
import SettingsPage from '../pages/SettingsPage'
import ErrorPage from '../pages/ErrorPage'
import AppLayout from '../layouts/AppLayout'
import AnalyticsOverview from '../pages/Analytics'
import Projects from '../pages/Projects'
import OrganizationOverview from '../pages/OrganizationOverview'
import Groups from '../pages/Groups'
import Connections from '../pages/Connections'
import Translations from '../pages/Translations'
import TranslationDetails from '../pages/TranslationDetails'

/**
 * Interface representing an application route configuration.
 * Extends React Router's RouteProps but allows nested children of the same type.
 */
export interface AppRoute extends Omit<RouteProps, 'children'> {
  /**
   * Child routes nested under this route.
   */
  children?: AppRoute[]
  /**
   * Label to display in navigation links.
   */
  label?: string
  /**
   * Whether to show this route in navigation.
   */
  showInNav?: boolean
}

/**
 * Application routes configuration.
 * Defines the routing structure for the Thunder Gate application.
 *
 * @constant
 * @type {AppRoute[]}
 *
 * @example
 * ```tsx
 * import appRoutes from './config/appRoutes';
 *
 * // Use in React Router
 * <Routes>
 *   {appRoutes.map((route) => (
 *     <Route key={route.path} {...route} />
 *   ))}
 * </Routes>
 * ```
 */
const appRoutes: AppRoute[] = [
  {
    path: '/',
    // Lands on the first organization's overview
    element: <Navigate to="/o/default" replace />,
  },
  {
    // A full-screen wizard, outside the console layout
    path: '/o/:orgId/applications/new',
    element: <CreateApplication />,
  },
  {
    element: <GateLayout />,
    children: [
      {
        path: '/login',
        element: <LoginPage />,
        label: 'Login Page',
        showInNav: true,
      },
    ],
  },
  {
    element: <AppLayout />,
    children: [
      {
        path: '/o/:orgId',
        element: <OrganizationOverview />,
        label: 'Home',
        showInNav: false,
      },
      {
        path: '/o/:orgId/translations',
        element: <Translations />,
        label: 'Translations',
        showInNav: false,
      },
      {
        path: '/o/:orgId/translations/:code',
        element: <TranslationDetails />,
        label: 'Translation',
        showInNav: false,
      },
      {
        path: '/o/:orgId/connections',
        element: <Connections />,
        label: 'Connections',
        showInNav: false,
      },
      {
        path: '/o/:orgId/groups',
        element: <Groups />,
        label: 'Groups',
        showInNav: false,
      },
      {
        path: '/o/:orgId/applications',
        element: <Applications />,
        label: 'Applications',
        showInNav: false,
      },
      {
        path: '/o/:orgId/applications/:appId',
        element: <ApplicationDetails />,
        label: 'Application',
        showInNav: false,
      },
      {
        path: '/o/:orgId/projects/:id/integrations',
        element: <Integrations />,
        label: 'Integrations',
        showInNav: false,
      },
      {
        path: '/o/:orgId/projects',
        element: <Projects />,
        label: 'Projects',
        showInNav: false,
      },
      {
        path: '/o/:orgId/projects/:id',
        element: <ProjectOverview />,
        label: 'Project Overview',
        showInNav: false,
      },
      {
        path: '/o/:orgId/analytics',
        element: <AnalyticsOverview />,
        label: 'Analytics Overview',
        showInNav: false,
      },
      {
        path: '/o/:orgId/projects/:id/component-list',
        element: <ComponentList />,
        label: 'Component List',
        showInNav: false,
      },
      {
        path: '/o/:orgId/projects/:id/components/empty',
        element: <EmptyComponentList />,
        label: 'Empty Component List',
        showInNav: false,
      },
      {
        path: '/o/:orgId/projects/:id/components/new',
        element: <ComponentCreate />,
        label: 'Create Component',
        showInNav: false,
      },
      {
        path: '/o/:orgId/projects/:id/components/:componentId',
        element: <LoginEditorView />,
        label: 'Component Editor',
        showInNav: false,
      },
      {
        path: '/o/:orgId/projects/:id/components/:componentId/edit',
        element: <LoginEditorView />,
        label: 'Edit Component',
        showInNav: false,
      },
      {
        path: '/o/:orgId/analytics/logs',
        element: <LogView />,
        label: 'Activity Logs',
        showInNav: false,
      },
      {
        path: '/o/:orgId/settings',
        element: <SettingsPage />,
        label: 'Organization Settings',
        showInNav: false,
      },
    ],
  },
  {
    element: <DefaultLayout />,
    children: [
      {
        path: '/error',
        element: <ErrorPage />,
        label: '404 Error Page',
        showInNav: true,
      },
    ],
  },
]

export default appRoutes
