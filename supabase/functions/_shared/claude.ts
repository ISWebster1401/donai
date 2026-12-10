// Minimal Anthropic API client. The key lives only as a Supabase secret.
export const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const FAST_MODEL = "claude-haiku-5-5";
const TIMEOUT_MS = 8000;

export type ChatMessage = { role: "user" | "assistant"; content: string };

export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
  });
}

export async function callClaude(system: string, messages: ChatMessage[], maxTokens = 600): Promise<string> {
  const apiKey = Deno.env.get("ANTHROPIC_API_KEY");
  if (!apiKey) throw new Error("Missing ANTHROPIC_API_KEY");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      signal: controller.signal,
      headers: { "x-api-key": apiKey, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      // Thinking is disabled: these are short, latency-sensitive extraction/answer tasks.
      body: JSON.stringify({ model: FAST_MODEL, max_tokens: maxTokens, system, messages, thinking: { type: "disabled" } }),
    });
    if (!res.ok) throw new Error(`Anthropic ${res.status}: ${await res.text()}`);
    const data = await res.json();
    const textBlock = data.content?.find((block: { type: string }) => block.type === "text");
    return textBlock?.text ?? "";
  } finally {
    clearTimeout(timer);
  }
}
