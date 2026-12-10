# hello-cli — design

- Date: 2026-12-10 · Author: builder · Status: draft
- Version: 1.0
- Supersedes: none

## 1. Goal
Give anyone with Node.js a tiny command-line program that prints a greeting. Running `node hello.js` on any OS with Node.js prints exactly `hello` followed by a newline to standard output and exits with status 0. No special installation is required.

## 2. Non-goals
- Arguments, options, configuration, and additional features.
- Installation or packaging beyond running the file with Node.js.

## 3. Decisions
| # | Decision | Why | Alternatives rejected |
|---|---|---|---|
| 1 | Run `hello.js` directly with Node.js. | Keeps use simple on any OS with Node.js. | A separate installation or launcher. |
| 2 | Emit the fixed greeting and exit successfully. | Matches the requested behavior. | Configurable greetings or arguments. |

## 4. Data model
None; the program stores no data.

## 5. Flows
1. From the directory containing the file, run `node hello.js`.
2. The program writes `hello` and a newline to standard output and exits with status 0.

Node.js must be available. Failure and retry behavior beyond the specified successful invocation is not prescribed; retry by running the command again after resolving the underlying environment issue.

## 6. Permissions
There are no application roles or permission controls. The person running the program needs the ordinary OS permissions to read and execute it with Node.js.

## 7. Threat model
| Threat | Control (with concrete numbers) | How it's tested |
|---|---|---|
| Unexpected output or failure | The successful invocation emits exactly one line, `hello`, and exits 0. | Run the CLI and check stdout and exit status. |

## 8. Configurable values
None. The greeting is fixed by the requested behavior.

## 9. Milestones
| # | Scope | Done when (testable) |
|---|---|---|
| 1 | Add the CLI. | `node hello.js` writes `hello` followed by a newline and exits 0. |
| 2 | Add an automated invocation check. | A check runs the CLI and verifies exact stdout and exit status 0. |
| 3 | Document how to run and verify it. | The documentation gives the Node.js prerequisite and commands to run the CLI and its check; both commands work. |

Each milestone is one small PR, in the order shown.

## 10. Open questions
None.
