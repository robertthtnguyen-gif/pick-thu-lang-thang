import { db } from "@/lib/db";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import { sessionOptions, type SessionData } from "@/lib/session";

async function requireAdmin() {
  const session = await getIronSession<SessionData>(cookies(), sessionOptions);
  if (!session.isAdmin) throw new Error("Unauthorized");
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try { await requireAdmin(); } catch {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const data = await req.json();
  const item = await db.scheduleSession.update({
    where: { id: Number(params.id) },
    data,
  });
  return Response.json(item);
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  try { await requireAdmin(); } catch {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  await db.scheduleSession.delete({ where: { id: Number(params.id) } });
  return Response.json({ ok: true });
}
