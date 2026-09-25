/**
 * A rule-based chatbot answer. The bot matches the user's text against
 * `keywords` - there is no external AI service involved.
 * Source: src/assets/data/chatbot-responses.json
 */
export interface ChatbotResponse {
  id: number;
  keywords: string[];
  answer: string;
}

export type ChatSender = 'user' | 'bot';

/** One bubble inside the chatbot conversation history. */
export interface ChatMessage {
  sender: ChatSender;
  text: string;
}
