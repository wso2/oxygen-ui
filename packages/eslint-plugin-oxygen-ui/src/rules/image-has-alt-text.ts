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
  findAttribute,
  hasNameAttribute,
  hasSpread,
  literalString,
  objectPath,
  type JSXAttribute,
  type JSXOpeningElement,
} from '../utils/jsx.js';

/** Values of CardMedia's `component` that render a real media element, which jsx-a11y checks itself. */
const MEDIA_ELEMENTS = new Set(['img', 'picture', 'video', 'audio', 'iframe']);

/** True for `aria-hidden`, `aria-hidden="true"` and `aria-hidden={true}`. */
const isHidden = (node: JSXOpeningElement): boolean => {
  const attribute = findAttribute(node, 'aria-hidden');
  if (!attribute) return false;
  if (!attribute.value) return true;
  const text = literalString(attribute.value);
  if (text !== undefined) return text === 'true';
  const {expression} = attribute.value;
  if (expression?.type === 'Literal') return expression.value === true;
  // A variable may be true; only the rendered page shows.
  return true;
};

/** An `alt` given in any form, including `alt=""` for a decorative image. */
const hasAlt = (attribute: JSXAttribute | undefined): boolean => {
  if (!attribute?.value) return false;
  const {value} = attribute;
  if (value.type === 'JSXExpressionContainer') {
    const {expression} = value;
    if (!expression || expression.type === 'JSXEmptyExpression') return false;
    if (expression.type === 'Identifier' && expression.name === 'undefined') return false;
  }
  return true;
};

/** `alt` in `slotProps.img` or the older `imgProps`, as Avatar takes it. */
const hasAltInProps = (node: JSXOpeningElement, path: string[]): boolean => {
  const [prop, ...rest] = path;
  const attribute = findAttribute(node, prop);
  if (attribute?.value?.type !== 'JSXExpressionContainer') return false;
  const found = objectPath(attribute.value.expression, rest);
  return found !== undefined;
};

const roleIsImg = (node: JSXOpeningElement): boolean => {
  const role = literalString(findAttribute(node, 'role')?.value);
  return role === 'img';
};

/**
 * Images rendered by Oxygen UI components need a text alternative, or must be marked as
 * decorative (WCAG 1.1.1). jsx-a11y's alt-text rule checks `<img>`, and components with
 * `component="img"`, but cannot see the image a component such as Avatar renders inside.
 */
const imageHasAltTextRule: Rule.RuleModule = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Require a text alternative on images that Oxygen UI components render',
      recommended: true,
    },
    schema: [],
    messages: {
      avatar:
        'Avatar with an image needs alt: the person\'s name, or alt="" when their name is shown next to it (WCAG 1.1.1).',
      colorSchemeImage:
        'ColorSchemeImage needs alt: a description of the image, or alt="" when it is decorative (WCAG 1.1.1).',
      svg:
        '{{name}} needs role="img" with aria-label or aria-labelledby, or aria-hidden when it is decorative (WCAG 1.1.1).',
      svgRole:
        '{{name}} has a label but no role="img", so screen readers do not read it. Add role="img" (WCAG 1.1.1, 4.1.2).',
      cardMedia:
        'CardMedia with a background image needs role="img" with aria-label, or aria-hidden when it is decorative (WCAG 1.1.1).',
      emptyLabel:
        'StatusIllustration with an empty label is unnamed. Remove the label to use the default, or set decorative (WCAG 1.1.1).',
    },
  },
  create(context) {
    return {
      JSXOpeningElement(estreeNode: Rule.Node) {
        const node = estreeNode as unknown as JSXOpeningElement;
        const name = elementName(node);
        if (!name || hasSpread(node)) return;
        const report = (messageId: string) =>
          context.report({node: estreeNode, messageId, data: {name}});

        switch (name) {
          case 'Avatar': {
            const hasImage = findAttribute(node, 'src') || findAttribute(node, 'srcSet');
            if (!hasImage || isHidden(node)) return;
            if (hasAlt(findAttribute(node, 'alt'))) return;
            if (hasAltInProps(node, ['slotProps', 'img', 'alt']) || hasAltInProps(node, ['imgProps', 'alt'])) return;
            report('avatar');
            return;
          }
          case 'ColorSchemeImage': {
            if (!hasAlt(findAttribute(node, 'alt')) && !isHidden(node)) report('colorSchemeImage');
            return;
          }
          case 'ColorSchemeSVG': {
            if (isHidden(node)) return;
            if (!hasNameAttribute(node)) report('svg');
            else if (!roleIsImg(node)) report('svgRole');
            return;
          }
          case 'CardMedia': {
            if (!findAttribute(node, 'image')) return;
            const component = findAttribute(node, 'component');
            const componentName = component && literalString(component.value);
            // An <img> or other media element: jsx-a11y's alt-text and media rules check it.
            if (componentName && MEDIA_ELEMENTS.has(componentName)) return;
            // A component in a variable could be anything; leave it to the page tests.
            if (component && componentName === undefined) return;
            if (isHidden(node) || (roleIsImg(node) && hasNameAttribute(node))) return;
            report('cardMedia');
            return;
          }
          case 'StatusIllustration': {
            const label = findAttribute(node, 'label');
            if (label && literalString(label.value)?.trim() === '' && !findAttribute(node, 'decorative')) {
              report('emptyLabel');
            }
            return;
          }
          default:
        }
      },
    };
  },
};

export default imageHasAltTextRule;
