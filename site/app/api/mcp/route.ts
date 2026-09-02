// The Worker intercepts this declared route to provide the MCP Streamable HTTP handler.
export async function POST() {
  return new Response("MCP is handled by the PeterIndex Worker.", { status: 501 });
}
