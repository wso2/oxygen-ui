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
  OxygenUIThemeProvider,
  OxygenTheme,
  ClassicTheme,
  HighContrastTheme,
  PaleGrayTheme,
  createOxygenTheme,
  type OxygenThemeType,
} from '@wso2/oxygen-ui'
import { HashRouter, BrowserRouter } from 'react-router'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import AcrylicPurpleTheme from './themes/AcrylicPurpleTheme'
import './index.css'

interface RuntimeTheme {
  key: string;
  label: string;
  theme: string | Partial<OxygenThemeType>;
}

interface LoadedTheme {
  key: string;
  label: string;
  theme: string | Partial<OxygenThemeType>;
}

// Declare the global variable for runtime configuration
declare global {
  interface Window {
    __APP_RUNTIME_CONFIG__?: {
      design?: {
        initialTheme?: string;
        themes?: RuntimeTheme[];
      };
    };
  }
}

// Use HashRouter for production builds (for static hosting in Storybook)
// Use BrowserRouter for development
const Router = import.meta.env.PROD ? HashRouter : BrowserRouter

// Function to load runtime configuration from the global variable
function loadConfig() {
  if (typeof window !== 'undefined' && window.__APP_RUNTIME_CONFIG__) {
    return window.__APP_RUNTIME_CONFIG__;
  }

  throw new Error('App runtime configuration is not available on window.__APP_RUNTIME_CONFIG__');
}

const APP_CONFIG = loadConfig();

// A runtime theme's path in config.js is relative to the app, not to the page. The development server's
// BrowserRouter has nested paths such as /o/default/projects/default, against which a relative path breaks.
// Production uses HashRouter, so its page path never changes and the relative path works as it is.
function resolveThemeUrl(path: string): string {
  if (import.meta.env.PROD) {
    return path;
  }
  try {
    return new URL(path, window.location.origin + import.meta.env.BASE_URL).href;
  } catch {
    // A malformed URL, such as `http://`: leave it as it is, so the theme loader rejects that theme
    // and the app still starts with the built-in themes
    return path;
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <OxygenUIThemeProvider 
      themes={[
        // Default comes first and is the theme the app opens in
        { key: 'default', label: 'Default Theme', theme: OxygenTheme },
        { key: 'acrylicPurple', label: 'Acrylic Purple Theme', theme: AcrylicPurpleTheme },
        { key: 'highContrast', label: 'High Contrast Theme', theme: HighContrastTheme },
        { key: 'classic', label: 'Classic Theme', theme: ClassicTheme },
        { key: 'paleGray', label: 'Pale Gray Theme', theme: PaleGrayTheme },
        ...(APP_CONFIG.design?.themes?.map(
          (theme) => ({
            key: theme.key,
            label: theme.label,
            theme: typeof theme.theme === 'string' ? resolveThemeUrl(theme.theme) : createOxygenTheme(theme.theme),
          })
        ) ?? [])
      ]}
      initialTheme={APP_CONFIG.design?.initialTheme ?? "default"}
      onThemesLoaded={(loadedThemes: LoadedTheme[]) => {
        console.log('Themes loaded:', loadedThemes);
      }}
      // Client-rendered, so read the stored color scheme on the first render.
      noSsr
    >
      <Router>
        <App />
      </Router>
    </OxygenUIThemeProvider>
  </StrictMode>,
)
