# Publishing the preset

This preset is consumed from the default branch, without tags or a package registry. Pushing a change to `main` publishes it for the next Renovate run in every consumer. The changelog version is a record of the policy revision, not a pinned consumer version.

1. Read the proposed policy diff and update `CHANGELOG.md` under `Unreleased`. Follow strict semantic versioning: a change requiring consumers to change their code is a major revision. The initial revision is planned as `0.1.0`.
2. Run `nvm use`, then `npx --yes --package renovate -- renovate-config-validator --strict --no-global default.json`. Require exit code zero without validation warnings. Review kit minor/patch, major, CI-tag, and vulnerability-alert rules when changing rule order or matchers.
3. Exercise policy changes against the consumer templates' CI before publishing. Check that both templates still extend this preset and call CI at an exact release tag. Schema validation alone does not prove live update extraction or merge behavior.
4. When publishing the initial revision, move the planned `0.1.0` entry out of `Unreleased` into a dated `0.1.0` section; retain an empty `Unreleased` section for future changes.
5. Commit the reviewed files on `main` and push to `origin main`. Do not create or move tags for this preset. Do not publish while any required validation is failing.
6. Inspect the next consumer Renovate run and its Dependency Dashboard. Confirm non-major PRs wait for green checks, majors require approval, and security PRs remain manual. Fix mistakes with a new commit and repeat validation.

During the orchestrated initial build, the orchestrator owns commits and pushes. This document supplies the same procedure for Aidan to maintain the preset afterwards.
