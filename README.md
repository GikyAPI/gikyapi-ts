# `@GikyAPI/gikyapi` — Universal TypeScript SDK for Giky API

Zero-dependency TypeScript SDK for Deno, Node.js, Bun, and Cloudflare Workers wrapping **[Giky API](https://gikyapi.com/)** (54 live AI image, video, and music generation models behind one async REST API & MCP gateway).

```ts
import { GikyClient } from "jsr:@GikyAPI/gikyapi";

const client = new GikyClient({ apiKey: Deno.env.get("GIKY_API_KEY") });
const models = await client.listModels({ kind: "video" });
console.log(models.length);
```

## Giky API SDK Ecosystem

| Language / Runtime | Package | Repository |
| --- | --- | --- |
| CLI + Local Stdio MCP (Node 18+) | [`giky`](https://www.npmjs.com/package/giky) | [`GikyAPI/giky-cli`](https://github.com/GikyAPI/giky-cli) |
| Dedicated MCP Server (npm) | [`gikyapi-mcp`](https://www.npmjs.com/package/gikyapi-mcp) | [`GikyAPI/gikyapi-mcp`](https://github.com/GikyAPI/gikyapi-mcp) |
| Vercel AI SDK Provider (npm) | [`gikyapi-ai-sdk-provider`](https://www.npmjs.com/package/gikyapi-ai-sdk-provider) | [`GikyAPI/gikyapi-ai-sdk-provider`](https://github.com/GikyAPI/gikyapi-ai-sdk-provider) |
| n8n Community Node (npm) | [`n8n-nodes-gikyapi`](https://www.npmjs.com/package/n8n-nodes-gikyapi) | [`GikyAPI/n8n-nodes-gikyapi`](https://github.com/GikyAPI/n8n-nodes-gikyapi) |
| JavaScript / TypeScript SDK (npm) | [`gikyapi`](https://www.npmjs.com/package/gikyapi) | [`GikyAPI/gikyapi-js`](https://github.com/GikyAPI/gikyapi-js) |
| Universal TypeScript (JSR / Deno / Bun) | [`@GikyAPI/gikyapi`](https://jsr.io/@GikyAPI/gikyapi) | [`GikyAPI/gikyapi-ts`](https://github.com/GikyAPI/gikyapi-ts) |
| Python 3.9+ SDK & CLI (PyPI) | [`gikyapi`](https://pypi.org/project/gikyapi/) | [`GikyAPI/gikyapi-python`](https://github.com/GikyAPI/gikyapi-python) |
| LangChain Integration (PyPI) | [`gikyapi-langchain`](https://pypi.org/project/gikyapi-langchain/) | [`GikyAPI/gikyapi-langchain`](https://github.com/GikyAPI/gikyapi-langchain) |
| Ruby (RubyGems) | [`gikyapi`](https://rubygems.org/gems/gikyapi) | [`GikyAPI/gikyapi-ruby`](https://github.com/GikyAPI/gikyapi-ruby) |
| Go 1.21+ (pkg.go.dev) | [`github.com/GikyAPI/gikyapi-go`](https://pkg.go.dev/github.com/GikyAPI/gikyapi-go) | [`GikyAPI/gikyapi-go`](https://github.com/GikyAPI/gikyapi-go) |
| PHP 8.1+ (Packagist) | [`GikyAPI/gikyapi-php`](https://packagist.org/packages/GikyAPI/gikyapi-php) | [`GikyAPI/gikyapi-php`](https://github.com/GikyAPI/gikyapi-php) |
| Dart / Flutter (pub.dev) | [`gikyapi`](https://pub.dev/packages/gikyapi) | [`GikyAPI/gikyapi-dart`](https://github.com/GikyAPI/gikyapi-dart) |
| .NET / C# (NuGet) | [`GikyApi`](https://www.nuget.org/packages/GikyApi) | [`GikyAPI/gikyapi-dotnet`](https://github.com/GikyAPI/gikyapi-dotnet) |
| D (DUB) | [`gikyapi`](https://code.dlang.org/packages/gikyapi) | [`GikyAPI/gikyapi-d`](https://github.com/GikyAPI/gikyapi-d) |
| Lua (LuaRocks) | [`gikyapi`](https://luarocks.org/modules/ningmengdev/gikyapi) | [`GikyAPI/gikyapi-lua`](https://github.com/GikyAPI/gikyapi-lua) |
| Swift (Swift Package Index) | [`gikyapi-swift`](https://swiftpackageindex.com/GikyAPI/gikyapi-swift) | [`GikyAPI/gikyapi-swift`](https://github.com/GikyAPI/gikyapi-swift) |
| Nim (Nimble) | [`gikyapi`](https://nimble.directory/pkg/gikyapi) | [`GikyAPI/gikyapi-nim`](https://github.com/GikyAPI/gikyapi-nim) |

## Links

- **Homepage:** [https://gikyapi.com/](https://gikyapi.com/)
- **Client Libraries & API Docs:** [https://gikyapi.com/docs/client-libraries/](https://gikyapi.com/docs/client-libraries/)
- **Model Catalog (54 Live Image, Video & Music Models):** [https://gikyapi.com/models/](https://gikyapi.com/models/)
- **Hosted & Local MCP Guide:** [https://gikyapi.com/docs/mcp/](https://gikyapi.com/docs/mcp/)
- **Pay-As-You-Go Pricing:** [https://gikyapi.com/pricing/](https://gikyapi.com/pricing/)

