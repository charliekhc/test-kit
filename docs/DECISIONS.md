# Decisions log

<!-- Committed. Newest at the top. One entry per decision. A settled decision is reopened only by the owner. -->

## 2026-12-10 — Delivery checks for milestone 1
- **Decision:** Add GitHub Actions CI and development-only TypeScript and ESLint tooling to PR 1; reserve the CLI invocation check for milestone 2. The JavaScript file is the production artifact, so the build check validates its syntax without generating a bundle.
- **Why:** The owner approved minimal delivery checks in PR 1 while retaining the three milestones. Node alone does not provide strict static type checking or linting. The test exercises the secret scanner, not the CLI invocation.
- **Alternatives rejected:** Deferring CI would leave the delivery gate unmet; runtime dependencies and bundling are unnecessary.
- **Scope / affects:** CI, development checks, UNI-01, UNI-06, UNI-07, UNI-13, UNI-14.
- **Versions:** TypeScript 5.9.3, ESLint 10.16.0, Node.js 24.12.0 CI container (pinned digest); transitive dependencies pinned by lockfile.
- **Dependency assessment:** Both tools are development-only, maintained and available from npm; TypeScript is Apache-2.0 (about 23.6 MB unpacked), ESLint is MIT (about 3.0 MB unpacked). There were no existing equivalents. The lockfile records resolved packages and integrity hashes; `npm audit` found no vulnerabilities. Their size is accepted to provide the required static checks.
- **Exception to a rule?** No.
- **Decided by:** Builder with owner approval.

## 2026-12-10 — Start milestone 1
- **Decision:** Open the first milestone PR for the fixed greeting CLI.
- **Why:** The owner approved resuming from the reconstructed state and opening this PR.
- **Alternatives rejected:** None.
- **Scope / affects:** Milestone 1; `hello.js`.
- **Versions:** None.
- **Exception to a rule?** No.
- **Decided by:** Owner.

