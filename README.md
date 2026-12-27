# AI/ML API gateway for ChatJS

[Open ChatJS Create with AI/ML API selected](https://www.chatjs.dev/create?tab=agent&app=agent1_eyJyZWdpc3RyeVNvdXJjZXMiOlt7InVybCI6Imh0dHBzOi8vZ2l0aHViLmNvbS9GcmFuY2lzY29Nb3JldHRpL2FpbWxhcGktcmVnaXN0cnkvcmVsZWFzZXMvZG93bmxvYWQvdjAuMS4yL3JlZ2lzdHJ5Lmpzb24iLCJzZWxlY3RlZCI6WyJodHRwczovL2dpdGh1Yi5jb20vRnJhbmNpc2NvTW9yZXR0aS9haW1sYXBpLXJlZ2lzdHJ5L3JlbGVhc2VzL2Rvd25sb2FkL3YwLjEuMi9haW1sYXBpLWdhdGV3YXkuanNvbiJdfV0sImF1dGgiOlsiZ2l0aHViIl0sInBsdWdpbnMiOlsibW9kZWwtcGlja2VyIl0sImdhdGV3YXkiOiJodHRwczovL2dpdGh1Yi5jb20vRnJhbmNpc2NvTW9yZXR0aS9haW1sYXBpLXJlZ2lzdHJ5L3JlbGVhc2VzL2Rvd25sb2FkL3YwLjEuMi9haW1sYXBpLWdhdGV3YXkuanNvbiIsInN0b3JhZ2UiOnsib3B0aW9ucyI6e30sInNvdXJjZSI6InZlcmNlbC1ibG9iIn0sInNhbmRib3giOiJkZWZhdWx0IiwidG9vbHMiOltdfQ) · [Registry index](https://github.com/FranciscoMoretti/aimlapi-registry/releases/download/v0.1.2/registry.json)

This community reference connects Chat and Board to [AI/ML API](https://docs.aimlapi.com/api-references/text-models-llm) for text chat. It defaults to GPT-6 Luna (`openai/gpt-6-luna`) for every role and workflow. You can install it without an API key.

In Create, choose **Get Code** to copy your command. To add the gateway to an existing Create configuration, go to **Registries → Add registry**, paste the registry index URL above, then choose **Agent → AI/ML API**.

## Install from the CLI

Use Node.js 24 and Bun. Pick one command.

**Chat**

```sh
bunx chat-js@1.0.0-beta.19 create aimlapi-chat --yes --gateway https://github.com/FranciscoMoretti/aimlapi-registry/releases/download/v0.1.2/aimlapi-gateway.json
```

**Board**

```sh
bunx chat-js@1.0.0-beta.19 create aimlapi-board --yes --app board --gateway https://github.com/FranciscoMoretti/aimlapi-registry/releases/download/v0.1.2/aimlapi-gateway.json
```

In the generated app, set `AIMLAPI_API_KEY` in `.env.local`. Keep the key on the server. Follow the [ChatJS quickstart](https://www.chatjs.dev/docs/quickstart) to configure the remaining services and start the app. Send a message in Chat or mention the agent in a Board thread. Inference may incur charges.

When a Luna request includes tools, the adapter sets `reasoning_effort` to `none` as required for [function calling over Chat Completions](https://developers.openai.com/api/docs/models/gpt-6-luna). Other requests keep their configured reasoning settings.

## Publish from your own GitHub organization

1. Fork or copy this repository. Set `homepage` in [registry.json](registry.json) to your repository URL. Keep the display name `AI/ML API` and gateway ID `aimlapi`.
2. Review [the default model](gateways/aimlapi/item.ts), [the endpoint and adapter](gateways/aimlapi/src/gateway.ts) and [the catalog filter](gateways/aimlapi/src/gateway/models.ts). The filter keeps Chat Completions models tagged for chat. Other endpoints can use the same model IDs.
3. Run the checks below, commit your changes and push to your repository. Enable GitHub Actions if needed.
4. Choose an unused version tag in your repository, for example `git tag v0.1.3 && git push origin v0.1.3`. The [workflow](.github/workflows/registry.yml) publishes both generated JSON files in one GitHub release.
5. Copy the **registry index** link from your release into [Create](https://www.chatjs.dev/create?tab=agent) under **Registries → Add registry**. Select **AI/ML API** in **Agent** and copy the browser URL. Update the links at the top of this README with your Create URL and registry index. Use your release’s **gateway item** URL in both CLI commands.

See the [publishing guide](https://www.chatjs.dev/docs/registry/publish) for other hosting options.

## Check a local change

```sh
bun install --frozen-lockfile
bun run check
bun run build
bun test
bunx chat-js create local-chat --yes --gateway ./public/r/aimlapi-gateway.json
```

The build writes `public/r/registry.json` and `public/r/aimlapi-gateway.json`. The root `registry.json` is the source configuration. Share the built index with users.
