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

import type {Rule} from 'eslint';
import {
  elementName,
  hasNameAttribute,
  hasSpread,
  type JSXElement,
  type JSXOpeningElement,
  type Node,
} from '../utils/jsx.js';

interface IconButtonHasAccessibleNameOptions {
  /** Buttons that never show text, so they always need a name. */
  components?: string[];
  /** Buttons that may show text: they need a name only when their children are icons. */
  iconOnlyComponents?: string[];
  /** Packages whose imports are icons. */
  iconPackages?: string[];
}

const DEFAULT_ICON_PACKAGES = ['@wso2/oxygen-ui-icons-react', 'lucide-react', '@mui/icons-material'];

/**
 * An icon-only button has no text, so a screen reader announces it as just "button"
 * (WCAG 4.1.2). jsx-a11y can't catch this: it treats an icon component as possible text.
 */
const iconButtonHasAccessibleNameRule: Rule.RuleModule = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Require aria-label or aria-labelledby on buttons that show only an icon',
      recommended: true,
    },
    schema: [
      {
        type: 'object',
        properties: {
          components: {
            type: 'array',
            items: {type: 'string'},
            description: 'Buttons that always need a name (default: ["IconButton"])',
          },
          iconOnlyComponents: {
            type: 'array',
            items: {type: 'string'},
            description: 'Buttons that need a name when they show only an icon (default: ["Button", "Fab", "ToggleButton"])',
          },
          iconPackages: {
            type: 'array',
            items: {type: 'string'},
            description: 'Packages whose imports are icons',
          },
        },
        additionalProperties: false,
      },
    ],
    messages: {
      missingName:
        '<{{component}}> needs an accessible name: add aria-label, or aria-labelledby pointing at visible text. ' +
        'A Tooltip does not name the button.',
      iconOnly:
        '<{{component}}> shows only an icon, so it needs an accessible name: add aria-label, ' +
        'or aria-labelledby pointing at visible text.',
    },
  },
  create(context: Rule.RuleContext) {
    const options = (context.options?.[0] as IconButtonHasAccessibleNameOptions) ?? {};
    const components = new Set(options.components ?? ['IconButton']);
    const iconOnlyComponents = new Set(options.iconOnlyComponents ?? ['Button', 'Fab', 'ToggleButton']);
    const iconPackages = new Set(options.iconPackages ?? DEFAULT_ICON_PACKAGES);
    // Local names imported from icon packages, such as `X` or `PlusIcon`
    const importedIcons = new Set<string>();

    const isIcon = (opening: JSXOpeningElement): boolean => {
      const name = elementName(opening);
      if (!name) return false;
      // A native <svg> child is left to jsx-a11y/control-has-associated-label, which reports it already.
      return importedIcons.has(name) || /Icon$/.test(name);
    };

    /** 'icons' when the children are only icons (or nothing), 'other' when they may show text. */
    const childContent = (element: JSXElement): 'icons' | 'other' => {
      for (const child of element.children) {
        if (child.type === 'JSXText') {
          if ((child.value ?? '').trim() !== '') return 'other';
        } else if (child.type === 'JSXExpressionContainer') {
          if (child.expression?.type !== 'JSXEmptyExpression') return 'other';
        } else if (child.type === 'JSXElement') {
          if (!child.openingElement || !isIcon(child.openingElement)) return 'other';
        } else {
          return 'other';
        }
      }
      return 'icons';
    };

    // An empty button is left to jsx-a11y/control-has-associated-label, which reports it already
    // for the components mapped to <button>.
    const hasContent = (element: JSXElement): boolean =>
      element.children.some((child) => child.type !== 'JSXText' || (child.value ?? '').trim() !== '');

    return {
      ImportDeclaration(node: Rule.Node) {
        const declaration = node as unknown as {source: {value: string}; specifiers: Array<{local: {name: string}}>};
        if (iconPackages.has(declaration.source.value)) {
          for (const specifier of declaration.specifiers) importedIcons.add(specifier.local.name);
        }
      },
      // Imports come first in a module, so icons are known by the time elements are checked.
      'JSXElement:exit'(node: Rule.Node) {
        const element = node as unknown as JSXElement;
        const opening = element.openingElement;
        const component = elementName(opening);
        if (!component) return;

        const always = components.has(component);
        if (!always && !iconOnlyComponents.has(component)) return;
        // Props spread in may carry the name; leave those to the run-time check.
        if (hasSpread(opening) || hasNameAttribute(opening)) return;
        // A `children` prop may hold text.
        if (opening.attributes.some((attribute) => attribute.name?.name === 'children')) return;

        if (always) {
          context.report({node: opening as unknown as Node as Rule.Node, messageId: 'missingName', data: {component}});
        } else if (hasContent(element) && childContent(element) === 'icons') {
          context.report({node: opening as unknown as Node as Rule.Node, messageId: 'iconOnly', data: {component}});
        }
      },
    };
  },
};

export default iconButtonHasAccessibleNameRule;
