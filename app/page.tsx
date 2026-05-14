import { db } from "@/lib/db";
import HomeClient from "./HomeClient";

export const dynamic = "force-dynamic";

export default async function Page() {
  const [hero, announcements, sessions, members, photos, categories] = await Promise.all([
    db.hero.findFirst(),
    db.announcement.findMany({ orderBy: { order: "asc" } }),
    db.scheduleSession.findMany({ orderBy: { order: "asc" } }),
    db.member.findMany({ orderBy: { order: "asc" } }),
    db.galleryPhoto.findMany({ orderBy: { order: "asc" } }),
    db.galleryCategory.findMany({ orderBy: { order: "asc" } }),
  ]);

  return (
    <HomeClient
      hero={hero}
      announcements={announcements}
      sessions={sessions}
      members={members}
      photos={photos}
      categories={categories}
    />
  );
}
