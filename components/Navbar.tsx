"use client";

import { useState } from "react";
import type { Lang } from "@/app/HomeClient";

const t = {
  en: { home: "HOME", announcements: "ANNOUNCEMENTS", schedule: "SCHEDULE", members: "MEMBERS", gallery: "GALLERY" },
  vi: { home: "TRANG CHỦ", announcements: "THÔNG BÁO", schedule: "LỊCH CHƠI", members: "THÀNH VIÊN", gallery: "ẢNH" },
};

interface Props { lang: Lang; setLang: (l: Lang) => void; logoUrl?: string | null; }

export default function Navbar({ lang, setLang, logoUrl }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const tx = t[lang];

  const links = [
    { label: tx.home, href: "#hero" },
    { label: tx.announcements, href: "#announcements" },
    { label: tx.schedule, href: "#schedule" },
    { label: tx.members, href: "#members" },
    { label: tx.gallery, href: "#gallery" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#FDFAF4] border-b border-forest/10">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
        <div className="flex items-center h-[76px]">

          <a href="#hero" className="shrink-0">
            {logoUrl ? (
              <img src={logoUrl} alt="Pick Thu Lang Thang" style={{ width: "90px", height: "auto", objectFit: "contain" }} />
            ) : (
              <div className="leading-none">
                <div className="font-marker text-forest text-xl leading-none">Pick Thu–</div>
                <div className="font-marker text-forest text-xl leading-none">Lang Thang</div>
                <div className="text-[8px] font-body tracking-[0.2em] text-forest/50 uppercase">Pickleball Club</div>
              </div>
            )}
          </a>

          <div className="hidden md:flex flex-1 justify-center items-center gap-7">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="font-body font-800 text-[11px] tracking-widest text-forest/70 hover:text-forest transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="shrink-0 flex items-center gap-2">
            <div className="flex rounded-full border border-forest/30 overflow-hidden text-[10px] font-body font-800">
              <button
                onClick={() => setLang("en")}
                className={`px-3 py-1.5 transition-colors ${lang === "en" ? "bg-forest text-white" : "bg-transparent text-forest hover:bg-forest/5"}`}
              >
                EN
              </button>
              <button
                onClick={() => setLang("vi")}
                className={`px-3 py-1.5 transition-colors ${lang === "vi" ? "bg-forest text-white" : "bg-transparent text-forest hover:bg-forest/5"}`}
              >
                VI
              </button>
            </div>

            <button
              className="md:hidden p-2 text-forest"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <div className="w-5 space-y-1.5">
                <span className={`block h-0.5 bg-forest transition-transform ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
                <span className={`block h-0.5 bg-forest transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
                <span className={`block h-0.5 bg-forest transition-transform ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
              </div>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden pb-4 border-t border-forest/10 pt-3 space-y-1">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="block font-body font-800 text-sm tracking-widest text-forest/70 py-2 hover:text-forest"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
