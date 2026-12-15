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

// The JSX and expression nodes the accessibility rules read. estree has no JSX types,
// so these describe only the fields the rules use.

export interface Node {
  type: string;
  parent?: Node;
}

export interface JSXName extends Node {
  name?: string | JSXName;
  object?: JSXName;
  property?: JSXName;
}

export interface Expression extends Node {
  value?: unknown;
  name?: string;
  properties?: Property[];
  expression?: Expression;
}

export interface Property extends Node {
  key?: Expression;
  value?: Expression;
  computed?: boolean;
}

export interface JSXAttribute extends Node {
  name?: JSXName;
  value?: Expression | null;
}

export interface JSXOpeningElement extends Node {
  name: JSXName;
  attributes: JSXAttribute[];
}

export interface JSXElement extends Node {
  openingElement: JSXOpeningElement;
  children: Array<Node & {value?: string; expression?: Expression; openingElement?: JSXOpeningElement}>;
}

/** The element's name: `IconButton` for `<IconButton>`, and `ElementWrapper` for `<Form.ElementWrapper>`. */
export const elementName = (node: JSXOpeningElement): string | undefined => {
  const {name} = node;
  if (name.type === 'JSXIdentifier') return name.name as string;
  if (name.type === 'JSXMemberExpression') return name.property?.name as string | undefined;
  return undefined;
};

export const attributeName = (attribute: JSXAttribute): string | undefined =>
  attribute.type === 'JSXAttribute' ? (attribute.name?.name as string | undefined) : undefined;

export const hasSpread = (node: JSXOpeningElement): boolean =>
  node.attributes.some((attribute) => attribute.type === 'JSXSpreadAttribute');

export const findAttribute = (node: JSXOpeningElement, name: string): JSXAttribute | undefined =>
  node.attributes.find((attribute) => attributeName(attribute) === name);

/** A string literal's text, or undefined when the value is not a literal. */
export const literalString = (value: Expression | null | undefined): string | undefined => {
  if (!value) return undefined;
  if (value.type === 'Literal' && typeof value.value === 'string') return value.value;
  if (value.type === 'JSXExpressionContainer') {
    const {expression} = value;
    if (expression?.type === 'Literal' && typeof expression.value === 'string') return expression.value;
    if (expression?.type === 'TemplateLiteral') return undefined;
  }
  return undefined;
};

/**
 * Whether an attribute may give a name: false only when it is missing or certainly empty,
 * such as `aria-label=""`. A variable or call may hold a name, which only the rendered page shows.
 */
export const mayHaveValue = (attribute: JSXAttribute | undefined): boolean => {
  if (!attribute) return false;
  const {value} = attribute;
  if (!value) return false;
  const text = literalString(value);
  if (text !== undefined) return text.trim() !== '';
  if (value.type === 'JSXExpressionContainer') {
    const {expression} = value;
    if (!expression || expression.type === 'JSXEmptyExpression') return false;
    if (expression.type === 'Literal') return false; // true, 0, null: not a name
  }
  return true;
};

export const NAME_ATTRIBUTES = ['aria-label', 'aria-labelledby'];

/** True when the element has aria-label or aria-labelledby that may hold a name. */
export const hasNameAttribute = (node: JSXOpeningElement): boolean =>
  NAME_ATTRIBUTES.some((name) => mayHaveValue(findAttribute(node, name)));

const propertyKey = (property: Property): string | undefined => {
  if (property.computed || !property.key) return undefined;
  if (property.key.type === 'Identifier') return property.key.name;
  if (property.key.type === 'Literal' && typeof property.key.value === 'string') return property.key.value;
  return undefined;
};

/**
 * Looks up a path in an object literal: `['input', 'aria-label']` in `{ input: { 'aria-label': 'x' } }`.
 * Returns 'unknown' when part of the path is not an object literal (a variable, a spread, a function),
 * so the caller can leave it to the run-time checks.
 */
export const objectPath = (expression: Expression | undefined, path: string[]): Expression | 'unknown' | undefined => {
  if (!expression) return undefined;
  if (path.length === 0) return expression;
  if (expression.type !== 'ObjectExpression') return 'unknown';
  let found: Expression | 'unknown' | undefined;
  for (const property of expression.properties ?? []) {
    if (property.type === 'SpreadElement') {
      found = found ?? 'unknown';
      continue;
    }
    if (propertyKey(property) === path[0]) {
      found = objectPath(property.value, path.slice(1));
    }
  }
  return found;
};

/** The parent JSX elements of a node, nearest first, including elements whose attribute holds it. */
export function* ancestorElements(node: Node): Generator<JSXOpeningElement> {
  for (let current = node.parent; current; current = current.parent) {
    if (current.type === 'JSXElement') yield (current as JSXElement).openingElement;
    else if (current.type === 'JSXOpeningElement') yield current as JSXOpeningElement;
  }
}
