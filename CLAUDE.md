# ct-extension-utils

The Vue design system for ChurchTools extensions: components, composables and one theme stylesheet. The package ships
its source; there is no build.

## Project settings

- Issue tracker: GitHub issues
- Merge mode: pull request
- Pushing: only when the owner says so
- CI: GitHub Actions
- Review gates: security, test
- Security policy: SECURITY.md
- Protection: branches, tags

## Project rules

- Setup, versioning and releases: [CONTRIBUTING.md](CONTRIBUTING.md). Its rules on non-breaking and generic changes
  hold for every change.
- What belongs in this library and what doesn't: "Boundary" in [README.md](README.md).
- No i18n inside the library: texts come from the caller as props.
- `npm run check` runs lint, type check, unit tests and the tests of the privacy check.
- Run `git config core.hooksPath .githooks` once per clone. Never print a term from the private block list, and never
  bypass the hook with `--no-verify` without the owner's word.
- In a worktree the hook does not find the block list and passes without checking. Set `CT_PRIVATE_TERMS` to the
  absolute path of the list before committing there; the hint "no block list found" means nothing was checked.
- Release tags are named `vX.Y.Z` and are never moved or deleted.
