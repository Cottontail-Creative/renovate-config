# Cottontail Renovate config

Shared dependency-update policy for Cottontail Creative repositories. Install or enable Renovate for the consuming repository, then commit this exact `renovate.json` at its root:

```json
{
  "$schema": "https://docs.renovatebot.com/renovate-schema.json",
  "extends": ["github>Cottontail-Creative/renovate-config"]
}
```

Renovate resolves `default.json` from this public repository's default branch. Preset changes take effect on the next Renovate run; consumers do not pin a preset tag.

## Policy

- Updates are scheduled before 6 a.m. Monday in `America/Denver`. The bot must run during that window; this setting does not schedule the bot itself.
- Non-major updates share one PR and automerge after checks pass. Kit minor and patch updates are separate PRs, as required by the kit policy, with the same automerge behavior.
- Major updates wait for approval in the Dependency Dashboard before Renovate opens a PR, then require a human merge. This includes both kits and reusable CI workflows.
- The dashboard is explicitly enabled with `dependencyDashboard: { "enabled": true }`, the current schema equivalent of the former boolean setting. At most three ordinary PRs are open concurrently, and two are created per hour.
- Lockfile maintenance is enabled before 6 a.m. on the first day of each month, keeping npm/pnpm and Composer lockfiles fresh without a weekly maintenance batch.
- Vulnerability alerts carry the `security` label, bypass the weekly window, and never automerge. Renovate must have access to the platform's vulnerability alerts.

`platformAutomerge: false` makes Renovate perform the merge after checking CI instead of delegating to GitHub auto-merge. Private repositories on GitHub Free cannot rely on branch protection to require status checks. Every consuming repository must actually run its build and tests on Renovate PRs; this preset does not create CI checks. Do not disable Renovate's status-check verification.

## Shared dependencies

The kits use stable dependency names in package rules because their Git datasources have different package names. For npm, use a semver Git reference so Renovate can track releases:

```json
"@cottontail/astro-kit": "github:Cottontail-Creative/astro-kit#semver:^0.1.0"
```

For Composer, name the VCS repository so Renovate associates the Git source with the dependency:

```json
{
  "repositories": [
    {
      "type": "vcs",
      "name": "cottontail/statamic-kit",
      "url": "https://github.com/Cottontail-Creative/statamic-kit"
    }
  ],
  "require": {
    "cottontail/statamic-kit": "^0.1.0"
  }
}
```

Pin reusable workflows to an exact release tag. Renovate's GitHub Actions manager bumps it using the same minor/patch automerge and major review rules:

```yaml
jobs:
  ci:
    uses: Cottontail-Creative/ci/.github/workflows/astro.yml@v0.1.0
```

Statamic consumers use `statamic.yml` at the same exact tag. There is no floating `v0` reference.

## Validation and maintenance

Use Node 24 from `.nvmrc`:

```sh
nvm use
npm ci
npm run validate
```

The `Validate preset` workflow runs these checks on pushes to `main`, every pull request, and manual dispatch. It parses every `*.json` recursively (excluding `.git` and `node_modules`), then validates `default.json` in strict mode. Actions are pinned to commit SHAs, and the workflow has read-only contents permission.

The validator is an exact `renovate` devDependency in `package.json`, with transitive dependencies recorded in `package-lock.json`. This gives Renovate's native npm manager a version to update and keeps local and CI installs consistent. This repository's `renovate.json` extends the published preset to maintain its own dependencies; tooling configuration is not part of `default.json`. No package is published (`private: true`).

The explicit filename checks the shared preset; `--no-global` validates repository-level configuration, and `--strict` also rejects needed config migrations. See [Renovate's validation documentation](https://docs.renovatebot.com/config-validation/) and [configuration options](https://docs.renovatebot.com/configuration-options/).

No application environment variables or secrets are required. See [RELEASING.md](RELEASING.md) for publishing changes.
