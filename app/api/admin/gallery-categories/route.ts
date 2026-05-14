import { db } from "@/lib/db";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import { sessionOptions, type SessionData } from "@/lib/session";

export async function GET() {
  const items = await db.galleryCategory.findMany({ orderBy: { order: "asc" } });
  return Response.json(items);
}

export async function POST(req: Request) {
  const session = await getIronSession<SessionData>(cookies(), sessionOptions);
  if (!session.isAdmin) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { name } = await req.json();
  if (!name?.trim()) return Response.json({ error: "Name required" }, { status: 400 });

  const count = await db.galleryCategory.count();
  const item = await db.galleryCategory.create({ data: { name: name.trim(), order: count } });
  return Response.json(item);
}
