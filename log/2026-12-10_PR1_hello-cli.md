# PR 1 — feat: add fixed greeting CLI

- **Merged:** 2026-12-10 at 12:56:04 UTC · **Merge commit:** `accb39f94ee2f80f04b9e05f14068d62f532dd60` · **Branch:** `feat/hello-cli`
- **Gate breaches:** None.
- **Approval receipt:** `reviews/PR-1.receipt` at `594fd881e7378c4d7b93d38fb6991528bc9496d7`. It records approval at 12:40:15 UTC for final head `c3ee52424a1c547690b04e8f8b568f80aaefeec2` and review blob `13bce37d711b6b3362534b3dc0bec3a0a51b32df`, archived in `00a7944758b49444d41c5a685584e3aaec342e7e`.
- **Merge evidence:** GitHub CLI reported PR #1 as merged. The merge commit is reachable from fetched `origin/main`.
- **Drafted by:** Codex (exact model unspecified) · **Final verdict:** Approved (round 2).
- **Spec:** `docs/specs/2026-12-10-hello-cli-design.md` · **Plan:** None · **Milestone:** 1, add the CLI.

## What changed

Running `node hello.js` prints `hello` followed by a newline and exits with status 0. PR #1 also added delivery checks for type checking, linting, testing, syntax validation, dependency auditing, and secret scanning. The reviewer verified the CLI behavior, successful CI, and required checks on `main`.

## Why

Milestone 1 establishes the fixed greeting CLI and its delivery checks. The spec assigns the automated CLI invocation check to milestone 2.

## Review rounds

- R1: Revision required.
  - [P1] Strict type checking omitted the scanner. The type check now includes the scanner and its tests, using pinned Node.js type declarations.
  - [P1] Failing CI did not block merging to `main`. Branch protection now requires the `checks` status, an up-to-date branch, and administrator enforcement.
- R2: Approved. The reviewer verified both fixes at the final PR head.

## Deferred conditions

None.

## Decisions worth keeping

The merged `docs/DECISIONS.md` records the milestone 1 scope, the delivery tooling and dependency assessments, and the decision to reserve the automated CLI invocation check for milestone 2.

## Follow-ups

- Milestone 2 adds an automated check for exact CLI stdout and exit status.
- Record the verified `main` branch protection configuration in `docs/DECISIONS.md` through a reviewed PR. The merged decisions log records the CI tooling but omits the host enforcement settings.

## Appendix — final review round

## Round 2 — 2026-12-10 · scope: slice
- **Code review:** base (merge base) ff51e7508f33954c4e7d3fd2ac423ee267afc24c · head c3ee52424a1c547690b04e8f8b568f80aaefeec2 · head re-checked at end: yes
- **Spec:** docs/specs/2026-12-10-hello-cli-design.md · version 1.0 · hash 95c070f1e016e414f27ebff5fc110db5386ef16a
- **Model used:** Codex (exact model not exposed) · **Switch model next step?** No — standard tier suffices for the next builder gate.

### Findings
No blocking findings. Round 1 findings resolved: package.json:4 includes the scanner and tests in strict checking; main branch protection requires the checks status, requires an up-to-date branch, and enforces the rule for administrators.

### Self-check audit
Applicability: UNI-01, 03, 05, 06, 07, 09, 11, 12, 13, 14 and PROJECT §9 direct execution, fixed greeting and scope. UNI-02 excludes the spec-mandated fixed greeting; UNI-04 has no defined module boundaries; UNI-08, 10, 15–19 concern absent capabilities. UNI-16: no deployment, domain, environment-variable or auth change. No other pack is active.

| Rule | Builder said | Reviewer found / evidence |
|---|---|---|
| UNI-01 | Pass | Pass: strict check includes all new JavaScript; typecheck passed. |
| UNI-03 | Pass | CLI has no input; scanner handles tracked files. |
| UNI-05 | Pass | Diff inspected and lint passed. |
| UNI-06 | Pass | Decisions record development tooling assessment; audit passed. |
| UNI-07 | Pass | Secret scan passed; no secret observed in reviewed diff. |
| UNI-09 | Pass | Greeting is fixed; scanner reports path and line without matched content. |
| UNI-11 | Pass | Project-authorized GitHub and dependency services; no other service observed. |
| UNI-12 | Pass | Changes in project folder. |
| UNI-13 | Pass | CI checks succeeded; host protection requires checks and enforces administrators. |
| UNI-14 | Pass | Exact dependency versions, lockfile and pinned container digest. |
| PROJECT §9 | Pass | Exact CLI output and exit verified; scope matches milestone 1. |

### Verification performed
- Fetched origin, inspected exact-head diff, commits, spec, decisions, handoff, guardrails, earlier round and self-check. No PR-specific plan found.
- In detached checkout: npm ci, npm run typecheck, npm run lint, npm test (2 passed), npm run build, npm run audit (0 vulnerabilities), npm run secret-scan, and git diff --check all passed.
- Spawned CLI and verified stdout exactly hello followed by newline, empty stderr, and exit 0.
- GitHub reports successful CI and required checks on main; no failing check was deliberately introduced to test enforcement.
- PR head unchanged on final host check; checkout has no tracked changes.

### Residual risks and test gaps
- Automated CLI invocation is reserved for milestone 2; cross-platform execution was not tested.
- Pattern-based secret scan cannot establish absence of every possible secret.

### Required before merge
- None.

### Deferred conditions
- None.

### Optional improvements
- None.

**Verdict: Approved**
