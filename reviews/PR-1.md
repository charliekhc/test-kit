# Review — PR #1

## Round 1 — 2026-12-10 · scope: slice
- **Code review:** base (merge base) ff51e7508f33954c4e7d3fd2ac423ee267afc24c · head bcd26f0e839e071397e280bb0b39bfa599d203a3 · head re-checked at end: yes
- **Spec:** docs/specs/2026-12-10-hello-cli-design.md · version 1.0
- **Model used:** Codex (exact model not exposed) · **Switch model next step?** No — standard tier suffices for these fixes.

### Findings

### [P1] Strict type checking omits the new scanner
- Category: guardrail mismatch
- Rule: UNI-01
- Evidence: package.json:4 checks only hello.js; scripts/secret-scan.cjs:8-12 and scripts/secret-scan.test.cjs contain additional JavaScript outside that check.
- Failure scenario: a type error in the CI secret scanner or its tests passes the required strict typecheck, potentially disabling or compromising a delivery check.
- Why it matters: strict typing must cover the new project code, not only the CLI.
- Required correction: include the scanner and its tests in strict type checking, addressing reported errors without unjustified escape hatches.
- Owner: builder
- Verification: run the revised strict typecheck and demonstrate it covers the new JavaScript files.
- Status: open

### [P1] A failing CI check does not block merging to main
- Category: guardrail mismatch
- Rule: UNI-13
- Evidence: GitHub branch protection API for main returned HTTP 404, “Branch not protected”; PR self-check UNI-13 acknowledges no branch protection; .github/workflows/ci.yml:1-23 defines checks but no enforcement.
- Failure scenario: a PR with a failing check can still be merged to main.
- Why it matters: the required delivery gate is advisory rather than enforced.
- Required correction: configure an effective required passing CI check on main, or establish and demonstrate another enforceable merge gate that satisfies UNI-13.
- Owner: owner / infrastructure
- Verification: inspect the effective protection or ruleset and confirm that a failing required check blocks a merge.
- Status: open

### Self-check audit
Applicability determined from the diff and scope: UNI-01, 03, 05, 06, 07, 09, 11, 12, 13, 14 and PROJECT §9 direct execution, fixed greeting and scope. UNI-02 is not applicable to the spec-mandated literal greeting; UNI-04 has no defined module boundaries; UNI-08, 10, 15–19 concern absent capabilities. UNI-16: CI changes do not deploy the CLI or alter deployment, domains, environment variables or auth. No additional active pack applies.

| Rule | Builder said | Reviewer found / evidence |
|---|---|---|
| UNI-01 | Pass | Fail: strict check covers hello.js only; package.json:4 and scanner scripts. |
| UNI-03 | Pass | No CLI input; scanner reads tracked local files. |
| UNI-05 | Pass | Reviewed diff and lint passed. |
| UNI-06 | Pass | Decisions log records need, alternatives, maintenance, size and licences; npm audit passed. |
| UNI-07 | Pass | Secret scan passed; no secret found in reviewed changes. |
| UNI-09 | Pass | CLI emits fixed output; scanner reports paths and line numbers. |
| UNI-11 | Pass | GitHub/npm use recorded in self-check and decisions; no additional external service observed. |
| UNI-12 | Pass | Changes are within project. |
| UNI-13 | Pass | Fail: no enforced required check; see finding. |
| UNI-14 | Pass | Exact dev dependency versions, lockfile and container digest in diff. |
| PROJECT §9 | Pass | Direct invocation produced exact stdout and status 0; scope matches milestone 1. |

### Verification performed
- Fetched origin; inspected merge-base-to-head diff, commit list, decisions, spec, handoff, universal guardrails and PR self-check. No PR-specific plan found.
- Detached checkout at exact head; `git diff --check origin/main...HEAD` passed.
- `npm ci`, `npm run typecheck`, `npm run lint`, `npm test` (2 tests), `npm run build`, `npm run audit` (0 vulnerabilities), and `npm run secret-scan` passed.
- Spawned CLI with Node; exact stdout `hello\n`, empty stderr and exit 0 verified.
- Host reports two successful checks; final head remained unchanged and checkout had no tracked changes.
- Branch protection API reported main unprotected.

### Residual risks and test gaps
- Automated CLI invocation is expressly reserved for milestone 2; no cross-platform execution tested in this review.
- A passing pattern-based secret scan does not prove absence of every possible secret.

### Required before merge
- Resolve both P1 findings above.

### Deferred conditions
- None.

### Optional improvements
- None.

**Verdict: Revision required**
