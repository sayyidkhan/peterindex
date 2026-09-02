import { and, eq, isNull } from "drizzle-orm";
import { getChatGPTUser } from "@/app/chatgpt-auth";
import { getDb } from "@/db";
import { mcpApiKeys } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getChatGPTUser();
  if (!user) return Response.json({ error: "Sign in to manage MCP access." }, { status: 401 });

  const [key] = await getDb()
    .select({ createdAt: mcpApiKeys.createdAt, lastUsedAt: mcpApiKeys.lastUsedAt })
    .from(mcpApiKeys)
    .where(and(eq(mcpApiKeys.ownerEmail, user.email), isNull(mcpApiKeys.revokedAt)))
    .limit(1);

  return Response.json({ configured: Boolean(key), key });
}

export async function POST() {
  const user = await getChatGPTUser();
  if (!user) return Response.json({ error: "Sign in to create an MCP key." }, { status: 401 });

  const db = getDb();
  await db
    .update(mcpApiKeys)
    .set({ revokedAt: new Date() })
    .where(and(eq(mcpApiKeys.ownerEmail, user.email), isNull(mcpApiKeys.revokedAt)));

  const apiKey = "pi_mcp_" + crypto.randomUUID().replaceAll("-", "");
  await db.insert(mcpApiKeys).values({
    id: crypto.randomUUID(),
    ownerEmail: user.email,
    tokenHash: await hashToken(apiKey),
    createdAt: new Date(),
  });

  return Response.json({ apiKey }, { status: 201 });
}

async function hashToken(token: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}
