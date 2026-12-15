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

import * as React from 'react';

/**
 * Whether this is a development build. Reads `process.env.NODE_ENV`, which the app's bundler
 * replaces; where nothing replaces it (no `process` in the browser), the warnings stay off.
 */
declare const process: { env: { NODE_ENV?: string } };

const isDevelopment = (() => {
  try {
    return process.env.NODE_ENV !== 'production';
  } catch {
    return false;
  }
})();

const warned = new WeakSet<Element>();

/**
 * The accessible name of an element, in the order browsers take it (simplified): `aria-labelledby`,
 * `aria-label`, its text, then `title`.
 */
export function getAccessibleName(element: Element): string {
  const labelledBy = element.getAttribute('aria-labelledby');
  if (labelledBy) {
    const text = labelledBy
      .split(/\s+/)
      .map((id) => element.ownerDocument.getElementById(id)?.textContent?.trim() ?? '')
      .filter(Boolean)
      .join(' ');
    if (text) {
      return text;
    }
  }
  const label = element.getAttribute('aria-label')?.trim();
  if (label) {
    return label;
  }
  // Text, leaving out anything hidden from assistive technology
  const clone = element.cloneNode(true) as Element;
  clone.querySelectorAll('[aria-hidden="true"]').forEach((node) => node.remove());
  const text = clone.textContent?.trim();
  if (text) {
    return text;
  }
  return element.getAttribute('title')?.trim() ?? '';
}

/**
 * In development builds, warns once in the console when the element in `ref` has no accessible name,
 * such as an icon-only button without `aria-label`: screen readers announce it only as "button"
 * (WCAG 4.1.2). Does nothing in production builds.
 *
 * @param ref - The element to check, after it renders.
 * @param componentName - The component to name in the warning.
 */
export function useAccessibleNameWarning(ref: React.RefObject<Element | null>, componentName: string): void {
  React.useEffect(() => {
    const element = ref.current;
    if (!isDevelopment || !element || warned.has(element) || element.getAttribute('aria-hidden') === 'true') {
      return;
    }
    if (!getAccessibleName(element)) {
      warned.add(element);
      // eslint-disable-next-line no-console
      console.warn(
        `Oxygen UI: a ${componentName} has no accessible name, so screen readers announce it only by its role. ` +
          'Give it an `aria-label` (or `aria-labelledby`) that says what it does.',
        element,
      );
    }
  });
}

export default useAccessibleNameWarning;
