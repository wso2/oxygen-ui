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

// Auto-import bundled fonts
import './fonts.css';
import './fonts-sora.css';

// Import package.json to extract version
import pkg from '../package.json';

// Export version
export const version =  pkg.version;

// Export custom Oxygen UI components and utilities
// Export styles (themes)
export * from "./styles";

// Export contexts
export * from "./contexts";

// Export components
export * from "./components";

export { default as Layout } from "./layouts";

// Export animations
export * from "./animations";

// Export hooks
export * from "./hooks";

// Export utils
export * from "./utils";

// Named, because two `export *` of one name (./components and @mui/material) cancel each other out.
export { Button, IconButton, TextField, Select } from './components';
export type { ButtonProps, IconButtonProps, TextFieldProps, TextFieldLabelPlacement, SelectProps, SelectLabelPlacement } from './components';

// Re-export the entire @mui/material API
// This allows consumers to import from @wso2/oxygen-ui instead of @mui/material
// and automatically get the Oxygen theme applied
export * from '@mui/material';

// Re-export MUI colors as namespace
// Usage: import { colors } from '@wso2/oxygen-ui';
// Then: colors.deepOrange[500], colors.deepPurple[500], etc.
export * as colors from '@mui/material/colors';

// Re-export @mui/x-data-grid as namespace to avoid conflicts
// Usage: import { DataGrid } from '@wso2/oxygen-ui';
export * as DataGrid from '@mui/x-data-grid';

// Re-export @mui/x-date-pickers as namespace to avoid conflicts
// Usage: import { DatePickers } from '@wso2/oxygen-ui';
export * as DatePickers from '@mui/x-date-pickers';

// Re-export the date picker translations, which @mui/x-date-pickers keeps out of its main entry
// Usage: import { DatePickersLocales } from '@wso2/oxygen-ui';
//        DatePickersLocales.frFR.components.MuiLocalizationProvider.defaultProps.localeText
export * as DatePickersLocales from '@mui/x-date-pickers/locales';

// Re-export AdapterDateFns for date pickers (most commonly used adapter)
// Other adapters (Dayjs, Luxon, Moment) can be imported directly from @mui/x-date-pickers if needed
export { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

// Re-export @mui/x-tree-view as namespace to avoid conflicts
// Usage: import { TreeView } from '@wso2/oxygen-ui';
export * as TreeView from '@mui/x-tree-view';
