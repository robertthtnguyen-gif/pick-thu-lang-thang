import { db } from "@/lib/db";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import { sessionOptions, type SessionData } from "@/lib/session";

export async function GET() {
  const hero = await db.hero.findFirst();
  return Response.json(hero);
}

export async function PUT(req: Request) {
  const session = await getIronSession<SessionData>(cookies(), sessionOptions);
  if (!session.isAdmin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const data = await req.json();
  const existing = await db.hero.findFirst();

  const hero = existing
    ? await db.hero.update({ where: { id: existing.id }, data })
    : await db.hero.create({ data });

  return Response.json(hero);
}
