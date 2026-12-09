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
  AppShell,
  AppSwitcher,
  Button,
  ColorSchemeToggle,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Footer,
  Header,
  HeaderBreadcrumbs,
  Sidebar,
  UserMenu,
  version as OXYGEN_UI_VERSION,
} from '@wso2/oxygen-ui'
import { useState, type JSX } from 'react'
import { useNavigate, useLocation, Outlet, Link as NavigateLink, useParams } from 'react-router'
import {
  BarChart3,
  Box as BoxIcon,
  Bot,
  Building,
  Building2,
  Cable,
  ChartLine,
  Cpu,
  Blocks,
  Group,
  House,
  Languages,
  Layers,
  LayoutDashboard,
  LayoutGrid,
  LogOut,
  Mail,
  Palette,
  Rocket,
  ScrollText,
  ServerCrash,
  Settings,
  Sparkles,
  TriangleAlert,
  User as UserIcon,
  Users,
  Workflow,
} from '@wso2/oxygen-ui-icons-react'
import Logo from '../components/Logo'
import ThemeIconMenu from '../components/ThemeIconMenu'
import { mockOrganizations, mockProjects, mockUser } from '../mock-data'

/** The sidebar item a path belongs to. Items without a page of their own are only highlighted when clicked. */
function activeItemFor(path: string): string {
  const route = path.replace(/\/$/, '')
  if (route.endsWith('/settings')) return 'settings'
  if (/^\/o\/[^/]+$/.test(route)) return 'org-overview'
  if (/^\/o\/[^/]+\/groups$/.test(route)) return 'org-groups'
  if (/^\/o\/[^/]+\/connections$/.test(route)) return 'connections'
  if (/^\/o\/[^/]+\/translations(\/[^/]+)?$/.test(route)) return 'translations'
  if (route.endsWith('/analytics/logs')) return 'analytics-logs'
  if (route.endsWith('/analytics')) return 'analytics-overview'
  if (/^\/o\/[^/]+\/projects$/.test(route)) return 'projects'
  if (/^\/o\/[^/]+\/projects\/[^/]+$/.test(route)) return 'overview'
  if (/^\/o\/[^/]+\/applications(\/[^/]+)?$/.test(route)) return 'org-applications'
  if (route.endsWith('/integrations')) return 'integrations'
  // The integration editor and the create page belong to Integrations
  if (route.includes('/components') || route.endsWith('/component-list')) return 'integrations'
  return 'org-overview'
}

export default function AppLayout(): JSX.Element {
  const navigate = useNavigate()
  const location = useLocation()
  const { orgId, id: projectId } = useParams<{ orgId?: string; id?: string }>()
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false)

  const organization = mockOrganizations.find((org) => org.orgId === orgId) ?? mockOrganizations[0]
  const project = mockProjects.find((p) => p.id === projectId)
  const inOrganization = Boolean(orgId)
  const inProject = Boolean(orgId && project)
  const projectPath = `/o/${organization.orgId}/projects/${project?.id}`
  const settingsPath = `/o/${organization.orgId}/settings`

  return (
    <AppShell initialCollapsed={false} collapseOnSelectOnMobile={true}>
      <AppShell.Navbar>
        <Header>
          <Header.Toggle />
          <Header.Brand>
            <Header.BrandLogo><Logo /></Header.BrandLogo>
            <Header.BrandTitle>Console</Header.BrandTitle>
          </Header.Brand>
          {inOrganization && (
            <Header.Switchers showDivider={false}>
              <HeaderBreadcrumbs
                levels={[
                  {
                    id: 'organization',
                    label: 'Organization',
                    icon: <Building2 />,
                    items: mockOrganizations.map(({ orgId: id, name, description }) => ({ id, name, description })),
                    selectedId: organization.orgId,
                  },
                  {
                    id: 'project',
                    label: 'Project',
                    icon: <BoxIcon />,
                    items: mockProjects.map(({ id, name }) => ({ id, name })),
                    selectedId: project?.id ?? null,
                  },
                ]}
                onSelect={(levelId, item) =>
                  navigate(
                    levelId === 'organization'
                      ? `/o/${item.id}`
                      : `/o/${organization.orgId}/projects/${item.id}`
                  )
                }
                onNavigate={(levelId, item) =>
                  navigate(
                    levelId === 'organization'
                      ? `/o/${organization.orgId}`
                      : `/o/${organization.orgId}/projects/${item.id}`
                  )
                }
              />
            </Header.Switchers>
          )}
          <Header.Spacer />
          <Header.Actions>
            <AppSwitcher currentAppId="console">
              <AppSwitcher.Trigger />
              <AppSwitcher.Section aria-label="Manage" tone="manage" columns={2}>
                <AppSwitcher.App id="home" name="Home" url={`/o/${organization.orgId}`} icon={<House size={16} />} />
                <AppSwitcher.App
                  id="organization-settings"
                  name="Organization settings"
                  url={settingsPath}
                  icon={<Settings size={16} />}
                />
              </AppSwitcher.Section>
              <AppSwitcher.Section label="Services">
                <AppSwitcher.App id="console" name="Console" url="/" icon={<LayoutDashboard size={32} />} />
                <AppSwitcher.App id="agents" name="Agent Management" url="https://example.com" icon={<Bot size={32} />} />
                <AppSwitcher.App id="apis" name="API Management" url="https://example.com" icon={<Cpu size={32} />} />
                <AppSwitcher.App
                  id="integration"
                  name="Integration"
                  url="https://example.com"
                  icon={<Blocks size={32} />}
                />
                <AppSwitcher.App id="analytics" name="Analytics" disabled icon={<ChartLine size={32} />} />
              </AppSwitcher.Section>
            </AppSwitcher>
            <Button
              variant="outlined"
              color="gradient"
              size="small"
              startIcon={<Sparkles size={16} />}
              onClick={() => console.log('AI Assistant clicked')}
            >
              AI Assistant
            </Button>
            <ThemeIconMenu />
            <ColorSchemeToggle />
            <UserMenu>
              <UserMenu.Trigger name={mockUser.name} avatar={mockUser.avatar} />
              <UserMenu.Header
                name={mockUser.name}
                email={mockUser.email}
                avatar={mockUser.avatar}
                role={mockUser.role}
              />
              <UserMenu.Item icon={<UserIcon />} label="Profile" onClick={() => console.log('Profile clicked')} />
              <UserMenu.Item icon={<Settings />} label="Settings" onClick={() => navigate(settingsPath)} />
              <UserMenu.Divider />
              <UserMenu.Logout icon={<LogOut />} onClick={() => setConfirmDialogOpen(true)} />
            </UserMenu>
          </Header.Actions>
        </Header>
      </AppShell.Navbar>

      <AppShell.Sidebar>
        <Sidebar activeItem={activeItemFor(location.pathname)}>
          <Sidebar.Nav>
            {inProject && (
              <Sidebar.Category>
                <Sidebar.Item id="overview" link={<NavigateLink to={projectPath} />}>
                  <Sidebar.ItemIcon><House /></Sidebar.ItemIcon>
                  <Sidebar.ItemLabel>Overview</Sidebar.ItemLabel>
                </Sidebar.Item>
                <Sidebar.Item id="deployment-pipeline">
                  <Sidebar.ItemIcon><Rocket /></Sidebar.ItemIcon>
                  <Sidebar.ItemLabel>Deployment</Sidebar.ItemLabel>
                </Sidebar.Item>
                <Sidebar.Item id="integrations" link={<NavigateLink to={`${projectPath}/integrations`} />}>
                  <Sidebar.ItemIcon><Cable /></Sidebar.ItemIcon>
                  <Sidebar.ItemLabel>Integrations</Sidebar.ItemLabel>
                </Sidebar.Item>
              </Sidebar.Category>
            )}
            {inProject && (
              <Sidebar.Category>
                <Sidebar.CategoryLabel>Identity setup</Sidebar.CategoryLabel>
                <Sidebar.Item id="users">
                  <Sidebar.ItemIcon><Users /></Sidebar.ItemIcon>
                  <Sidebar.ItemLabel>Users</Sidebar.ItemLabel>
                </Sidebar.Item>
                <Sidebar.Item id="agents">
                  <Sidebar.ItemIcon><Bot /></Sidebar.ItemIcon>
                  <Sidebar.ItemLabel>Agents</Sidebar.ItemLabel>
                </Sidebar.Item>
                <Sidebar.Item id="groups">
                  <Sidebar.ItemIcon><Group /></Sidebar.ItemIcon>
                  <Sidebar.ItemLabel>Groups</Sidebar.ItemLabel>
                </Sidebar.Item>
                <Sidebar.Item id="organization-units">
                  <Sidebar.ItemIcon><Building /></Sidebar.ItemIcon>
                  <Sidebar.ItemLabel>Organization units</Sidebar.ItemLabel>
                </Sidebar.Item>
              </Sidebar.Category>
            )}
            {inProject && (
              <Sidebar.Category>
                <Sidebar.CategoryLabel>Sign-in experience</Sidebar.CategoryLabel>
                <Sidebar.Item id="flows">
                  <Sidebar.ItemIcon><Workflow /></Sidebar.ItemIcon>
                  <Sidebar.ItemLabel>Flows</Sidebar.ItemLabel>
                </Sidebar.Item>
                <Sidebar.Item id="design">
                  <Sidebar.ItemIcon><Palette /></Sidebar.ItemIcon>
                  <Sidebar.ItemLabel>Design</Sidebar.ItemLabel>
                </Sidebar.Item>
                <Sidebar.Item id="notifications">
                  <Sidebar.ItemIcon><Mail /></Sidebar.ItemIcon>
                  <Sidebar.ItemLabel>Notifications</Sidebar.ItemLabel>
                  <Sidebar.Item id="notifications-email">
                    <Sidebar.ItemLabel>Email</Sidebar.ItemLabel>
                  </Sidebar.Item>
                  <Sidebar.Item id="notifications-sms">
                    <Sidebar.ItemLabel>SMS</Sidebar.ItemLabel>
                  </Sidebar.Item>
                </Sidebar.Item>
              </Sidebar.Category>
            )}
            {inOrganization && !inProject && (
              <Sidebar.Category>
                <Sidebar.Item id="org-overview" link={<NavigateLink to={`/o/${organization.orgId}`} />}>
                  <Sidebar.ItemIcon><House /></Sidebar.ItemIcon>
                  <Sidebar.ItemLabel>Home</Sidebar.ItemLabel>
                </Sidebar.Item>
                <Sidebar.Item id="projects" link={<NavigateLink to={`/o/${organization.orgId}/projects`} />}>
                  <Sidebar.ItemIcon><BoxIcon /></Sidebar.ItemIcon>
                  <Sidebar.ItemLabel>Projects</Sidebar.ItemLabel>
                </Sidebar.Item>
              </Sidebar.Category>
            )}
            {inOrganization && !inProject && (
              <Sidebar.Category>
                <Sidebar.CategoryLabel>Secure</Sidebar.CategoryLabel>
                <Sidebar.Item id="org-applications" link={<NavigateLink to={`/o/${organization.orgId}/applications`} />}>
                  <Sidebar.ItemIcon><LayoutGrid /></Sidebar.ItemIcon>
                  <Sidebar.ItemLabel>Applications</Sidebar.ItemLabel>
                </Sidebar.Item>
              </Sidebar.Category>
            )}
            {inOrganization && !inProject && (
              <Sidebar.Category>
                <Sidebar.CategoryLabel>Insights</Sidebar.CategoryLabel>
                <Sidebar.Item id="analytics-overview" link={<NavigateLink to={`/o/${organization.orgId}/analytics`} />}>
                  <Sidebar.ItemIcon><BarChart3 /></Sidebar.ItemIcon>
                  <Sidebar.ItemLabel>Analytics</Sidebar.ItemLabel>
                </Sidebar.Item>
                <Sidebar.Item id="analytics-logs" link={<NavigateLink to={`/o/${organization.orgId}/analytics/logs`} />}>
                  <Sidebar.ItemIcon><ScrollText /></Sidebar.ItemIcon>
                  <Sidebar.ItemLabel>Activity logs</Sidebar.ItemLabel>
                </Sidebar.Item>
              </Sidebar.Category>
            )}
            {inOrganization && !inProject && (
              <Sidebar.Category>
                <Sidebar.CategoryLabel>Identity setup</Sidebar.CategoryLabel>
                <Sidebar.Item id="org-groups" link={<NavigateLink to={`/o/${organization.orgId}/groups`} />}>
                  <Sidebar.ItemIcon><Group /></Sidebar.ItemIcon>
                  <Sidebar.ItemLabel>Groups</Sidebar.ItemLabel>
                </Sidebar.Item>
              </Sidebar.Category>
            )}
            {inOrganization && !inProject && (
              <Sidebar.Category>
                <Sidebar.CategoryLabel>Sign-in experience</Sidebar.CategoryLabel>
                <Sidebar.Item id="connections" link={<NavigateLink to={`/o/${organization.orgId}/connections`} />}>
                  <Sidebar.ItemIcon><Layers /></Sidebar.ItemIcon>
                  <Sidebar.ItemLabel>Connections</Sidebar.ItemLabel>
                </Sidebar.Item>
                <Sidebar.Item id="translations" link={<NavigateLink to={`/o/${organization.orgId}/translations`} />}>
                  <Sidebar.ItemIcon><Languages /></Sidebar.ItemIcon>
                  <Sidebar.ItemLabel>Translations</Sidebar.ItemLabel>
                </Sidebar.Item>
              </Sidebar.Category>
            )}
            {/* The sample's error pages, at the organization level. They open in their own full-page layout. */}
            {inOrganization && !inProject && (
              <Sidebar.Category>
                <Sidebar.CategoryLabel>Error pages</Sidebar.CategoryLabel>
                <Sidebar.Item id="sample-error-404" link={<NavigateLink to="/error?type=404" />}>
                  <Sidebar.ItemIcon><TriangleAlert /></Sidebar.ItemIcon>
                  <Sidebar.ItemLabel>404 error page</Sidebar.ItemLabel>
                </Sidebar.Item>
                <Sidebar.Item id="sample-error-500" link={<NavigateLink to="/error?type=500" />}>
                  <Sidebar.ItemIcon><ServerCrash /></Sidebar.ItemIcon>
                  <Sidebar.ItemLabel>500 error page</Sidebar.ItemLabel>
                </Sidebar.Item>
              </Sidebar.Category>
            )}
          </Sidebar.Nav>

          {/* The header's menu button collapses and expands the sidebar */}
          <Sidebar.Footer>
            <Sidebar.Category>
              <Sidebar.Item id="settings" link={<NavigateLink to={settingsPath} />}>
                <Sidebar.ItemIcon><Settings /></Sidebar.ItemIcon>
                <Sidebar.ItemLabel>Settings</Sidebar.ItemLabel>
              </Sidebar.Item>
            </Sidebar.Category>
          </Sidebar.Footer>
        </Sidebar>
      </AppShell.Sidebar>

      <AppShell.Main>
        <Outlet />

        <Dialog open={confirmDialogOpen} onClose={() => setConfirmDialogOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Sign out</DialogTitle>
          <DialogContent>
            <DialogContentText>Are you sure you want to sign out of your account?</DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button variant="outlined" onClick={() => setConfirmDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={() => {
                setConfirmDialogOpen(false)
                navigate('/login')
              }}
            >
              Sign out
            </Button>
          </DialogActions>
        </Dialog>
      </AppShell.Main>

      <AppShell.Footer>
        {/* The plain footer's divider lines up with the one above the sidebar's Collapse toggle */}
        <Footer variant="plain">
          <Footer.Copyright>© {new Date().getFullYear()} Choreo Labs LLC.</Footer.Copyright>
          <Footer.Version>Oxygen UI v{OXYGEN_UI_VERSION}</Footer.Version>
          <Footer.Link href="#documentation">Documentation</Footer.Link>
          <Footer.Link href="#support">Support</Footer.Link>
          <Footer.Link href="#terms">Terms of Use</Footer.Link>
          <Footer.Link href="#privacy">Privacy Policy</Footer.Link>
          <Footer.Link href="#cookie-policy">Cookie Policy</Footer.Link>
        </Footer>
      </AppShell.Footer>
    </AppShell>
  )
}
