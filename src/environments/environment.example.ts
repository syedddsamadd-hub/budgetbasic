import { ChatbotApiConfig } from './chatbot-api.config';

/**
 * TEMPLATE - copy this file and rename it to `environment.local.ts`.
 * `environment.local.ts` is gitignored, so your real API key will never be
 * committed to the repository.
 */
export const localEnvironment: { chatbotApi: ChatbotApiConfig } = {
  chatbotApi: {
    enabled: false,
    provider: 'openai-compatible',
    endpoint: 'https://api.groq.com/openai/v1/chat/completions',
    apiKey: 'PASTE-YOUR-KEY-HERE',
    model: 'openai/gpt-oss-120b',
    reasoningEffort: 'low',
    systemPrompt:
      'You are "BudgetBee", the built-in assistant of the BudgetBasics website - a student ' +
      'budgeting education site in Pakistan. Always answer in simple, clear English. ' +
      'Stay on BudgetBasics topics only and never give professional financial advice.',
    maxTokens: 700,
    temperature: 0.4,
    historyTurns: 6,
    timeoutMs: 15000,
  },
};
