"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Announcements from "@/components/Announcements";
import Schedule from "@/components/Schedule";
import Members from "@/components/Members";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import type {
  Hero as HeroData,
  Announcement,
  ScheduleSession,
  Member,
  GalleryPhoto,
  GalleryCategory,
} from "@prisma/client";

export type Lang = "en" | "vi";

interface Props {
  hero: HeroData | null;
  announcements: Announcement[];
  sessions: ScheduleSession[];
  members: Member[];
  photos: GalleryPhoto[];
  categories: GalleryCategory[];
}

export default function HomeClient({ hero, announcements, sessions, members, photos, categories }: Props) {
  const [lang, setLang] = useState<Lang>("en");

  return (
    <main className="bg-cream min-h-screen font-body max-w-[1440px] mx-auto overflow-hidden">
      <Navbar lang={lang} setLang={setLang} logoUrl={hero?.logoUrl} />
      <Hero lang={lang} data={hero} />
      <Announcements lang={lang} data={announcements} />
      <Schedule lang={lang} data={sessions} />
      <Members lang={lang} data={members} />
      <Gallery lang={lang} data={photos} categories={categories} />
      <Footer lang={lang} />
    </main>
  );
}
