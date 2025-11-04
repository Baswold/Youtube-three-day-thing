const config = require('../config');

function validateConfig() {
  const missing = [];

  if (!config.openaiApiKey) {
    missing.push('OPENAI_API_KEY');
  }

  if (!config.anthropicApiKey) {
    missing.push('ANTHROPIC_API_KEY');
  }

  if (missing.length > 0) {
    const hint = 'Set the required API keys in your environment before starting the server.';
    throw new Error(`Missing required environment variable(s): ${missing.join(', ')}. ${hint}`);
  }
}

module.exports = validateConfig;
