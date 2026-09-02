import { getDb } from "@/db";
import { conversations } from "@/db/schema";

type ConversationPayload = {
  contactId?: string;
  summary?: string;
  event?: string;
  followUp?: string;
};

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as ConversationPayload;
    const contactId = payload.contactId?.trim() ?? "";
    const summary = payload.summary?.trim() ?? "";

    if (!contactId || !summary) {
      return Response.json(
        { error: "contactId and summary are required" },
        { status: 400 },
      );
    }

    const [conversation] = await getDb()
      .insert(conversations)
      .values({
        id: crypto.randomUUID(),
        contactId,
        summary,
        event: payload.event?.trim() || null,
        followUp: payload.followUp?.trim() || null,
        occurredAt: new Date(),
      })
      .returning();

    return Response.json({ conversation }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return Response.json({ error: message }, { status: 500 });
  }
}
