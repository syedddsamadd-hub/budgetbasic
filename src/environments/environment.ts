import { ChatbotApiConfig } from './chatbot-api.config';
// Gitignored local file. Missing on a fresh clone -> copy environment.example.ts.
// tslint:disable-next-line
import { localEnvironment } from './environment.local';

/**
 * Application environment.
 *
 * The chatbot's API settings live in a separate, gitignored file
 * (`environment.local.ts`) so that a real key never lands in git.
 */
export const environment: {
  production: boolean;
  chatbotApi: ChatbotApiConfig;
} = {
  production: false,
  chatbotApi: localEnvironment.chatbotApi,
};
