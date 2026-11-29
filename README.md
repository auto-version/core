# automation-core

Shared automation logic and version management.

## Configuration

The example configuration lives in `docs/autoversion.yml` and is typed in
`src/types/config`.

```yaml
version:
  template: "{major}.{minor}.{patch}"
  label:
    type:
      major: major
      minor: minor
      patch: patch
    template: "version:{type}"

policies:
  sources:
    - closed_issue_label
    - closed_pr_label
  allow_no_version_change: false
  accumulate_changes: false

publish:
  target: default
  strategy: TAG
  label:
    type:
      release: stable
      prerelease: candidate
    template: "publish:{type}"
  release:
    template: "v{version}"
  prerelease:
    identifier: rc
    template: "{version}-{rcid}.{rccod}"
```

Notes on the types:

- `label.type` is a **map** from category to label text (for example
  `{ major: major, release: stable }`), not a single value.
- `policies.sources` only accepts `closed_issue_label` and `closed_pr_label`.
- `publish.strategy` uses upper-case values: `TAG`, `MAJOR`, `MINOR`, `PATCH`.
- `release` and `prerelease` live at the **same level** inside `publish`.
- `prerelease.template` uses `{version}`, `{rcid}` and `{rccod}`.

Configuration is loaded with `loadConfig({ path })` from `src/config/loader.ts`.

## Version formats

- `version.template` describes the generated **version**.
- `publish.release.template` describes the stable release **tag**.
- `label.template` describes the input pattern for labels on issues and PRs.
- `publish.prerelease.template` describes prerelease tags.

## Scripts

| Command             | Description                             |
| ------------------- | --------------------------------------- |
| `pnpm test`         | Run tests once (Vitest)                 |
| `pnpm test:watch`   | Run tests in watch mode                 |
| `pnpm typecheck`    | Type-check with TypeScript              |
| `pnpm format`       | Format code with Biome                  |
| `pnpm format:check` | Check formatting without writing        |
| `pnpm lint`         | Run the Biome linter                    |
| `pnpm lint:fix`     | Run the linter and apply fixes          |
| `pnpm check`        | Biome: format + lint + organize imports |
| `pnpm check:fix`    | `check` applying fixes                  |
| `pnpm build`        | Build `dist/` with tsup                 |
| `pnpm dev`          | Watch build                             |

## Continuous integration

- `.github/workflows/lint.yml` runs Biome with automatic fixes and commits
  any changes back to the branch.
- `.github/workflows/typecheck.yml` blocks PRs with TypeScript errors.
