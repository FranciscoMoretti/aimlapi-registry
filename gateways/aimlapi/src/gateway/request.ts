// Luna accepts function tools over Chat Completions only with reasoning disabled.
export const prepareChatRequest = (body: Record<string, unknown>) => {
  if (body.model === "openai/gpt-6-luna" && Array.isArray(body.tools) && body.tools.length > 0) {
    return { ...body, reasoning_effort: "none" };
  }
  return body;
};
