# Cold chain triage (Codegeist 2026)

Rovo agent action that turns a cold-room temperature alert into a Jira priority and a list of actions.

## State, stated plainly
- `src/triage.js` (rules) and `src/issue.js` (builds the Jira REST body with an ADF description): tested locally with `npm test`, 8 tests pass on Node 24.
- `manifest.yml` and `src/index.js` (`triage` and `createIssue` handlers): `forge lint` reports no issues; deployed to the development and production environments (Forge CLI 14.2.0) and installed on a Jira Cloud site.
- Not done: a recorded conversation with the agent in Rovo, a run of `createIssue` against a real Jira project (the REST body shape is tested, the call is not), Teamwork Graph and MCP modules.

## Deploy
```
npm install
forge lint
forge deploy -e production
forge install -e production --site YOUR-SITE.atlassian.net --product jira
```
The agent needs Rovo enabled on the site.

## Rules
Priority is Low within the limit, Highest if power is off, 6 C or more above the limit, or 120 minutes or more above; High at 3 C or 60 minutes; Medium otherwise. Limits per product are placeholders (fish 2, meat 4, dairy 4, vegetables 8) and must come from the shop's HACCP plan.

## Privacy
The app keeps no data. It reads the alert fields it is given, returns a priority, and, when asked, creates one Jira issue in the project the user names. Nothing is stored outside Jira and no external service is called.

## License
MIT
