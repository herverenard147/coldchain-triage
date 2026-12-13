// Forge entry points. UNTESTED inside Forge: needs the Forge CLI and an Atlassian site.
// The logic they call is tested by `npm test`.
const { triage } = require('./triage');
const { buildIssue } = require('./issue');

exports.triage = async (payload) => triage(payload);

// Creates the Jira issue. Requires the write:jira-work scope in the manifest and the
// @forge/api package; both are added when the app is created with the CLI.
exports.createIssue = async (payload) => {
  const { default: api, route } = await import('@forge/api');
  const built = buildIssue(payload, payload.projectKey);
  if (!built.ok) return built;
  const res = await api.asApp().requestJira(route`/rest/api/3/issue`, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify(built.body),
  });
  return { ok: res.ok, status: res.status, issue: res.ok ? await res.json() : undefined };
};
