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

import * as React from 'react';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import { styled } from '@mui/material/styles';
import type { SxProps, Theme } from '@mui/material/styles';

/**
 * Styled container for the notification list.
 */
const NotificationListRoot = styled(Box, {
  name: 'MuiNotificationPanel',
  slot: 'List',
})({
  flex: 1,
  overflow: 'auto',
});

/**
 * Props for NotificationList component.
 */
export interface NotificationListProps {
  /** Notification items */
  children: React.ReactNode;
  /** Whether to show dividers between items */
  showDividers?: boolean;
  /** Additional sx props */
  sx?: SxProps<Theme>;
}

/**
 * NotificationList - Scrollable container for notification items.
 *
 * Renders a list of NotificationItem components with optional dividers.
 * Does not auto-announce list changes (filtering/tabs can change child count
 * without new arrivals). Consumers should publish via `liveAnnouncement` or
 * `useNotificationPanel().setLiveAnnouncement` when items actually arrive.
 */
export const NotificationList: React.FC<NotificationListProps> = ({
  children,
  showDividers = true,
  sx,
}) => {
  const childArray = React.Children.toArray(children);

  return (
    <NotificationListRoot sx={sx}>
      <List disablePadding>
        {childArray.map((child, index) => (
          <React.Fragment key={index}>
            {child}
            {showDividers && index < childArray.length - 1 && <Divider component="li" aria-hidden />}
          </React.Fragment>
        ))}
      </List>
    </NotificationListRoot>
  );
};

export default NotificationList;
