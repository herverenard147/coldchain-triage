// Forge entry point (UNTESTED inside Forge: needs the Forge CLI and an Atlassian site).
const { triage } = require('./triage');

exports.triage = async (payload) => triage(payload);
