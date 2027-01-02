# Changelog

Sections: Added / Changed / Fixed / Removed. Breaking changes are marked. Versions follow semver; in 0.x a minor bump
is breaking and a patch is not.

## Unreleased

### Fixed

- `ConfirmDialog`: in Safari on a Mac every second Tab lost the focus, and Tab alone often reached only the cancel button.
  Tab and Shift+Tab now go through every control of the dialog in every browser (#28).

## 0.2.2 (2027-01-02)

### Changed

- `--ceu-create`, the green of buttons that create something new, is green-600 in light and dark instead of the host's brighter
  green-500: the same tone as in the "Dienstplan" app, and white text reaches 3.2:1 on it instead of 2.2:1.

## 0.2.1 (2027-01-01)

### Fixed

- `PageFrame`: with `mode="sidebar"` and no entries in `nav` (a first setup, a message) an empty navigation card stood
  beside the page, and on a phone a menu button that opened nothing. Both are gone, and the page is centred like `card`.

## 0.2.0 (2027-01-01)

The design moves to the one of the Infoscreen Designer (#5).

### Added

- `SettingsCard` (one topic of a settings page), `FilterBar` (joined filter buttons with counts, type `FilterOption`)
  and `MoreMenu` (the rarer actions of an entry behind a "…" button); the icons `more` and `chevronLeft`.
- Tokens `--ceu-workspace` (the ground behind the cards), `--ceu-edge` (the edge of buttons, fields and cards),
  `--ceu-accent-strong`, `--ceu-accent-fill`, `--ceu-accent-icon`, `--ceu-danger-text`, `--ceu-shadow` and
  `--ceu-shadow-card-hover`.
- `SECURITY.md`: how to report a vulnerability (#11).

### Changed

- **Breaking:** `PageFrame`: on a phone the navigation is a button that opens the links, no longer a `<select>`. The
  event `navigate` is gone; the entries are links on every width. A consumer that handled it can drop the handler.
- `PageFrame`: the page and the navigation are cards on a grey ground and fill the height of the window; the sidebar
  stays in view while the page scrolls.
- `Pill`: a pale fill instead of a dot and a frame; a long text wraps.
- `LinkCard`, `PageHeader`: larger titles, card shadow, the icon in the accent colour.
- The green of `ceu-btn--create` is the one of ChurchTools, no longer darkened. Reason: "create" should look the same as
  on ChurchTools' own pages and in the Infoscreen Designer; the darker green looked foreign next to them. The price is a
  weaker contrast of the white text, the same as in ChurchTools: 2.2:1 instead of 5.1:1, in dark mode 3.2:1 instead of
  6.9:1 (WCAG AA asks for 4.5:1).
- Buttons, fields and cards have a stronger edge, so that white buttons look like buttons (#4).
- The repository moved: install from `github:wirsindcgks/ct-extension-utils` (#14).

### Fixed

- Dark mode: cards, fields and dialogs stayed white with light text on them, and warning and error notices stayed
  light. They have a dark ground now, and checkboxes and scrollbars follow (#6).
- Red text on white and the text on a primary button in dark mode were too weak (3.8:1); both reach 4.5:1 now,
  the red also while the pointer is on a delete button.
- Icons on the pale accent ground were too weak in dark mode (2.8:1); they reach 4.3:1 now.
- For contributors: the privacy hook finds the block list in a git worktree and accepts an empty one (#12, #17).
- Development dependency `cross-spawn` (GHSA-ghv9-86vm-4v8m); nothing changes for a consumer.

## 0.1.0 (2026-11-16)

### Added

- Source-only package with the entries `ct-extension-utils` (`.`) and `ct-extension-utils/theme.css`; peer
  dependencies `vue` and `@mdi/js`; CI and the pre-commit privacy check.
- The design system: `Banner`, `ChoiceCard`, `ConfirmDialog`, `Field`, `Icon`, `LinkCard`, `PageFrame`,
  `PageHeader`, `PersonPicker` (with the type `PersonOption`), `Pill`, `SecretField`, `StatusLine`, `Toggle`,
  `useConfirm`, `isolate` (wraps a text in a first-strong isolate for plain-text dialog texts), and the theme
  `theme.css`. Design-system classes and tokens are prefixed `ceu-` / `--ceu-*`, the root
  class is `.ceu`.
- `ct-extension-utils/guards` (Node only, not part of the browser entry): `hostClassViolations(dir)` and
  `motionViolations(dir)` scan the `.vue` and `.css` files of a consumer for host-stylesheet class clashes and for
  transitions or animations that bypass `--ceu-transition`; `HOST_UTILITIES` is the list of clashing names.
- README: the consumer setup (`optimizeDeps.exclude` for Vite's dev server, `server.deps.inline` for Vitest).
- Tests that keep the library closed (`vue` and `@mdi/js` only) and the theme rules in place.

### Removed

- The earlier Vuetify-based `components/`, `composables/`, `styles/` and `types/` directories.
