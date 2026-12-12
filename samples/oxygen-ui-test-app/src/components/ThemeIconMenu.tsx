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

import { IconButton, ListItemIcon, ListItemText, Menu, MenuItem, ThemeSwitcher, Tooltip } from '@wso2/oxygen-ui'
import { Check, Palette } from '@wso2/oxygen-ui-icons-react'
import { useState, type JSX } from 'react'

/** The theme picker as an icon button, for the header: it opens the list of themes, the current one ticked. */
export default function ThemeIconMenu(): JSX.Element {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)

  return (
    <ThemeSwitcher>
      {({ currentTheme, themes, setTheme }) => (
        <>
          <Tooltip title="Theme">
            <IconButton
              size="small"
              aria-label="Theme"
              aria-haspopup="menu"
              aria-expanded={Boolean(anchor)}
              onClick={(event) => setAnchor(event.currentTarget)}
              sx={{ color: 'text.secondary' }}
            >
              <Palette size={20} />
            </IconButton>
          </Tooltip>
          <Menu
            anchorEl={anchor}
            open={Boolean(anchor)}
            onClose={() => setAnchor(null)}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          >
            {themes.map((option) => {
              const selected = option.key === currentTheme
              return (
                <MenuItem
                  key={option.key}
                  selected={selected}
                  onClick={() => {
                    setTheme(option.key)
                    setAnchor(null)
                  }}
                >
                  {/* Every row keeps the tick's space, so the names line up */}
                  <ListItemIcon>{selected && <Check size={16} />}</ListItemIcon>
                  <ListItemText>{option.label}</ListItemText>
                </MenuItem>
              )
            })}
          </Menu>
        </>
      )}
    </ThemeSwitcher>
  )
}
