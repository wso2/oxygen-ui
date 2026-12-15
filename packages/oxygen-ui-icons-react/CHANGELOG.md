# @wso2/oxygen-ui-icons-react

## 1.0.1

### Patch Changes

- [#724](https://github.com/wso2/oxygen-ui/pull/724) [`39c2ab6`](https://github.com/wso2/oxygen-ui/commit/39c2ab6b652a1006a632c5cbfa98c04ff68970d3) Thanks [@jeradrutnam](https://github.com/jeradrutnam)! - Add new illustration to empty projects state and improve icons story

## 1.0.0

### Major Changes

- [#526](https://github.com/wso2/oxygen-ui/pull/526) [`ced895f`](https://github.com/wso2/oxygen-ui/commit/ced895fa713e0b3b14db608a5235b43d222dd080) Thanks [@jeradrutnam](https://github.com/jeradrutnam)! - Choreo Oxygen UI v1.0.0

## 0.27.3

### Patch Changes

- [#721](https://github.com/wso2/oxygen-ui/pull/721) [`b88ea94`](https://github.com/wso2/oxygen-ui/commit/b88ea9486cdafa4e96a22f0567f044aaaf035972) Thanks [@jeradrutnam](https://github.com/jeradrutnam)! - Migrate to storybook v11

## 0.27.2

### Patch Changes

- [#719](https://github.com/wso2/oxygen-ui/pull/719) [`bddcf18`](https://github.com/wso2/oxygen-ui/commit/bddcf185d197031e2e290c904414b90802f7483d) Thanks [@aruniw](https://github.com/aruniw)! - Reduce the docs favicon file size from 432 KB to 15 KB by keeping only the 16, 32 and 48 px sizes

## 0.27.1

### Patch Changes

- [#717](https://github.com/wso2/oxygen-ui/pull/717) [`c2719b8`](https://github.com/wso2/oxygen-ui/commit/c2719b85b7a3690deab1362544fc39809171ac4e) Thanks [@aruniw](https://github.com/aruniw)! - Update the docs favicon with light and dark theme versions and add a Favicon usage guide + Use "Cookie Settings" casing in Footer examples

## 0.27.0

### Minor Changes

- [#712](https://github.com/wso2/oxygen-ui/pull/712) [`f209097`](https://github.com/wso2/oxygen-ui/commit/f209097768c6f48fa4f28b057c57f4a3014d62ef) Thanks [@jeradrutnam](https://github.com/jeradrutnam)! - Add StatusIllustration component + Gradient Button Style + Style tweaks to TrialBadge and some fixes to AppSwitcher

## 0.26.0

### Minor Changes

- [#707](https://github.com/wso2/oxygen-ui/pull/707) [`0732f84`](https://github.com/wso2/oxygen-ui/commit/0732f845c58e5a561aea51fc5faa69261b747399) Thanks [@jeradrutnam](https://github.com/jeradrutnam)! - Change WSO2 to Choreo Labs + New PageLoader Component

## 0.25.0

### Minor Changes

- [#701](https://github.com/wso2/oxygen-ui/pull/701) [`7a62a8c`](https://github.com/wso2/oxygen-ui/commit/7a62a8c774cd2018cfc25997b1fa2f71ddb978a5) Thanks [@jeradrutnam](https://github.com/jeradrutnam)! - Add `HeaderBreadcrumbs`

## 0.24.0

### Minor Changes

- [#699](https://github.com/wso2/oxygen-ui/pull/699) [`5ec7735`](https://github.com/wso2/oxygen-ui/commit/5ec7735459a01d8505571278b783470a8b59e080) Thanks [@Induwara04](https://github.com/Induwara04)! - Add a `footer` prop to `PageContent` that places a footer at the bottom of a short page and after the content of a long one, and a `plain` variant for `Footer` with no bar and an inset divider that lines up with the divider above `Sidebar.CollapseToggle`.

## 0.23.1

## 0.23.0

## 0.22.0

## 0.21.0

## 0.20.0

## 0.19.0

### Minor Changes

- [#664](https://github.com/wso2/oxygen-ui/pull/664) [`db8beb9`](https://github.com/wso2/oxygen-ui/commit/db8beb91b6178bcaca2702a0f2618a3d347dd0ec) Thanks [@Induwara04](https://github.com/Induwara04)! - Add `ListingCard`, a card for items in a listing, such as projects, with an icon badge, title, description and a relative last updated time (`updatedTime`, with an optional `updatedTooltip`). The whole card can be made clickable with `onClick` or `href`, an optional delete button (`onDelete` / `actions`) appears on hover, long text is truncated with a tooltip, and `selected` highlights the card.

- [#670](https://github.com/wso2/oxygen-ui/pull/670) [`228b814`](https://github.com/wso2/oxygen-ui/commit/228b814aa96ac26fc73240efba6949133a78ad8f) Thanks [@SandaminiM](https://github.com/SandaminiM)! - Add an optional `labelPlacement="top"` prop to `TextField`. Without it, `TextField` is MUI's TextField with its floating label, so existing fields are unchanged. `labelPlacement="top"` draws a static label above the field, colours it on focus, names select fields through it, and keeps an empty helper line on fields that set `error` so the form does not shift when an error appears. A new `optional` prop appends "(Optional)" to the label in either placement. `TextField` and `TextFieldProps` are now exported by Oxygen UI itself instead of being re-exported from MUI.

## 0.18.0

### Minor Changes

- [#632](https://github.com/wso2/oxygen-ui/pull/632) [`4e3991d`](https://github.com/wso2/oxygen-ui/commit/4e3991debde6015533455ae4c280df76910a4666) Thanks [@Induwara04](https://github.com/Induwara04)! - Add `TrialBadge`, a pill showing the days left in a free trial with a progress ring. It changes color as the trial runs out (`active`, `ending-soon`, `critical`, `expired`) and turns its second line into an "Upgrade now" link (`onUpgrade` / `upgradeHref`) in the last days and after expiry. Pass `usage` to show an optional hover panel with titled sections of resources (`count/limit`), progress bars colored by the share of the limit used, and an upgrade button.

## 0.17.0

## 0.16.0

## 0.15.0

### Minor Changes

- [#627](https://github.com/wso2/oxygen-ui/pull/627) [`dc04d64`](https://github.com/wso2/oxygen-ui/commit/dc04d64dd3679b2edbccc353297d51209c7fb634) Thanks [@aruniw](https://github.com/aruniw)! - Let product consoles drive `AppSwitcher` from shared data: `currentAppId` marks the app the user is in (same-tab navigation, `aria-current`, closes the popover), `AppSwitcher.Section` takes `apps` and both `Section` and `Footer` take `loading`, apps with no URL render disabled with a "Coming soon" tooltip (localisable via `unavailableLabel`), cards take `busy`, and only `http:`, `https:` and relative URLs are used as card links.

## 0.14.0

### Minor Changes

- [#623](https://github.com/wso2/oxygen-ui/pull/623) [`1350b42`](https://github.com/wso2/oxygen-ui/commit/1350b42eba709dfef73f93f4d3f0153bbafd31af) Thanks [@aruniw](https://github.com/aruniw)! - Add appswitcher component

## 0.13.2

## 0.13.1

### Patch Changes

- [#570](https://github.com/wso2/oxygen-ui/pull/570) [`47e1c43`](https://github.com/wso2/oxygen-ui/commit/47e1c438ce4f7b1a81417d7f69eac7e7f147349f) Thanks [@jeradrutnam](https://github.com/jeradrutnam)! - Improve AppBreadcrumbs and Header components

## 0.13.0

## 0.12.1

## 0.12.0

### Minor Changes

- [#532](https://github.com/wso2/oxygen-ui/pull/532) [`4f6b5c1`](https://github.com/wso2/oxygen-ui/commit/4f6b5c18c7c3e283b24d3bfba3a2e0c003c9e816) Thanks [@jeradrutnam](https://github.com/jeradrutnam)! - Add AppBreadcrumbs component + Improve ColorSchemeSVG component

## 0.11.0

### Minor Changes

- [#530](https://github.com/wso2/oxygen-ui/pull/530) [`8eca27e`](https://github.com/wso2/oxygen-ui/commit/8eca27e1a46518183ed1d5332f63ffa89d1954f8) Thanks [@jeradrutnam](https://github.com/jeradrutnam)! - Add AppBreadcrumbs component + Improve ColorSchemeSVG component

## 0.10.1

### Patch Changes

- [#527](https://github.com/wso2/oxygen-ui/pull/527) [`c26bdd3`](https://github.com/wso2/oxygen-ui/commit/c26bdd3b9bd66599532bd34cdb91c64e7670b438) Thanks [@jeradrutnam](https://github.com/jeradrutnam)! - Expose `useSidebar` hook

## 0.10.0

### Minor Changes

- [#524](https://github.com/wso2/oxygen-ui/pull/524) [`9c3f869`](https://github.com/wso2/oxygen-ui/commit/9c3f869210781da6642635d6aa25b36bc2923d7a) Thanks [@jeradrutnam](https://github.com/jeradrutnam)! - Add new ColorSchemeSVG component + Runtime Theme Support and Improve stability

## 0.9.1

### Patch Changes

- [#519](https://github.com/wso2/oxygen-ui/pull/519) [`c9657e6`](https://github.com/wso2/oxygen-ui/commit/c9657e644fb393780095d7faf658b8c1d213a4dc) Thanks [@sm1990](https://github.com/sm1990)! - Update GitLab, Bitbucket, and MCP icons, improve custom icon rendering, and update the Icons story showcase

## 0.9.0

### Minor Changes

- [#517](https://github.com/wso2/oxygen-ui/pull/517) [`bc942c3`](https://github.com/wso2/oxygen-ui/commit/bc942c316e3d64020a1cab47145ee410961b8367) Thanks [@sm1990](https://github.com/sm1990)! - Add GitLab, Bitbucket, MCP, and DevPortal icons and showcase them in the Icons story

## 0.8.3

### Patch Changes

- [#508](https://github.com/wso2/oxygen-ui/pull/508) [`3e66854`](https://github.com/wso2/oxygen-ui/commit/3e668545e59f693b4d9309f47981c4d6ba2741fc) Thanks [@jeradrutnam](https://github.com/jeradrutnam)! - Fix dropdown menu background issue and WSO2 logo icon

- [#511](https://github.com/wso2/oxygen-ui/pull/511) [`b5dde05`](https://github.com/wso2/oxygen-ui/commit/b5dde05753e24416224ba552bd1b4b7ea2243dd6) Thanks [@brionmario](https://github.com/brionmario)! - Allow `ReactNode` in `ListingTableCellIcon` + Add `Lambda` Icon

## 0.8.2

### Patch Changes

- [#505](https://github.com/wso2/oxygen-ui/pull/505) [`fe53cc2`](https://github.com/wso2/oxygen-ui/commit/fe53cc27dbef8229d50cc13a4c0a1b72bd4a4260) Thanks [@jeradrutnam](https://github.com/jeradrutnam)! - Fix some issue in ListingTable and AppShell sidebar

## 0.8.1

### Patch Changes

- [#503](https://github.com/wso2/oxygen-ui/pull/503) [`bf30d76`](https://github.com/wso2/oxygen-ui/commit/bf30d76c71c3863fd639564f3cdfde3bcda4e3ec) Thanks [@jeradrutnam](https://github.com/jeradrutnam)! - Fix content area not scrollable in AppShell + Update new logo

## 0.8.0

### Minor Changes

- [#498](https://github.com/wso2/oxygen-ui/pull/498) [`ec00d58`](https://github.com/wso2/oxygen-ui/commit/ec00d585b6bf25a647c9132fc70585ef510b4779) Thanks [@jeradrutnam](https://github.com/jeradrutnam)! - Add DataGrid support to the ListingTable composite component

## 0.7.0

### Minor Changes

- [#496](https://github.com/wso2/oxygen-ui/pull/496) [`cc45d6f`](https://github.com/wso2/oxygen-ui/commit/cc45d6fb0231e36d22a5323b7c7602534995df92) Thanks [@jeradrutnam](https://github.com/jeradrutnam)! - Improve AppShell along with some stability fixes

## 0.6.0

### Minor Changes

- [#493](https://github.com/wso2/oxygen-ui/pull/493) [`6f64455`](https://github.com/wso2/oxygen-ui/commit/6f64455e66a6d20dd0b1251eb3c853703ef292c2) Thanks [@jeradrutnam](https://github.com/jeradrutnam)! - Changed default header font sizes

## 0.5.0

### Minor Changes

- [#488](https://github.com/wso2/oxygen-ui/pull/488) [`3de0d68`](https://github.com/wso2/oxygen-ui/commit/3de0d68dfec0966ead144e340ca1d8750929eb52) Thanks [@jeradrutnam](https://github.com/jeradrutnam)! - Update Footer and UserMenu components to be composable

## 0.4.0

### Minor Changes

- [#480](https://github.com/wso2/oxygen-ui/pull/480) [`aa1f153`](https://github.com/wso2/oxygen-ui/commit/aa1f153969def9330967ba0822f829c11dd45baa) Thanks [@jeradrutnam](https://github.com/jeradrutnam)! - Bump package versioning

## 0.3.0

### Minor Changes

- [#465](https://github.com/wso2/oxygen-ui/pull/465) [`56a3aaa`](https://github.com/wso2/oxygen-ui/commit/56a3aaa7f41c70bffa35a75a6c8a505bf169a298) Thanks [@jeradrutnam](https://github.com/jeradrutnam)! - Stabilization fixes along with updates to sample app

## 0.2.1

### Patch Changes

- [#463](https://github.com/wso2/oxygen-ui/pull/463) [`9d7537e`](https://github.com/wso2/oxygen-ui/commit/9d7537eb7c1813646cc9c4f95aeda0c538ec9b6c) Thanks [@jeradrutnam](https://github.com/jeradrutnam)! - Made some fixes to charting package and bundle direct dependency packages

## 0.2.0

### Minor Changes

- [#438](https://github.com/wso2/oxygen-ui/pull/438) [`1a35f32`](https://github.com/wso2/oxygen-ui/commit/1a35f32d52092a7e230ed101b592dc2931be6076) Thanks [@dileepapeiris](https://github.com/dileepapeiris)! - Add initial release of oxygen-ui-charts-react, a reusable chart library built on top of Recharts.

## 0.1.0

### Minor Changes

- [#447](https://github.com/wso2/oxygen-ui/pull/447) [`9d18257`](https://github.com/wso2/oxygen-ui/commit/9d1825741bc2e733181d45b1ecd7a87f3d4d3138) Thanks [@brionmario](https://github.com/brionmario)! - 🎉 Initial stable release v0.1.0

## 0.0.1-alpha.12

### Patch Changes

- [#410](https://github.com/wso2/oxygen-ui/pull/410) [`466468a`](https://github.com/wso2/oxygen-ui/commit/466468ab3149602355faaffb85a519e79a388b08) Thanks [@jeradrutnam](https://github.com/jeradrutnam)! - Add new components/themes/animations and stories along with some refactoring and improvements + fixes

## 0.0.1-alpha.10

### Patch Changes

- [#406](https://github.com/wso2/oxygen-ui/pull/406) [`bfdfe7b`](https://github.com/wso2/oxygen-ui/commit/bfdfe7b7f4cae00730ac2b0308d492f8e5db67ea) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Bump react versions

## 0.0.1-alpha.9

### Patch Changes

- [#404](https://github.com/wso2/oxygen-ui/pull/404) [`5410eb5`](https://github.com/wso2/oxygen-ui/commit/5410eb57b84c4d38985e2e641dbfa6b3d4d5d0a2) Thanks [@brionmario](https://github.com/brionmario)! - Trigger release

## 0.0.1-alpha.8

### Patch Changes

- [#402](https://github.com/wso2/oxygen-ui/pull/402) [`ccc48f9`](https://github.com/wso2/oxygen-ui/commit/ccc48f9dedd3661e5fe559d0359258c33e971a55) Thanks [@brionmario](https://github.com/brionmario)! - Trigger `@wso2/oxygen-ui-icons-react` release

## 0.0.1-alpha.7

### Patch Changes

- [#400](https://github.com/wso2/oxygen-ui/pull/400) [`88627d6`](https://github.com/wso2/oxygen-ui/commit/88627d6d3c4525562ae2f57509b22fe2ba8e13d7) Thanks [@brionmario](https://github.com/brionmario)! - Bump depedencies

## 0.0.1-alpha.5

### Patch Changes

- [#396](https://github.com/wso2/oxygen-ui/pull/396) [`48e28c0`](https://github.com/wso2/oxygen-ui/commit/48e28c0f1909941e61671337816081826c934d15) Thanks [@jeradrutnam](https://github.com/jeradrutnam)! - Change all the dependencies to october releases

## 0.0.1-alpha.4

### Patch Changes

- [#394](https://github.com/wso2/oxygen-ui/pull/394) [`1b3b937`](https://github.com/wso2/oxygen-ui/commit/1b3b937f49295d33e4a6c6bc50113ccda9cd53ee) Thanks [@jeradrutnam](https://github.com/jeradrutnam)! - Fix some default theme styling issues

## 0.0.1-alpha.1

### Patch Changes

- [#387](https://github.com/wso2/oxygen-ui/pull/387) [`e4653fc`](https://github.com/wso2/oxygen-ui/commit/e4653fc16654724aa2f053ad823a6500e8d04d9c) Thanks [@jeradrutnam](https://github.com/jeradrutnam)! - Fix broken library due to font load issue

## 0.0.1-alpha.0

### Patch Changes

- [#369](https://github.com/wso2/oxygen-ui/pull/369) [`58ac42d`](https://github.com/wso2/oxygen-ui/commit/58ac42d87f35f9cc7b6b8638c0a38a4b4a60f2ff) Thanks [@brionmario](https://github.com/brionmario)! - 🎉 Initial pre-release
