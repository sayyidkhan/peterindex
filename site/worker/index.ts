/** Cloudflare Worker entry point for the vinext-starter template. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import handler from "vinext/server/app-router-entry";

interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  IMAGES: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

type JsonRpcRequest = {
  id?: string | number | null;
  method?: string;
  params?: Record<string, unknown>;
};

type ContactRow = {
  id: string;
  name: string;
  role: string;
  company: string;
  skills: string;
  interests: string;
  needs: string;
};

type NoteRow = {
  summary: string;
  occurred_at: number;
};

// Image security config. SVG sources with .svg extension auto-skip the
// optimization endpoint on the client side (served directly, no proxy).
// To route SVGs through the optimizer (with security headers), set
// dangerouslyAllowSVG: true in next.config.js and uncomment below:
// const imageConfig: ImageConfig = { dangerouslyAllowSVG: true };

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/_vinext/image") {
      const allowedWidths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
      return handleImageOptimization(request, {
        fetchAsset: (path) => env.ASSETS.fetch(new Request(new URL(path, request.url))),
        transformImage: async (body, { width, format, quality }) => {
          const result = await env.IMAGES.input(body).transform(width > 0 ? { width } : {}).output({ format, quality });
          return result.response();
        },
      }, allowedWidths);
    }

    if (url.pathname === "/api/mcp") {
      return handleMcp(request, env);
    }

    return handler.fetch(request, env, ctx);
  },
};

export default worker;

async function handleMcp(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") {
    return new Response("Method not allowed", { status: 405, headers: { allow: "POST" } });
  }

  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token || !(await isValidMcpToken(token, env))) {
    return new Response("Unauthorized", {
      status: 401,
      headers: { "www-authenticate": 'Bearer realm="PeterIndex MCP"' },
    });
  }

  let payload: JsonRpcRequest;
  try {
    payload = (await request.json()) as JsonRpcRequest;
  } catch {
    return rpcError(null, -32700, "Invalid JSON");
  }

  if (payload.method === "initialize") {
    return rpcResult(payload.id ?? null, {
      protocolVersion: "2024-11-05",
      capabilities: { tools: {} },
      serverInfo: { name: "peterindex", version: "0.1.0" },
    });
  }

  if (payload.method === "notifications/initialized") {
    return new Response(null, { status: 202 });
  }

  if (payload.method === "tools/list") {
    return rpcResult(payload.id ?? null, { tools: mcpTools });
  }

  if (payload.method === "tools/call") {
    return callTool(payload, env);
  }

  return rpcError(payload.id ?? null, -32601, "Method not found");
}

const mcpTools = [
  {
    name: "search_people",
    description: "Search PeterIndex contacts by name, role, or company.",
    inputSchema: {
      type: "object",
      properties: { query: { type: "string", description: "Name, role, or company to search for." } },
      required: ["query"],
    },
  },
  {
    name: "get_person_context",
    description: "Get a person's role, company, interests, and saved conversation context.",
    inputSchema: {
      type: "object",
      properties: { name: { type: "string", description: "The full name of the person." } },
      required: ["name"],
    },
  },
];

async function callTool(payload: JsonRpcRequest, env: Env): Promise<Response> {
  const name = typeof payload.params?.name === "string" ? payload.params.name : "";
  const argumentsValue = payload.params?.arguments;
  const args = argumentsValue && typeof argumentsValue === "object" ? argumentsValue as Record<string, unknown> : {};

  if (name === "search_people") {
    const query = typeof args.query === "string" ? args.query.trim() : "";
    if (!query) return toolError(payload.id ?? null, "Provide a search query.");

    const term = "%" + query + "%";
    const { results } = await env.DB.prepare(
      "SELECT id, name, role, company, skills, interests, needs FROM contacts WHERE name LIKE ? OR role LIKE ? OR company LIKE ? ORDER BY created_at DESC LIMIT 10",
    ).bind(term, term, term).all<ContactRow>();

    return toolResult(payload.id ?? null, {
      people: results.map((person) => ({
        name: person.name,
        role: person.role,
        company: person.company,
        skills: parseList(person.skills),
        interests: parseList(person.interests),
        needs: parseList(person.needs),
      })),
    });
  }

  if (name === "get_person_context") {
    const personName = typeof args.name === "string" ? args.name.trim() : "";
    if (!personName) return toolError(payload.id ?? null, "Provide a person's full name.");

    const person = await env.DB.prepare(
      "SELECT id, name, role, company, skills, interests, needs FROM contacts WHERE lower(name) = lower(?) LIMIT 1",
    ).bind(personName).first<ContactRow>();

    if (!person) return toolError(payload.id ?? null, "No matching person was found.");

    const { results: notes } = await env.DB.prepare(
      "SELECT summary, occurred_at FROM conversations WHERE contact_id = ? ORDER BY occurred_at DESC LIMIT 10",
    ).bind(person.id).all<NoteRow>();

    return toolResult(payload.id ?? null, {
      person: {
        name: person.name,
        role: person.role,
        company: person.company,
        skills: parseList(person.skills),
        interests: parseList(person.interests),
        needs: parseList(person.needs),
        notes,
      },
    });
  }

  return toolError(payload.id ?? null, "Unknown tool.");
}

async function isValidMcpToken(token: string, env: Env) {
  const hash = await hashToken(token);
  const key = await env.DB.prepare(
    "SELECT id FROM mcp_api_keys WHERE token_hash = ? AND revoked_at IS NULL LIMIT 1",
  ).bind(hash).first<{ id: string }>();
  if (!key) return false;

  await env.DB.prepare("UPDATE mcp_api_keys SET last_used_at = ? WHERE id = ?")
    .bind(Date.now(), key.id)
    .run();
  return true;
}

async function hashToken(token: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function parseList(value: string) {
  try {
    return JSON.parse(value) as string[];
  } catch {
    return [];
  }
}

function rpcResult(id: string | number | null, result: unknown) {
  return Response.json({ jsonrpc: "2.0", id, result });
}

function rpcError(id: string | number | null, code: number, message: string) {
  return Response.json({ jsonrpc: "2.0", id, error: { code, message } });
}

function toolResult(id: string | number | null, value: unknown) {
  return rpcResult(id, { content: [{ type: "text", text: JSON.stringify(value, null, 2) }] });
}

function toolError(id: string | number | null, message: string) {
  return rpcResult(id, { content: [{ type: "text", text: message }], isError: true });
}
