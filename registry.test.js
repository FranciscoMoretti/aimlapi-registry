import { expect, test } from "bun:test";
import { prepareChatRequest } from "./gateways/aimlapi/src/gateway/request";
import { mapModel } from "./gateways/aimlapi/src/gateway/models";
import index from "./public/r/registry.json";
import item from "./public/r/aimlapi-gateway.json";

test("Create and the CLI get the same gateway and publisher name", () => {
  expect(index.name).toBe("AI/ML API");
  expect(index.items).toHaveLength(1);
  expect(index.items[0]).toMatchObject({
    name: "aimlapi-gateway",
    title: index.name,
    meta: item.meta,
  });
  expect(item.meta.chatjs).toMatchObject({ id: "aimlapi", kind: "gateway" });
});

test("only Chat Completions entries appear when an ID has multiple endpoints", () => {
  const id = item.meta.chatjs.defaults.roles.balanced;
  const model = { id, name: id, context_window: 0 };
  const entry = {
    id,
    tags: ["playground:chat"],
    info: { name: "Chat model", contextLength: 8192 },
  };
  const type = "openai/chat-completions";
  expect(mapModel({ ...entry, type }, model)).toMatchObject({
    id,
    name: "Chat model",
    context_window: 8192,
  });
  expect(mapModel({ ...entry, type: "anthropic/messages" }, model)).toBeNull();
  expect(mapModel({ ...entry, type: "openai/responses/submit" }, model)).toBeNull();
  expect(mapModel({ ...entry, type, tags: [] }, model)).toBeNull();
});

test("Luna tool calls use compatible reasoning without changing other requests", () => {
  const model = "openai/gpt-6-luna";
  const request = { model, tools: [{ type: "function" }], reasoning_effort: "medium" };
  expect(prepareChatRequest(request)).toEqual({ ...request, reasoning_effort: "none" });
  expect(prepareChatRequest({ model, tools: [] })).toEqual({ model, tools: [] });
  const other = { ...request, model: "other/model" };
  expect(prepareChatRequest(other)).toEqual(other);
});
