import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { z } from "zod";
import type { GatewayProvider } from "@/chatjs/core/gateway/gateway-provider";
import type { AiGatewayModel } from "@/chatjs/core/gateway/models";
import { GatewayRuntime } from "@/chatjs/core/gateway/runtime";
import { prepareChatRequest } from "./gateway/request";
import { mapModel } from "./gateway/models";

const baseURL = "https://api.aimlapi.com/v1";
const entry = z.looseObject({
  id: z.string().min(1),
  owned_by: z.string().nullish(),
  created: z.number().nullish(),
});

export class Gateway
  extends GatewayRuntime
  implements GatewayProvider<"aimlapi">
{
  readonly type = "aimlapi" as const;
  readonly createImageModel = null;
  readonly createVideoModel = null;

  private apiKey() {
    const key = this.env.AIMLAPI_API_KEY?.trim();
    if (key === undefined || key.length === 0) {
      throw new Error("AIMLAPI_API_KEY is not configured");
    }
    return key;
  }

  createLanguageModel(modelId: string) {
    return createOpenAICompatible({
      name: this.type,
      baseURL,
      apiKey: this.apiKey(),
      transformRequestBody: prepareChatRequest,
    })(modelId);
  }

  async fetchModels(): Promise<AiGatewayModel[]> {
    const response = await this.fetch(`${baseURL}/models`, {
      headers: { Authorization: `Bearer ${this.apiKey()}` },
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      throw new Error(`Model discovery failed, HTTP ${response.status}`);
    }
    const { data } = z
      .object({ data: z.array(z.unknown()) })
      .parse(await response.json());
    const models = new Map<string, AiGatewayModel>();
    for (const value of data) {
      const parsed = entry.safeParse(value);
      if (!parsed.success) {
        continue;
      }
      const raw = parsed.data;
      const model: AiGatewayModel = {
        id: raw.id,
        name: raw.id,
        type: "language",
        object: "model",
        created: raw.created ?? 0,
        owned_by: raw.owned_by ?? "unknown",
        description: "",
        pricing: {},
        context_window: 0,
        max_tokens: 0,
      };
      const mapped = mapModel(raw, model);
      if (mapped !== null) {
        models.set(mapped.id, mapped);
      }
    }
    if (models.size === 0) {
      throw new Error("No text chat models in the AI/ML API catalog");
    }
    return [...models.values()];
  }
}
