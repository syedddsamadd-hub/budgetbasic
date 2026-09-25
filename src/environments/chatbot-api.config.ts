/**
 * Chatbot API configuration contract.
 *
 * NOTE: The requirements document (Section 5.10) specifies a keyword-matching
 * chatbot with NO external AI API. The API below is an OPTIONAL enhancement:
 * local keyword matching always runs first, and the API is only used as a
 * fallback when `enabled` is true and no keyword matched.
 */
export interface ChatbotApiConfig {
  /** false = pure offline keyword chatbot (exactly the spec behaviour). */
  enabled: boolean;
  /**
   * 'openai-compatible' posts { model, messages[] } and reads
   * choices[0].message.content. Groq, OpenAI and most others speak this.
   */
  provider: 'openai-compatible' | 'custom';
  /** Full URL, e.g. https://api.groq.com/openai/v1/chat/completions */
  endpoint: string;
  /** Real key lives in the gitignored environment.local.ts - never in git. */
  apiKey: string;
  /** Model id, e.g. openai/gpt-oss-120b */
  model: string;
  /**
   * Reasoning models (GPT-OSS) burn the token budget on hidden reasoning and
   * can return an EMPTY content string if maxTokens is small. Keeping this on
   * 'low' both speeds up replies and leaves room for the real answer.
   */
  reasoningEffort?: 'low' | 'medium' | 'high';
  /** Guardrail: the assistant must stay on budgeting topics and never give financial advice. */
  systemPrompt: string;
  /** Must comfortably cover reasoning + answer tokens. */
  maxTokens: number;
  temperature: number;
  /** How many previous chat messages are sent as context. */
  historyTurns: number;
  /** Milliseconds before the request is abandoned and the local fallback is shown. */
  timeoutMs: number;
}
