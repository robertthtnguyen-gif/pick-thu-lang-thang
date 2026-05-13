import { db } from "@/lib/db";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import { sessionOptions, type SessionData } from "@/lib/session";

export async function GET() {
  const items = await db.scheduleSession.findMany({ orderBy: { order: "asc" } });
  return Response.json(items);
}

export async function POST(req: Request) {
  const session = await getIronSession<SessionData>(cookies(), sessionOptions);
  if (!session.isAdmin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const data = await req.json();
  const item = await db.scheduleSession.create({ data });
  return Response.json(item);
}
