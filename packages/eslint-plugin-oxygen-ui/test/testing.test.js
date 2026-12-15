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

// Runs the built plugin (dist), as consumers get it. Build first: `pnpm build`.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Linter} from 'eslint';
import plugin from '../dist/index.js';

const linter = new Linter({configType: 'flat'});
const RULE = '@oxygen-ui/require-data-testid';

const lint = (jsx, options) =>
  linter
    .verify(
      `const View = () => (<>${jsx}</>);`,
      [
        {files: ['**/*.jsx'], languageOptions: {parserOptions: {ecmaFeatures: {jsx: true}}}},
        {files: ['**/*.jsx'], ...plugin.configs.testing},
        ...(options ? [{files: ['**/*.jsx'], rules: {[RULE]: ['error', options]}}] : []),
      ],
      'view.jsx',
    )
    .map((message) => message.messageId ?? message.ruleId);

test('reports buttons, links, selectors and inputs that handle events without a test id', () => {
  assert.deepEqual(lint('<Button onClick={save}>Save</Button>'), ['missing']);
  assert.deepEqual(lint('<IconButton aria-label="Close" onClick={close}><XIcon /></IconButton>'), ['missing']);
  assert.deepEqual(lint('<Link href="/docs">Docs</Link>'), ['missing']);
  assert.deepEqual(lint('<Select value={v} onChange={set} />'), ['missing']);
  assert.deepEqual(lint('<TextField value={v} onChange={set} />'), ['missing']);
  assert.deepEqual(lint('<Checkbox checked={on} onChange={toggle} />'), ['missing']);
  assert.deepEqual(lint('<button onClick={save}>Save</button>'), ['missing']);
  assert.deepEqual(lint('<input onChange={set} />'), ['missing']);
});

test('accepts a test id on the component or on its inner input', () => {
  assert.deepEqual(lint('<Button data-testid="save-button" onClick={save}>Save</Button>'), []);
  assert.deepEqual(lint('<Button data-testid={`save-${id}`} onClick={save}>Save</Button>'), []);
  assert.deepEqual(lint("<TextField slotProps={{ htmlInput: { 'data-testid': 'name-input' } }} onChange={set} />"), []);
  assert.deepEqual(lint("<Checkbox inputProps={{ 'data-testid': 'terms' }} onChange={toggle} />"), []);
});

test('skips components without events, and props it cannot read', () => {
  assert.deepEqual(lint('<Button disabled>Save</Button>'), []);
  assert.deepEqual(lint('<TextField defaultValue="x" />'), []);
  assert.deepEqual(lint('<Typography onClick={open}>Text</Typography>'), []);
  assert.deepEqual(lint('<Button {...props} onClick={save}>Save</Button>'), []);
  assert.deepEqual(lint('<TextField slotProps={slotProps} onChange={set} />'), []);
});

test('reports an empty test id', () => {
  assert.deepEqual(lint('<Button data-testid="" onClick={save}>Save</Button>'), ['empty']);
});

test('checks the format when a pattern is set', () => {
  const options = {pattern: '^[a-z0-9]+(-[a-z0-9]+)*$'};
  assert.deepEqual(lint('<Button data-testid="saveButton" onClick={save}>Save</Button>', options), ['pattern']);
  assert.deepEqual(lint('<Button data-testid="save-button" onClick={save}>Save</Button>', options), []);
});

test('takes a different attribute, and added or ignored components', () => {
  assert.deepEqual(lint('<Button data-test="save" onClick={save}>Save</Button>', {attribute: 'data-test'}), []);
  assert.deepEqual(lint('<Card onClick={open} />', {additionalComponents: ['Card']}), ['missing']);
  assert.deepEqual(lint('<MenuItem onClick={open}>Open</MenuItem>', {ignore: ['MenuItem']}), []);
});
