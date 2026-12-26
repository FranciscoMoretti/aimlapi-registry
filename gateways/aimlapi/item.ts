import { defineGatewayItem } from "@chat-js/registry";

const model = "openai/gpt-4.1-mini";

export default defineGatewayItem({
  id: "aimlapi",
  title: "AI/ML API",
  description: "Use AI/ML API for text chat with one API key.",
  dependencies: ["@ai-sdk/openai-compatible@3.0.92"],
  capabilities: { image: false, video: false },
  defaults: {
    roles: { fast: model, balanced: model, smart: model },
    workflows: {
      chat: model,
      chatImageCompatible: model,
      pdf: model,
      title: model,
    },
    curatedDefaults: [model],
    disabledModels: [],
    providerOrder: [],
  },
  envRequirements: [{ options: [["AIMLAPI_API_KEY"]] }],
});
