<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->

## Accessibility

Oxygen UI targets WCAG 2.1 AA, and CI enforces it on every pull request. For every change to a component, story, style, theme, or design token:

1. Give every control an accessible name. `IconButton` needs `aria-label` or `aria-labelledby`; a `Tooltip` alone is not a name.
2. For coloured text, use the `color` prop of `Typography`, `Link` or `Button`, which every theme draws at 4.5:1. For text on a fill, use that fill's `contrastText`. Never put text in `main`, `light` or `dark` in `sx` without checking its contrast. Where a theme's colour is too light as text, fix it in that theme's own component overrides (see `TEXT_SHADES` in `ClassicTheme.ts`).
3. Do not add `a11y` rule exceptions to stories to make a test pass. Fix the cause. If an exception is unavoidable, add a comment with the reason and a linked issue, and add the file to `packages/oxygen-ui-docs/scripts/check-a11y-exceptions.js`.
4. If a change affects a WCAG criterion (fixes, regresses or newly evaluates it), update its entry in `packages/oxygen-ui-docs/stories/Guides/wcag21Conformance.ts`. Product teams copy it into their VPATs, so it must stay true.
5. Before finishing, run `pnpm --filter @wso2/oxygen-ui-docs test:storybook:ci`, which checks every theme in light and dark mode, and `pnpm --filter @wso2/oxygen-ui lint`. Rebuild `packages/oxygen-ui` first: stories read its `dist`.
