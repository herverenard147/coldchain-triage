// Builds the body of POST /rest/api/3/issue from an alert and its triage result.
// Pure function: the Forge wrapper only has to send it with requestJira.
const { triage } = require('./triage');

function adfParagraph(text) {
  return { type: 'paragraph', content: [{ type: 'text', text }] };
}

function buildIssue(alert, projectKey, issueType = 'Task') {
  if (typeof projectKey !== 'string' || !/^[A-Z][A-Z0-9_]+$/.test(projectKey)) {
    return { ok: false, errors: ['projectKey must look like ABC (capital letters and digits)'] };
  }
  const r = triage(alert);
  if (!r.ok) return r;
  const lines = [
    adfParagraph(r.summary),
    adfParagraph(`Power: ${alert.powerOk ? 'on' : 'OFF'}`),
    adfParagraph('Recommended actions:'),
    {
      type: 'bulletList',
      content: r.actions.map((a) => ({
        type: 'listItem',
        content: [adfParagraph(a)],
      })),
    },
  ];
  return {
    ok: true,
    body: {
      fields: {
        project: { key: projectKey },
        issuetype: { name: issueType },
        summary: r.summary.slice(0, 255),
        priority: { name: r.priority },
        labels: ['cold-chain', `site-${alert.site.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')}`],
        description: { type: 'doc', version: 1, content: lines },
      },
    },
  };
}

module.exports = { buildIssue };
