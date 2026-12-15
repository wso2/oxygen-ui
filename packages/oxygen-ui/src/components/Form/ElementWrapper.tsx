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

import { FormControl, FormHelperText, FormLabel } from '@mui/material'
import MuiTextField from '@mui/material/TextField'
import React from 'react'
import TextField from '../TextField'

export interface ElementWrapperProps {
  label: string
  name: string
  children?: React.ReactNode
  /**
   * Text under the field: a hint, or with `error` the error message. Screen readers read it with
   * the field, through `aria-describedby`.
   */
  helperText?: React.ReactNode
  /** Marks the field as invalid: shows `helperText` as an error and sets `aria-invalid` on the field. */
  error?: boolean
  /** Marks the field as required, with an asterisk on the label. */
  required?: boolean
}

type FieldProps = {
  labelId?: string
  error?: boolean
  required?: boolean
  'aria-describedby'?: string
  'aria-invalid'?: boolean
  slotProps?: { htmlInput?: Record<string, unknown> } & Record<string, unknown>
}

/** Adds `id` to a space-separated `aria-describedby`, keeping the ids the field already has. */
const describedBy = (existing: unknown, id: string | undefined) =>
  [typeof existing === 'string' ? existing : undefined, id].filter(Boolean).join(' ') || undefined

export const ElementWrapper = (props: ElementWrapperProps) => {
  const { label, name, children, helperText, error, required } = props
  const labelId = `${name}-label`
  const hasHelperText = helperText != null && helperText !== '' && helperText !== false
  const helperTextId = hasHelperText ? `${name}-helper-text` : undefined

  const enhancedChildren = React.Children.map(children, (child) => {
    if (!React.isValidElement<FieldProps>(child)) {
      return child
    }
    const muiName = (child.type as { muiName?: string })?.muiName

    // A native element takes the attributes itself
    if (typeof child.type === 'string') {
      return React.cloneElement(child, {
        'aria-describedby': describedBy(child.props['aria-describedby'], helperTextId),
        ...(error !== undefined && { 'aria-invalid': error }),
      })
    }

    // MUI Select renders a non-labelable div[role="combobox"], so `htmlFor` alone doesn't give it an
    // accessible name. Link it to the label via `labelId` (which MUI turns into aria-labelledby).
    // Select and the Input family pass aria-describedby to the field, and read `error` from the
    // FormControl, which sets aria-invalid.
    if (muiName === 'Select' || muiName === 'Input') {
      return React.cloneElement(child, {
        ...(muiName === 'Select' && !child.props.labelId && { labelId }),
        'aria-describedby': describedBy(child.props['aria-describedby'], helperTextId),
      })
    }

    // A TextField is its own FormControl, so it takes `error` and `required` from props, and the
    // description on its input element.
    if (child.type === TextField || child.type === MuiTextField) {
      const htmlInput = child.props.slotProps?.htmlInput
      return React.cloneElement(child, {
        ...(error !== undefined && child.props.error === undefined && { error }),
        ...(required !== undefined && child.props.required === undefined && { required }),
        ...(helperTextId && {
          slotProps: {
            ...child.props.slotProps,
            htmlInput: { ...htmlInput, 'aria-describedby': describedBy(htmlInput?.['aria-describedby'], helperTextId) },
          },
        }),
      })
    }

    return child
  })

  return (
    <FormControl fullWidth error={error} required={required}>
      {/* A fixed label stays neutral on focus, like the Oxygen Select's; the field's border shows focus */}
      <FormLabel id={labelId} htmlFor={name} focused={false}>{label}</FormLabel>
      {enhancedChildren}
      {hasHelperText && <FormHelperText id={helperTextId}>{helperText}</FormHelperText>}
    </FormControl>
  )
}
