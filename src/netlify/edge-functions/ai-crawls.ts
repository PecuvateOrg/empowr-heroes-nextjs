// Counts page fetches by AI tools (ChatGPT, Claude, Perplexity and others).
// They never run JavaScript, so browser analytics can't see them. This runs at
// the edge, lets the page through unchanged, and for a known AI user agent
// records one empty blob whose key carries day / agent / status / path.
// Nothing about the visitor is stored. It fails open: any error is ignored.
// Keep AGENTS in step with the shared list in the workspace's ai_crawls.py.
import type { Config, Context } from "@netlify/edge-functions";
import { getStore } from "@netlify/blobs";

const AGENTS = [
  "ChatGPT-User", "OAI-SearchBot", "GPTBot",
  "Claude-User", "Claude-SearchBot", "ClaudeBot",
  "Perplexity-User", "PerplexityBot",
  "MistralAI-User", "DuckAssistBot",
  "Applebot-Extended", "Amazonbot",
  "Bytespider", "CCBot", "meta-externalagent",
];

function match(ua: string): string | undefined {
  const lower = ua.toLowerCase();
  return AGENTS.find((a) => lower.includes(a.toLowerCase()));
}

export default async (request: Request, context: Context) => {
  const agent = match(request.headers.get("user-agent") ?? "");
  if (!agent) return; // not an AI tool: carry on as normal
  const response = await context.next();
  try {
    const url = new URL(request.url);
    const day = new Date().toISOString().slice(0, 10);
    const path = encodeURIComponent(url.pathname.slice(0, 200));
    const key = `${day}/${agent}/${response.status}/${path}/${crypto.randomUUID()}`;
    const write = getStore("ai-crawls").set(key, "").catch(() => {});
    if (typeof context.waitUntil === "function") context.waitUntil(write);
    else await write;
  } catch {
    // never break a page for a count
  }
  return response;
};

export const config: Config = {
  path: "/*",
  excludedPath: ["/api/*", "/.netlify/*", "/_astro/*", "/_next/*"],
  excludedPattern: "\\.(js|mjs|css|map|png|jpe?g|gif|svg|webp|avif|ico|woff2?|ttf|mp4|webm|pdf)$",
};
