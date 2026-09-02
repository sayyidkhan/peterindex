import { desc } from "drizzle-orm";
import { getDb } from "@/db";
import { contacts } from "@/db/schema";

type ContactPayload = {
  name?: string;
  role?: string;
  company?: string;
  linkedinUrl?: string;
  bio?: string;
  skills?: string[];
  interests?: string[];
  needs?: string[];
};

export async function GET() {
  try {
    const rows = await getDb()
      .select()
      .from(contacts)
      .orderBy(desc(contacts.createdAt));

    return Response.json({ contacts: rows });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return Response.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as ContactPayload;
    const name = payload.name?.trim() ?? "";
    const role = payload.role?.trim() ?? "";
    const company = payload.company?.trim() ?? "";

    if (!name || !role || !company) {
      return Response.json(
        { error: "name, role, and company are required" },
        { status: 400 },
      );
    }

    const [contact] = await getDb()
      .insert(contacts)
      .values({
        id: crypto.randomUUID(),
        name,
        role,
        company,
        linkedinUrl: payload.linkedinUrl?.trim() || null,
        bio: payload.bio?.trim() || null,
        skills: JSON.stringify(payload.skills ?? []),
        interests: JSON.stringify(payload.interests ?? []),
        needs: JSON.stringify(payload.needs ?? []),
        createdAt: new Date(),
      })
      .returning();

    return Response.json({ contact }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return Response.json({ error: message }, { status: 500 });
  }
}
