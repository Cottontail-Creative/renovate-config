# Changelog

## Unreleased

### Added

- CI validation on pushes to `main`, pull requests, and manual dispatch, using Node from `.nvmrc` and SHA-pinned actions with read-only contents permission.
- Recursive JSON parsing and strict shared-preset validation with an exact Renovate devDependency and lockfile, tracked by the repository's own Renovate configuration.

## 0.1.0 - 2026-12-20

### Added

- Shared default-branch preset with weekly grouped non-major updates, green-check automerge through Renovate, and dashboard approval for majors.
- Explicit kit and exact-tag reusable CI update policies.
- Monthly lockfile maintenance, PR limits, and manually reviewed security updates outside the weekly window.
- Consumer setup, validation, and publishing instructions.
