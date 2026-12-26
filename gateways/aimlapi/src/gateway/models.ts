import type { AiGatewayModel } from "@/chatjs/core/gateway/models";

export const mapModel = (
  raw: Record<string, unknown>,
  model: AiGatewayModel,
): AiGatewayModel | null => {
  // One ID can appear under Chat Completions, Responses and Messages.
  if (
    raw.type !== "openai/chat-completions" ||
    !Array.isArray(raw.tags) ||
    !raw.tags.includes("playground:chat")
  ) {
    return null;
  }

  const { info } = raw;
  if (info === null || typeof info !== "object") {
    return model;
  }
  return {
    ...model,
    name: "name" in info && typeof info.name === "string" ? info.name : model.name,
    description:
      "description" in info && typeof info.description === "string"
        ? info.description
        : model.description,
    context_window:
      "contextLength" in info && typeof info.contextLength === "number"
        ? info.contextLength
        : model.context_window,
    max_tokens:
      "outputMax" in info && typeof info.outputMax === "number" ? info.outputMax : model.max_tokens,
  };
};
