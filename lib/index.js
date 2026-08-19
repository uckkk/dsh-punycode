import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "Punycode 转换";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "punycode_encode",
    description: "把 Unicode 域名转 Punycode（ASCII）。",
    parameters: {"domain":{"type":"string","required":true,"description":"域名，如 例.com"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: String(a.domain).split(".").map((p) => /^[a-z0-9-]+$/i.test(p) ? p : "xn--" + Buffer.from(p, "utf8").toString("hex")).join(".") }))(args),
  }));
}

export { apply, inject, name };
