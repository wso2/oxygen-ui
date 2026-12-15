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
  ancestorElements,
  attributeName,
  elementName,
  findAttribute,
  hasNameAttribute,
  hasSpread,
  literalString,
  mayHaveValue,
  NAME_ATTRIBUTES,
  objectPath,
  type JSXAttribute,
  type JSXElement,
  type JSXOpeningElement,
  type Node,
} from '../utils/jsx.js';

interface FormControlHasLabelOptions {
  /** Controls that need a label. */
  components?: string[];
  /** Components that label the control inside them. */
  labellingComponents?: string[];
}

/** Props that carry the input's attributes: `slotProps.input` and the older `inputProps`. */
const INPUT_PROP_PATHS = [
  ['slotProps', 'input'],
  ['inputProps'],
] as const;

/**
 * Checkbox, Switch, Radio and Slider have no text of their own. Without a label a screen
 * reader announces only "checkbox" or "slider" (WCAG 1.3.1, 4.1.2).
 */
const formControlHasLabelRule: Rule.RuleModule = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Require a label on Checkbox, Switch, Radio and Slider',
      recommended: true,
    },
    schema: [
      {
        type: 'object',
        properties: {
          components: {
            type: 'array',
            items: {type: 'string'},
            description: 'Controls that need a label (default: ["Checkbox", "Switch", "Radio", "Slider"])',
          },
          labellingComponents: {
            type: 'array',
            items: {type: 'string'},
            description: 'Components that label the control inside them (default: ["FormControlLabel", "ElementWrapper", "label"])',
          },
        },
        additionalProperties: false,
      },
    ],
    messages: {
      missingLabel:
        '<{{component}}> needs a label: wrap it in FormControlLabel or Form.ElementWrapper, ' +
        "or name it with slotProps={{ input: { 'aria-label': '…' } }}.",
      labelOnWrapper:
        "aria-label on <{{component}}> names its wrapper, not the input, so screen readers don't read it. " +
        "Move it to slotProps={{ input: { 'aria-label': '…' } }}.",
      missingSliderLabel:
        '<Slider> needs a label: add aria-label, aria-labelledby pointing at visible text, or getAriaLabel.',
    },
  },
  create(context: Rule.RuleContext) {
    const options = (context.options?.[0] as FormControlHasLabelOptions) ?? {};
    const components = new Set(options.components ?? ['Checkbox', 'Switch', 'Radio', 'Slider']);
    const labellingComponents = new Set(options.labellingComponents ?? ['FormControlLabel', 'ElementWrapper', 'label']);

    // A control with an id may be labelled by a <label htmlFor> elsewhere in the file, so
    // reports wait until the whole file has been read.
    const labelTargets = new Set<string>();
    const unlabelled: Array<{node: JSXOpeningElement; component: string; id?: string}> = [];

    /** 'named', 'unnamed', or 'unknown' when the props are not literals the rule can read. */
    const inputPropsName = (opening: JSXOpeningElement): 'named' | 'unnamed' | 'unknown' => {
      let result: 'unnamed' | 'unknown' = 'unnamed';
      for (const [prop, ...path] of INPUT_PROP_PATHS) {
        const attribute = findAttribute(opening, prop);
        if (!attribute?.value) continue;
        if (attribute.value.type !== 'JSXExpressionContainer') return 'unknown';
        const props = objectPath(attribute.value.expression, path);
        if (props === 'unknown') {
          result = 'unknown';
          continue;
        }
        if (!props) continue;
        if (props.type !== 'ObjectExpression') {
          result = 'unknown';
          continue;
        }
        for (const name of NAME_ATTRIBUTES) {
          const value = objectPath(props, [name]);
          if (value === 'unknown') result = 'unknown';
          else if (value && mayHaveValue({type: 'JSXAttribute', value: {type: 'JSXExpressionContainer', expression: value}})) {
            return 'named';
          }
        }
      }
      return result;
    };

    return {
      JSXAttribute(node: Rule.Node) {
        const attribute = node as unknown as JSXAttribute;
        if (attributeName(attribute) !== 'htmlFor') return;
        const target = literalString(attribute.value);
        if (target) labelTargets.add(target);
      },
      JSXElement(node: Rule.Node) {
        const element = node as unknown as JSXElement;
        const opening = element.openingElement;
        const component = elementName(opening);
        if (!component || !components.has(component)) return;

        // Props spread in may carry the label; leave those to the run-time check.
        if (hasSpread(opening)) return;
        const isSlider = component === 'Slider';
        if (isSlider && (hasNameAttribute(opening) || mayHaveValue(findAttribute(opening, 'getAriaLabel')))) return;
        if (inputPropsName(opening) !== 'unnamed') return;
        // Checkbox, Switch and Radio pass aria-label to their wrapper span, not to the input.
        if (!isSlider && hasNameAttribute(opening)) {
          context.report({node: opening as unknown as Node as Rule.Node, messageId: 'labelOnWrapper', data: {component}});
          return;
        }
        for (const ancestor of ancestorElements(element as unknown as Node)) {
          const name = elementName(ancestor);
          if (name && labellingComponents.has(name)) return;
        }

        unlabelled.push({node: opening, component, id: literalString(findAttribute(opening, 'id')?.value)});
      },
      'Program:exit'() {
        for (const {node, component, id} of unlabelled) {
          if (id && labelTargets.has(id)) continue;
          context.report({
            node: node as unknown as Node as Rule.Node,
            messageId: component === 'Slider' ? 'missingSliderLabel' : 'missingLabel',
            data: {component},
          });
        }
      },
    };
  },
};

export default formControlHasLabelRule;
