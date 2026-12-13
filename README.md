# Cold chain triage (Codegeist 2026 draft)

Rovo agent action that turns a cold-room temperature alert into a Jira priority and a list of actions.

## State, stated plainly
- `src/triage.js` (rules) and `src/issue.js` (builds the Jira REST body with an ADF description): tested locally, `npm test`, 8 tests pass on Node 24.
- `src/index.js` (`triage` and `createIssue` handlers, the latter calls `requestJira`) and `manifest.draft.yml`: the Forge wrapper. **Never run in Forge, never linted.** The manifest was written from memory and must be checked with `forge lint`.
- Not done: running `createIssue` against a real Jira site (the REST body shape is tested, the call is not), Teamwork Graph, MCP module, deployment, installation link, demo video.

## Rules
Priority is Low within the limit, Highest if power is off, 6 C or more above the limit, or 120 minutes or more above; High at 3 C or 60 minutes; Medium otherwise. Limits per product are placeholders (fish 2, meat 4, dairy 4, vegetables 8) and must come from the shop's HACCP plan.

## License
MIT
