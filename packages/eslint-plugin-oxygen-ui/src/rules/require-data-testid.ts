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
  attributeName,
  elementName,
  findAttribute,
  hasSpread,
  literalString,
  mayHaveValue,
  objectPath,
  type Expression,
  type JSXOpeningElement,
  type Node,
} from '../utils/jsx.js';

interface RequireDataTestIdOptions {
  /** The attribute tests select by (default: data-testid). */
  attribute?: string;
  /** Components and elements that need a test id when they handle events. Replaces the default list. */
  components?: string[];
  /** Extra components to check, added to the default list. */
  additionalComponents?: string[];
  /** Components to skip. */
  ignore?: string[];
  /** A regular expression a literal test id must match, such as "^[a-z0-9]+(-[a-z0-9]+)*$". */
  pattern?: string;
}

/** Interactive Oxygen UI components and HTML elements that tests click, type into or select. */
export const DEFAULT_TESTID_COMPONENTS = [
  // Buttons
  'Button',
  'ButtonBase',
  'CardActionArea',
  'CardButton',
  'Chip',
  'Fab',
  'IconButton',
  'ListItemButton',
  'MenuItem',
  'Tab',
  'ToggleButton',
  'button',
  // Links
  'Link',
  'a',
  // Selectors
  'Autocomplete',
  'Checkbox',
  'ComplexSelect',
  'NativeSelect',
  'Radio',
  'RadioGroup',
  'Rating',
  'Select',
  'Slider',
  'Switch',
  'ToggleButtonGroup',
  'select',
  // Inputs
  'Input',
  'InputBase',
  'OutlinedInput',
  'SearchBar',
  'TextField',
  'input',
  'textarea',
];

const LINKS = new Set(['Link', 'a']);

/** Props that pass attributes to an inner input, where a test id may go instead of the root. */
const INNER_INPUT_PATHS = [
  ['slotProps', 'htmlInput'],
  ['slotProps', 'input'],
  ['inputProps'],
] as const;

/**
 * Tests find a control by its test id. Requiring one on every control that handles events keeps
 * end-to-end and component tests from depending on text or markup that changes.
 */
const requireDataTestIdRule: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Require a data-testid on interactive components that handle events',
      recommended: false,
    },
    schema: [
      {
        type: 'object',
        properties: {
          attribute: {type: 'string'},
          components: {type: 'array', items: {type: 'string'}},
          additionalComponents: {type: 'array', items: {type: 'string'}},
          ignore: {type: 'array', items: {type: 'string'}},
          pattern: {type: 'string'},
        },
        additionalProperties: false,
      },
    ],
    messages: {
      missing: '<{{component}}> handles events, so it needs a {{attribute}} for tests to select it.',
      empty: '<{{component}}> has an empty {{attribute}}.',
      pattern: '{{attribute}} "{{value}}" does not match the required format {{pattern}}.',
    },
  },
  create(context: Rule.RuleContext) {
    const options = (context.options?.[0] as RequireDataTestIdOptions) ?? {};
    const attribute = options.attribute ?? 'data-testid';
    const ignore = new Set(options.ignore ?? []);
    const components = new Set(
      [...(options.components ?? DEFAULT_TESTID_COMPONENTS), ...(options.additionalComponents ?? [])].filter(
        (name) => !ignore.has(name),
      ),
    );
    const pattern = options.pattern ? new RegExp(options.pattern) : undefined;

    const handlesEvents = (opening: JSXOpeningElement, component: string): boolean =>
      opening.attributes.some((item) => /^on[A-Z]/.test(attributeName(item) ?? '')) ||
      (LINKS.has(component) && Boolean(findAttribute(opening, 'href') || findAttribute(opening, 'to')));

    /** The test id on an inner input: the value, 'unknown' when it can't be read, or undefined. */
    const innerTestId = (opening: JSXOpeningElement): Expression | 'unknown' | undefined => {
      let result: 'unknown' | undefined;
      for (const [prop, ...path] of INNER_INPUT_PATHS) {
        const value = findAttribute(opening, prop)?.value;
        if (!value) continue;
        if (value.type !== 'JSXExpressionContainer') return 'unknown';
        const props = objectPath(value.expression, path);
        if (props === 'unknown') {
          result = 'unknown';
          continue;
        }
        const id = props ? objectPath(props, [attribute]) : undefined;
        if (id) return id;
      }
      return result;
    };

    const report = (node: JSXOpeningElement, messageId: string, data: Record<string, string>) =>
      context.report({node: node as unknown as Node as Rule.Node, messageId, data});

    return {
      JSXOpeningElement(node: Rule.Node) {
        const opening = node as unknown as JSXOpeningElement;
        const component = elementName(opening);
        if (!component || !components.has(component)) return;
        if (!handlesEvents(opening, component)) return;
        // Props spread in may carry the test id.
        if (hasSpread(opening)) return;

        const own = findAttribute(opening, attribute);
        if (own) {
          if (!mayHaveValue(own)) {
            report(opening, 'empty', {component, attribute});
            return;
          }
          const value = literalString(own.value);
          if (pattern && value !== undefined && !pattern.test(value)) {
            report(opening, 'pattern', {attribute, value, pattern: String(pattern)});
          }
          return;
        }

        const inner = innerTestId(opening);
        if (inner === 'unknown') return;
        if (inner) {
          const value = inner.type === 'Literal' && typeof inner.value === 'string' ? inner.value : undefined;
          if (value === '') report(opening, 'empty', {component, attribute});
          else if (pattern && value !== undefined && !pattern.test(value)) {
            report(opening, 'pattern', {attribute, value, pattern: String(pattern)});
          }
          return;
        }

        report(opening, 'missing', {component, attribute});
      },
    };
  },
};

export default requireDataTestIdRule;
