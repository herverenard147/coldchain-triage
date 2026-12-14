// Forge entry points. The logic they call is tested by `npm test`.
import api, { route } from '@forge/api';
import { triage as triageAlert } from './triage.js';
import { buildIssue } from './issue.js';

export const triage = async (payload) => triageAlert(payload);

// Creates the Jira issue (write:jira-work scope in manifest.yml).
export const createIssue = async (payload) => {
  const built = buildIssue(payload, payload.projectKey);
  if (!built.ok) return built;
  const res = await api.asApp().requestJira(route`/rest/api/3/issue`, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify(built.body),
  });
  return { ok: res.ok, status: res.status, issue: res.ok ? await res.json() : undefined };
};
