### Purpose

<!-- Describe the problem, feature, improvement or the change introduced by the PR briefly. Add screenshots/GIFs if UI/UX changes are introduced. -->

### Related Issues

- N/A

### Related PRs

- N/A

### Checklist

- [ ] Followed the [CONTRIBUTING](https://github.com/wso2/oxygen-ui/blob/main/CONTRIBUTING.md) guidelines.
- [ ] Manual test round performed and verified.
- [ ] Documentation provided. (Add links if there are any)
- [ ] Unit tests provided. (Add links if there are any)
- [ ] Storybook stories updated/added (if applicable)

### Accessibility checks (WCAG 2.1 AA)

- [ ] Every new or changed control has an accessible name (icon-only buttons have `aria-label`; a tooltip alone is not a name).
- [ ] Coloured text uses a component's `color` prop or the palette's `contrastText`, not `main`, `light` or `dark` in `sx`.
- [ ] New components work with the keyboard alone, with visible focus.
- [ ] No new `a11y` rule exceptions in stories, or each one has a reason and a linked issue, and is added to `scripts/check-a11y-exceptions.js`.
- [ ] If the change affects a WCAG criterion, `packages/oxygen-ui-docs/stories/Guides/wcag21Conformance.ts` (the VPAT evidence product teams rely on) is updated.
- [ ] `pnpm --filter @wso2/oxygen-ui-docs test:storybook:ci` passes locally, or CI is green (all themes, light and dark).

### Security checks

- [ ] Followed secure coding standards in http://wso2.com/technical-reports/wso2-secure-engineering-guidelines?
- [ ] Confirmed that this PR doesn't commit any keys, passwords, tokens, usernames, or other secrets?
