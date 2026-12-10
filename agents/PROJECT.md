# PROJECT.md — the only file you fill in per project

- **Kit version used:** 1.9.1 <!-- from agents/README.md; tells you which master changes this project hasn't picked up -->

Every project fact lives here and nowhere else. The role files (`roles/`) and the
guardrail packs (`guardrails/`) never change between projects; they read this file.

`setup` fills this file with you. Every double-braced field must end up resolved: a real value,
`none` for an optional field, or `pending scaffold` for a command that doesn't exist yet. A completed
setup leaves no double braces anywhere in this file.

---

## 1. Identity

- **Project name:** hello-cli
- **What it is (one sentence):** A Node.js command-line program that prints a fixed greeting.
- **Target users / segment:** Anyone with Node.js <!-- reviewer uses this to catch scope creep -->
- **Markets / currencies / locales:** Any OS with Node.js; no currency or locale requirements specified
- **Owner (final approver, merges PRs):** me <!-- always ask the owner; never guess or derive it -->
- **Builder role name:** builder <!-- the agent that writes code; follows roles/builder.md -->
- **Reviewer role name:** reviewer <!-- the agent that reviews; follows roles/reviewer.md -->

## 2. Sources of truth

| What | Path | Wins over |
|---|---|---|
| Product spec / proposal (latest) | docs/specs/2026-12-10-hello-cli-design.md | everything except the owner |
| Spec hash at last reconcile | 95c070f1e016e414f27ebff5fc110db5386ef16a <!-- git hash-object of the spec when setup last filled this file --> | |
| Decisions log (committed) | docs/DECISIONS.md (default `docs/DECISIONS.md`) | handoff, chat history |
| Durable notes (other lasting facts) | none <!-- default: none (lasting facts go in the decisions log); or e.g. docs/NOTES.md --> | handoff, chat history |
| Review files | `.agent/reviews/` (reviewer writes, builder reads; local only — the final round is copied into each PR log) | |
| In-flight task state (handoff) | .agent/handoff.md (default `.agent/handoff.md`) | nothing — repo wins for code state |
| Extra frontend standard (on top of `guardrails/frontend.md`) | none <!-- or "none" --> | |
| Other standards | none | |
| Notes the reviewer must always load | none | |
| Extra in-flight files (checklists, cutover plans) | none | |

**Conflict rule:** repo state wins for *what the code is*. Handoff wins for *what we were doing*.
Spec wins for *what we should build*. If two of these disagree, stop and ask me.

## 3. Paths and layout

- **Project root:** .
- **Repo root:** . <!-- same as project root, or a subfolder like app/ -->
- **Code must live under:** .
- **Layout:**
  - agents/ — agent kit
  - docs/ — specifications and decisions
- **Specs:** docs/specs/YYYY-MM-DD-<topic>-design.md <!-- default: docs/specs -->
- **Per-PR plans:** docs/plans/YYYY-MM-DD-<topic>.md
- **Per-PR logs:** one file per merged PR, `<log folder>/YYYY-MM-DD_PR<N>_<slug>.md`, committed on
  the **log branch** — never on the default branch or a feature branch. The owner may merge the log
  branch into the default branch whenever they like; agents never do.
  - Log branch: agent-logs <!-- default: agent-logs -->
  - Log folder: log <!-- default: log -->
  - Review archive folder (same branch): reviews <!-- default: reviews -->
  - Log tracking starts at: no commits yet <!-- default-branch SHA + date when setup ran; earlier PRs are covered by migrated legacy logs or not at all -->
- **Runbooks:** none

## 4. Repository

- **Remote:** https://github.com/charliekhc/test-kit (public) <!-- `pending remote` is a valid value until the owner creates the repository; the builder asks for it before the first PR -->
- **Default branch:** main <!-- usually main -->
- **Merge policy:** reviewer approves → me merges. The builder never merges. The reviewer never merges. <!-- if §12 Merge mode is `auto`, the orchestrator merges on the owner's behalf under its listed checks -->
- **Commit trailer:** `none` <!-- default: none; or e.g. "Co-Authored-By: <agent> <model> <email>" -->
- **PR size target:** 400 LOC (default 400)

## 5. Milestones

- **Unit name:** Milestone <!-- "Phase", "Stage", "Sprint" -->
- **Milestone list lives in:** spec §9 <!-- usually a section of the spec -->
- **Scaffold milestone:** none specified <!-- after this merges, never re-scaffold, re-init git, or redo its paperwork -->

## 6. Model tiers

Role files talk in tiers, never in model names. Map them here.

| Tier | Use for | Model(s) this project uses |
|---|---|---|
| deep | spec design, architecture, security, auth, data isolation, money, milestone gates, implementation plans | configured default Codex model |
| standard | normal feature work, most reviews | configured default Codex model |
| fast | mechanical edits, copy, status checks | configured default Codex model |

- **Needs owner confirmation before use (cost):** none — the agent must name why the cheaper deep option isn't enough.

## 7. Commands

Leave a command out if the project doesn't have it yet; the scaffold milestone fills them in.

```bash
# install
npm ci
# fast checks (run before every push)
npm run typecheck
npm run lint
npm test
npm run build
npm run audit
npm run secret-scan
# database: start, migrate, run isolation tests
none
none
none
# end-to-end
none
```

**Secret-scan pattern** (base pattern + this project's key prefixes):
```bash
rg -n "SECRET|TOKEN|PASSWORD|PRIVATE KEY|BEGIN RSA|BEGIN OPENSSH" .
```

## 8. Active guardrail packs

Tick what applies. Unticked packs are ignored by both roles.
Every rule has an ID (`TEN-09`, `FE-05`). Self-checks and findings cite IDs. Rules marked **(hard)**
are never downgraded below P1.

- [x] `guardrails/universal.md` — always on, do not untick
- [ ] `guardrails/frontend.md` — any UI (semantics, layout, components, WCAG 2.2 AA)
- [ ] `guardrails/tenancy-rls.md` — multi-tenant data isolation
- [ ] `guardrails/money.md` — any stored or computed money
- [ ] `guardrails/finalized-records.md` — issued/signed/legal documents, sequential numbering
- [ ] `guardrails/auth.md` — login, sessions, roles, OAuth
- [ ] `guardrails/public-links.md` — unauthenticated share links, OTP, signatures
- [ ] `guardrails/files-templates.md` — uploads, generated PDFs, user templates
- [ ] `guardrails/events-jobs.md` — background jobs, queues, domain events
- [ ] `guardrails/payments.md` — payment providers, checkout, webhooks

**Pack parameters** (packs refer to these by name):
- Tenant key column: none <!-- e.g. workspace_id, org_id -->
- Tenant session setting: none <!-- e.g. app.workspace_id -->
- Runtime DB role: none · Migration DB role: none
- Scoped transaction helper: none <!-- e.g. withWorkspace(id, tx => …) -->
- Admin/bypass helper (if any): none <!-- the spec's name if it has one; else default `with_admin_operation`; or "none" -->
- Server action wrapper: authorized_action <!-- the spec's name if it has one; else default `authorized_action` -->
- Where configurable business values live: none <!-- settings table, platform_config, … -->

## 9. Project-specific hard constraints

Things unique to this product. Generic rules belong in a guardrail pack, not here.

**Out of scope (reviewer rejects scope creep):**
- Arguments, options, configuration, and additional features.
- Installation or packaging beyond running the file with Node.js.

**Stubs only (interface, no implementation yet):**
- none

**Architecture rules:**
- Run hello.js directly with Node.js.
- Emit the fixed greeting and exit successfully.

**Locked switches (must stay in this state until the condition is met):**
| Switch | Must stay | Until | Evidence lives in |
|---|---|---|---|
| none | none | none | none |

## 10. Never commit

`.agent/` (handoff, review files, worktrees), `.env*` (except `.env.example`), agent tool folders (none <!-- default: none; list only machine-local files, e.g. `.claude/settings.local.json` -->), and:
- none

## 11. Extra approval gates

On top of the gates in `roles/builder.md`:
- none

## 12. Agent launch (only for the `run` command)

Leave both launch methods as `none` to work in separate windows. The builder and reviewer can be any tool
or model; you choose them here. Never write keys in this file; name environment variables instead.

| Setting | Value |
|---|---|
| Builder launch | shell <!-- default: none. `shell` = run the command below; `subagent` = a subagent of the orchestrator's own tool --> |
| Reviewer launch | shell <!-- default: none. Same values. Mixing is fine: e.g. builder `subagent`, reviewer `shell` on another vendor --> |
| Builder command | codex exec <!-- shell: non-interactive command that takes the prompt as its last argument. subagent: the model name, or "default" --> |
| Builder command, deep tier | none <!-- default: none --> |
| Reviewer command | codex exec <!-- shell command, or subagent model name / "default". Use a different model or vendor from the builder where you can --> |
| Reviewer command, deep tier | none <!-- default: none --> |
| Merge mode | manual <!-- default: manual. `auto` = the orchestrator merges a PR itself when every check in roles/orchestrator.md §4 passes, then builds the next PR --> |
| Merge method | squash <!-- squash, merge or rebase; default: squash. Must be allowed by the repo settings --> |
| Require passing CI | yes <!-- default: yes. With `yes`, no CI checks on the PR means no auto-merge --> |
| Hold paths | none <!-- globs; a PR touching any of them is never auto-merged. Suggested: migrations, auth, RLS, money, CI and deploy config. Default: none --> |
| Max PRs per run | 3 <!-- default: 3 --> |
| Max fix rounds per target | 3 <!-- default: 3 --> |
| Agent timeout (minutes) | 45 <!-- default: 45 --> |

Rules for these commands:
- **Logged sessions only.** No ephemeral, no-persistence, incognito or history-off option, so your usage
  tracker sees every session.
- **Least permission.** Give each role the tool's most restrictive mode that still lets it do its job. The
  reviewer must never run with permission or sandbox checks switched off.
