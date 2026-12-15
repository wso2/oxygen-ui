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

const lint = (jsx, imports = '') =>
  linter
    .verify(
      `${imports}\nconst View = () => (<>${jsx}</>);`,
      [
        {files: ['**/*.jsx'], languageOptions: {sourceType: 'module', parserOptions: {ecmaFeatures: {jsx: true}}}},
        {files: ['**/*.jsx'], ...plugin.configs.accessibility},
      ],
      'view.jsx',
    )
    .map((message) => message.ruleId);

const ICON_BUTTON_RULE = '@oxygen-ui/icon-button-has-accessible-name';

test('reports an IconButton with no accessible name', () => {
  assert.deepEqual(lint('<IconButton onClick={close}><XIcon /></IconButton>'), [ICON_BUTTON_RULE]);
  assert.deepEqual(lint('<IconButton aria-label="" onClick={close}><XIcon /></IconButton>'), [ICON_BUTTON_RULE]);
});

test('does not count a Tooltip or title as the name', () => {
  assert.deepEqual(lint('<Tooltip title="Close"><IconButton onClick={close}><XIcon /></IconButton></Tooltip>'), [ICON_BUTTON_RULE]);
});

test('leaves a name it cannot see to the run-time checks', () => {
  assert.deepEqual(lint('<IconButton aria-label={t("close")} onClick={close}><XIcon /></IconButton>'), []);
  assert.deepEqual(lint('<IconButton {...props}><XIcon /></IconButton>'), []);
});

test('accepts an IconButton named with aria-label or aria-labelledby', () => {
  assert.deepEqual(lint('<IconButton aria-label="Close" onClick={close}><XIcon /></IconButton>'), []);
  assert.deepEqual(lint('<IconButton aria-labelledby="title" onClick={close}><XIcon /></IconButton>'), []);
});

test('accepts a Button with text, including text in a child element', () => {
  assert.deepEqual(lint('<Button onClick={save}>Save</Button>'), []);
  assert.deepEqual(lint('<Button onClick={save}><Typography>Save</Typography></Button>'), []);
});

test('checks Link as an anchor', () => {
  assert.ok(lint('<Link href="#">Docs</Link>').includes('jsx-a11y/anchor-is-valid'));
  assert.deepEqual(lint('<Link href="/docs">Docs</Link>'), []);
});

test('runs the jsx-a11y recommended rules on native elements', () => {
  assert.ok(lint('<img src="logo.png" />').includes('jsx-a11y/alt-text'));
  assert.ok(lint('<div onClick={open} />').includes('jsx-a11y/click-events-have-key-events'));
});

test('reports Button, Fab and ToggleButton that show only an icon', () => {
  assert.deepEqual(lint('<Fab onClick={add}><PlusIcon /></Fab>'), [ICON_BUTTON_RULE]);
  assert.deepEqual(lint('<ToggleButton value="bold"><BoldIcon /></ToggleButton>'), [ICON_BUTTON_RULE]);
  // jsx-a11y reports an empty button itself
  assert.deepEqual(lint('<Button startIcon={<XIcon />} onClick={close} />'), ['jsx-a11y/control-has-associated-label']);
  // jsx-a11y reports a native <svg> child itself
  assert.deepEqual(lint('<Button onClick={close}><svg /></Button>'), ['jsx-a11y/control-has-associated-label']);
});

test('knows icons by their import, whatever their name', () => {
  const imports = "import { Plus } from '@wso2/oxygen-ui-icons-react';";
  assert.deepEqual(lint('<Fab onClick={add}><Plus /></Fab>', imports), [ICON_BUTTON_RULE]);
  // Without the import, <Plus /> could be anything, so it is left alone
  assert.deepEqual(lint('<Fab onClick={add}><Plus /></Fab>'), []);
});

test('accepts Button, Fab and ToggleButton with text or a name', () => {
  assert.deepEqual(lint('<Fab variant="extended" onClick={add}><PlusIcon /> Add</Fab>'), []);
  assert.deepEqual(lint('<Fab aria-label="Add" onClick={add}><PlusIcon /></Fab>'), []);
  assert.deepEqual(lint('<ToggleButton value="bold" aria-label="Bold"><BoldIcon /></ToggleButton>'), []);
  assert.deepEqual(lint('<Button startIcon={<SaveIcon />}>{label}</Button>'), []);
  assert.deepEqual(lint('<Button><Typography>Save</Typography></Button>'), []);
});

const LABEL_RULE = '@oxygen-ui/form-control-has-label';

test('reports a Checkbox, Switch, Radio or Slider without a label', () => {
  assert.deepEqual(lint('<Checkbox checked={on} onChange={toggle} />'), [LABEL_RULE]);
  assert.deepEqual(lint('<Switch />'), [LABEL_RULE]);
  assert.deepEqual(lint('<Radio value="a" />'), [LABEL_RULE]);
  assert.deepEqual(lint('<Slider value={volume} />'), [LABEL_RULE]);
  assert.deepEqual(lint("<Checkbox slotProps={{ input: { 'aria-label': '' } }} />"), [LABEL_RULE]);
});

test('reports aria-label put on the Checkbox wrapper instead of its input', () => {
  const messages = linter.verify('const V = () => <Switch aria-label="Notifications" />;', [
    {files: ['**/*.jsx'], languageOptions: {parserOptions: {ecmaFeatures: {jsx: true}}}},
    {files: ['**/*.jsx'], ...plugin.configs.accessibility},
  ], 'v.jsx');
  assert.equal(messages.length, 1);
  assert.match(messages[0].message, /names its wrapper/);
});

test('accepts a control named through its input props or a label', () => {
  assert.deepEqual(lint("<Checkbox slotProps={{ input: { 'aria-label': 'Select row' } }} />"), []);
  assert.deepEqual(lint("<Checkbox inputProps={{ 'aria-labelledby': 'row-title' }} />"), []);
  assert.deepEqual(lint('<Slider aria-label="Volume" />'), []);
  assert.deepEqual(lint('<Slider getAriaLabel={(index) => names[index]} />'), []);
  assert.deepEqual(lint('<FormControlLabel control={<Switch />} label="Notifications" />'), []);
  assert.deepEqual(lint('<FormControlLabel control={<Radio />} label="Small" value="s" />'), []);
  assert.deepEqual(lint('<Form.ElementWrapper label="Volume" name="volume"><Slider /></Form.ElementWrapper>'), []);
  assert.deepEqual(lint('<label><Checkbox /> Remember me</label>'), []);
  assert.deepEqual(lint('<label htmlFor="terms">Accept terms</label><Checkbox id="terms" />'), []);
});

test('leaves props it cannot read to the run-time checks', () => {
  assert.deepEqual(lint('<Checkbox slotProps={slotProps} />'), []);
  assert.deepEqual(lint('<Checkbox slotProps={{ input: inputProps }} />'), []);
  assert.deepEqual(lint('<Switch {...props} />'), []);
});

const IMAGE_RULE = '@oxygen-ui/image-has-alt-text';

test('reports images with no text alternative, native or rendered by a component', () => {
  assert.deepEqual(lint('<img src="logo.png" />'), ['jsx-a11y/alt-text']);
  assert.deepEqual(lint('<Box component="img" src="logo.png" />'), ['jsx-a11y/alt-text']);
  assert.deepEqual(lint('<CardMedia component="img" image="hero.png" />'), ['jsx-a11y/alt-text']);
  assert.deepEqual(lint('<Avatar src="jane.png" />'), [IMAGE_RULE]);
  assert.deepEqual(lint('<ColorSchemeImage src={logo} />'), [IMAGE_RULE]);
  assert.deepEqual(lint('<ColorSchemeSVG svg={Logo} />'), [IMAGE_RULE]);
  assert.deepEqual(lint('<CardMedia image="hero.png" />'), [IMAGE_RULE]);
  assert.deepEqual(lint('<StatusIllustration status={404} label="" />'), [IMAGE_RULE]);
});

test('reports a labelled ColorSchemeSVG without role="img"', () => {
  assert.deepEqual(lint('<ColorSchemeSVG svg={Logo} aria-label="WSO2" />'), [IMAGE_RULE]);
});

test('accepts images with a text alternative, or marked as decorative', () => {
  assert.deepEqual(lint('<img src="logo.png" alt="WSO2" />'), []);
  assert.deepEqual(lint('<Avatar src="jane.png" alt="Jane Doe" />'), []);
  assert.deepEqual(lint('<Avatar src="jane.png" alt="" />'), []);
  assert.deepEqual(lint('<Avatar src="jane.png" slotProps={{ img: { alt: name } }} />'), []);
  assert.deepEqual(lint('<Avatar>JD</Avatar>'), []);
  assert.deepEqual(lint('<ColorSchemeImage src={logo} alt={{ light: "WSO2", dark: "WSO2" }} />'), []);
  assert.deepEqual(lint('<ColorSchemeSVG svg={Logo} role="img" aria-label="WSO2" />'), []);
  assert.deepEqual(lint('<ColorSchemeSVG svg={Logo} aria-hidden />'), []);
  assert.deepEqual(lint('<CardMedia image="hero.png" role="img" aria-label="Team at work" />'), []);
  assert.deepEqual(lint('<CardMedia image="hero.png" aria-hidden="true" />'), []);
  assert.deepEqual(lint('<StatusIllustration status={404} />'), []);
  assert.deepEqual(lint('<StatusIllustration status={404} label="" decorative />'), []);
  assert.deepEqual(lint('<Avatar src="jane.png" {...props} />'), []);
});

test('accepts router links that take `to` instead of `href`', () => {
  assert.deepEqual(lint('<Link component={RouterLink} to="/apps">Applications</Link>'), []);
  assert.deepEqual(lint('<Link href="#">Applications</Link>'), ['jsx-a11y/anchor-is-valid']);
  assert.deepEqual(lint('<Link>Applications</Link>'), ['jsx-a11y/anchor-is-valid']);
});
