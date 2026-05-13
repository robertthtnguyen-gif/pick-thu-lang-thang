import { db } from "@/lib/db";

export async function GET() {
  const [hero, announcements, sessions, members, photos] = await Promise.all([
    db.hero.findFirst(),
    db.announcement.findMany({ orderBy: { order: "asc" } }),
    db.scheduleSession.findMany({ orderBy: { order: "asc" } }),
    db.member.findMany({ orderBy: { order: "asc" } }),
    db.galleryPhoto.findMany({ orderBy: { order: "asc" } }),
  ]);

  return Response.json({ hero, announcements, sessions, members, photos });
}
