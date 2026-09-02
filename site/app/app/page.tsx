import { headers } from "next/headers";
import { RelationshipApp } from "@/components/RelationshipApp";
import { chatGPTSignOutPath } from "@/app/chatgpt-auth";

export const dynamic = "force-dynamic";

export default async function AppPage() {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "https";
  return <RelationshipApp logoutPath={chatGPTSignOutPath("/")} mcpEndpoint={protocol + "://" + host + "/api/mcp"} />;
}
