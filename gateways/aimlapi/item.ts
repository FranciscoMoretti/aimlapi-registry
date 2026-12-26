import { defineOpenAICompatibleGateway } from "@chat-js/registry";

export default defineOpenAICompatibleGateway({
  id: "aimlapi",
  title: "AI/ML API",
  description: "Use AI/ML API for text chat with one API key.",
  baseURL: "https://api.aimlapi.com/v1",
  apiKeyEnv: "AIMLAPI_API_KEY",
  defaultModel: "openai/gpt-4.1-mini",
});
