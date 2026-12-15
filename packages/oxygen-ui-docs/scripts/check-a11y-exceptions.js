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

/**
 * Fails when a story turns off an accessibility check that is not on the
 * allowlist below. Stories switch checks off with an axe rule set to
 * `enabled: false`, or with `a11y.test` set to 'off' or 'todo'.
 *
 * To add an exception, add the file and its count here in the same pull
 * request, with a comment in the story that says why and links an issue.
 * When an exception is removed, lower its count here too.
 */

import {readdirSync, readFileSync} from 'node:fs';
import {join, relative} from 'node:path';
import {fileURLToPath} from 'node:url';

const ALLOWED = {
  // A disabled Chip renders a div, so axe cannot see that WCAG 1.4.3 exempts it.
  'stories/DataDisplay/Chip.stories.tsx': 1,
  // Example code in a docs page that shows how to write an exception.
  'stories/HowToContribute.stories.tsx': 1,
  // Swatches of every Material colour, for reference.
  'stories/Theming/Colors.stories.tsx': 1,
};

const PATTERNS = [/enabled:\s*false/g, /\btest:\s*['"](?:off|todo)['"]/g];

const root = fileURLToPath(new URL('..', import.meta.url));

function* storyFiles(dir) {
  for (const entry of readdirSync(dir, {withFileTypes: true})) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* storyFiles(path);
    else if (/\.(stories\.[jt]sx?|mdx)$/.test(entry.name)) yield path;
  }
}

const problems = [];
const seen = new Set();

for (const file of storyFiles(join(root, 'stories'))) {
  const rel = relative(root, file).split('\\').join('/');
  const source = readFileSync(file, 'utf8');
  const count = PATTERNS.reduce((n, re) => n + (source.match(re)?.length ?? 0), 0);
  if (count === 0) continue;
  seen.add(rel);
  const allowed = ALLOWED[rel] ?? 0;
  if (count > allowed) {
    problems.push(`${rel}: ${count} accessibility exception(s), ${allowed} allowed`);
  } else if (count < allowed) {
    problems.push(`${rel}: ${count} accessibility exception(s) but ${allowed} allowed; lower the count in scripts/check-a11y-exceptions.js`);
  }
}

for (const rel of Object.keys(ALLOWED)) {
  if (!seen.has(rel)) {
    problems.push(`${rel}: no exceptions left; remove it from scripts/check-a11y-exceptions.js`);
  }
}

if (problems.length) {
  console.error('Accessibility exceptions changed:\n');
  for (const p of problems) console.error(`  ✗ ${p}`);
  console.error('\nFix the story, or update the allowlist with a reason and a linked issue.');
  process.exit(1);
}

console.log(`✓ Accessibility exceptions: ${Object.keys(ALLOWED).length} allowed files, no new exceptions.`);
