// Pure triage logic, no Atlassian dependency, so it can be tested anywhere.
// Priorities follow Jira's names: Highest, High, Medium, Low.

const LIMITS = { fish: 2, meat: 4, dairy: 4, vegetables: 8 };

function validate(alert) {
  const errors = [];
  if (!alert || typeof alert !== 'object') return ['alert must be an object'];
  if (typeof alert.site !== 'string' || !alert.site.trim()) errors.push('site is required');
  if (typeof alert.tempC !== 'number' || !Number.isFinite(alert.tempC)) errors.push('tempC must be a number');
  if (!(alert.product in LIMITS)) errors.push(`product must be one of ${Object.keys(LIMITS).join(', ')}`);
  if (typeof alert.minutesAbove !== 'number' || alert.minutesAbove < 0) errors.push('minutesAbove must be >= 0');
  if (typeof alert.powerOk !== 'boolean') errors.push('powerOk must be true or false');
  return errors;
}

function triage(alert) {
  const errors = validate(alert);
  if (errors.length) return { ok: false, errors };

  const limit = LIMITS[alert.product];
  const excess = alert.tempC - limit;
  let priority;
  if (excess <= 0) priority = 'Low';
  else if (!alert.powerOk || excess >= 6 || alert.minutesAbove >= 120) priority = 'Highest';
  else if (excess >= 3 || alert.minutesAbove >= 60) priority = 'High';
  else priority = 'Medium';

  const actions = [];
  if (!alert.powerOk) actions.push('Check the power supply and the generator');
  if (excess > 0) actions.push('Move perishable stock to a working cold room');
  if (priority === 'Highest') actions.push('Sell or discard according to the HACCP plan');
  if (excess <= 0) actions.push('No action: temperature within limit');

  return {
    ok: true,
    priority,
    summary: `[${alert.site}] ${alert.product} at ${alert.tempC} C (limit ${limit} C), ${alert.minutesAbove} min above`,
    actions,
  };
}

module.exports = { triage, validate, LIMITS };
