import { normalizeExternalResult } from "./searchContract.mjs";

export const EXTERNAL_SEARCH_LIMITS = Object.freeze({
  timeoutMs: 5_000,
  resultCount: 8,
  queryChars: 240,
  responseBytes: 256 * 1024,
});

const DEFAULT_ENDPOINT = "https://api.example.invalid/search";
const DEFAULT_PROVIDER = "custom-json";

function safeEndpoint(value) {
  if (typeof value !== "string" || value.length > 2048) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password || url.hash) return null;
    return url;
  } catch {
    return null;
  }
}

function boundedText(value, max) {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";
}

function parseResult(item, provider, retrievedAt) {
  if (!item || typeof item !== "object" || Array.isArray(item)) return null;
  const title = boundedText(item.title, 180);
  const url = typeof item.url === "string" ? item.url : typeof item.link === "string" ? item.link : "";
  const result = normalizeExternalResult({
    id: item.id,
    title,
    snippet: boundedText(item.snippet ?? item.description, 600),
    url,
    score: Number.isFinite(Number(item.score)) ? Number(item.score) : 0,
  }, { provider, retrievedAt });
  if (!result) return null;
  // Citation fields are generated from the validated canonical URL, not trusted
  // from a provider supplied domain or display label.
  return {
    ...result,
    citation: {
      label: result.domain,
      url: result.url,
      retrievedAt: result.retrievedAt,
    },
  };
}

async function readJsonBounded(response, maxBytes) {
  const type = response.headers?.get?.("content-type") || "";
  if (!/^application\/json(?:\s*;|$)/i.test(type)) throw new Error("provider_invalid_content_type");
  const declared = response.headers?.get?.("content-length");
  if (declared && /^\d+$/.test(declared) && Number(declared) > maxBytes) throw new Error("provider_response_too_large");
  if (!response.body?.getReader) throw new Error("provider_empty_response");

  const reader = response.body.getReader();
  const chunks = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        try { await reader.cancel(); } catch {}
        throw new Error("provider_response_too_large");
      }
      chunks.push(value);
    }
  } finally {
    try { reader.releaseLock(); } catch {}
  }

  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  let parsed;
  try {
    parsed = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch {
    throw new Error("provider_invalid_json");
  }
  return parsed;
}

/**
 * Create a server-only adapter for a provider with a JSON response shaped as
 * { results: [{ title, url|link, snippet|description, score?, id? }] }.
 * No user identity/profile/learning-history data is accepted or forwarded.
 */
export function createExternalSearchAdapter({
  endpoint = process.env.WEB_SEARCH_ENDPOINT || DEFAULT_ENDPOINT,
  apiKey = process.env.WEB_SEARCH_API_KEY || "",
  provider = process.env.WEB_SEARCH_PROVIDER || DEFAULT_PROVIDER,
  fetchImpl = globalThis.fetch,
  now = () => new Date(),
  timeoutMs = EXTERNAL_SEARCH_LIMITS.timeoutMs,
  maxResponseBytes = EXTERNAL_SEARCH_LIMITS.responseBytes,
} = {}) {
  const parsedEndpoint = safeEndpoint(endpoint);
  if (!parsedEndpoint) throw new TypeError("External search endpoint must be a credential-free HTTPS URL.");
  if (typeof fetchImpl !== "function") throw new TypeError("A fetch implementation is required.");

  return async function searchExternalWeb(rawQuery) {
    if (typeof rawQuery !== "string") return { ok: false, status: "invalid_query", results: [] };
    const normalisedQuery = rawQuery.replace(/\\s+/g, " ").trim();
    if (!normalisedQuery || normalisedQuery.length > EXTERNAL_SEARCH_LIMITS.queryChars) {
      return { ok: false, status: "invalid_query", results: [] };
    }
    const query = normalisedQuery.replace(/\\s+/g, " ");
    if (!apiKey || apiKey.length > 4096) return { ok: false, status: "provider_unconfigured", results: [] };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetchImpl(parsedEndpoint.toString(), {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({ query, limit: EXTERNAL_SEARCH_LIMITS.resultCount }),
        signal: controller.signal,
        redirect: "error",
        cache: "no-store",
      });
      if (!response.ok) return { ok: false, status: "provider_unavailable", results: [] };
      const payload = await readJsonBounded(response, maxResponseBytes);
      const rows = Array.isArray(payload) ? payload : payload?.results;
      if (!Array.isArray(rows)) return { ok: false, status: "provider_invalid_response", results: [] };

      const retrievedAt = now();
      const results = rows
        .slice(0, EXTERNAL_SEARCH_LIMITS.resultCount * 3)
        .map((item) => parseResult(item, provider, retrievedAt))
        .filter(Boolean)
        .slice(0, EXTERNAL_SEARCH_LIMITS.resultCount);
      return { ok: true, status: results.length ? "ok" : "empty", results };
    } catch (error) {
      return {
        ok: false,
        status: error?.name === "AbortError" ? "provider_timeout" : "provider_unavailable",
        results: [],
      };
    } finally {
      clearTimeout(timeoutId);
    }
  };
}
