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

import { Button, Menu, MenuItem } from '@wso2/oxygen-ui'
import { ChevronDown } from '@wso2/oxygen-ui-icons-react'
import { useState, type JSX } from 'react'

export interface PillMenuOption {
  value: string
  label: string
}

interface PillMenuProps {
  /** What is being picked, shown before the current choice, such as "Data region" */
  label: string
  value: string
  options: PillMenuOption[]
  onChange: (value: string) => void
}

/** A small rounded button that shows "Label: choice" and opens a menu of the other choices. */
export default function PillMenu({ label, value, options, onChange }: PillMenuProps): JSX.Element {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const current = options.find((option) => option.value === value)

  return (
    <>
      <Button
        variant="outlined"
        color="secondary"
        size="small"
        endIcon={<ChevronDown size={16} />}
        onClick={(event) => setAnchor(event.currentTarget)}
        aria-haspopup="menu"
        aria-expanded={Boolean(anchor)}
      >
        {label}: {current?.label ?? value}
      </Button>
      <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
        {options.map((option) => (
          <MenuItem
            key={option.value}
            selected={option.value === value}
            onClick={() => {
              onChange(option.value)
              setAnchor(null)
            }}
          >
            {option.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  )
}
