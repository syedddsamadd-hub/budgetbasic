const fs = require('fs');
const path = require('path');

const apiKey = process.env.CHATBOT_API_KEY || '';
const enabled = process.env.CHATBOT_API_ENABLED === 'true';

const content = `import { ChatbotApiConfig } from './chatbot-api.config';

export const localEnvironment: { chatbotApi: ChatbotApiConfig } = {
  chatbotApi: {
    enabled: ${enabled},
    provider: 'openai-compatible',
    endpoint: 'https://api.groq.com/openai/v1/chat/completions',
    apiKey: '${apiKey}',
    model: 'openai/gpt-oss-120b',
    reasoningEffort: 'low',
    systemPrompt:
      'You are "BudgetBee", the built-in assistant of the BudgetBasics website - a student ' +
      'budgeting education site. Rules: (1) Always answer in simple, clear English. ' +
      '(2) Keep answers under 90 words. (3) You ONLY help with BudgetBasics topics: budgeting, ' +
      'needs vs wants, the 50-30-20 rule, savings goals, expense tracking, money mistakes. ' +
      '(4) If asked anything unrelated, politely redirect to a budgeting question. ' +
      '(5) NEVER give professional financial, investment, tax or legal advice - say results ' +
      'are educational estimates only. (6) Never claim to store or send user data.',
    maxTokens: 700,
    temperature: 0.4,
    historyTurns: 6,
    timeoutMs: 15000,
  },
};
`;

const outPath = path.join(__dirname, '../src/environments/environment.local.ts');
fs.writeFileSync(outPath, content);
console.log(`[generate-env] environment.local.ts written (chatbot API enabled: ${enabled})`);
