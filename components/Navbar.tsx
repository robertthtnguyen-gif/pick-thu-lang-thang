"use client";

import { useState } from "react";
import type { Lang } from "@/app/HomeClient";

const t = {
  en: { home: "HOME", announcements: "ANNOUNCEMENTS", schedule: "SCHEDULE", members: "MEMBERS", gallery: "GALLERY" },
  vi: { home: "TRANG CHỦ", announcements: "THÔNG BÁO", schedule: "LỊCH CHƠI", members: "THÀNH VIÊN", gallery: "ẢNH" },
};

interface Props { lang: Lang; setLang: (l: Lang) => void; }

export default function Navbar({ lang, setLang }: Props) {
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
    <nav className="sticky top-0 z-50 bg-[#FDFAF4] border-b-2 border-forest/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 shrink-0">
            <div className="relative">
              <span className="font-marker text-forest text-xl md:text-2xl leading-none">
                Pick<br />Thu<span className="text-yellow-accent">–</span>
              </span>
            </div>
            <div>
              <div className="font-marker text-forest text-xl md:text-2xl leading-none">
                Lang Thang
              </div>
              <div className="text-[9px] md:text-[10px] font-body font-800 tracking-widest text-forest/60 uppercase">
                Pickleball Club
              </div>
            </div>
            <svg className="w-9 h-9 md:w-11 md:h-11 ml-1 shrink-0" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="22" cy="22" r="20" fill="#F5C842" stroke="#1C3A2B" strokeWidth="2.5"/>
              <circle cx="15" cy="16" r="3" fill="#1C3A2B"/>
              <circle cx="29" cy="16" r="3" fill="#1C3A2B"/>
              <circle cx="22" cy="28" r="3" fill="#1C3A2B"/>
              <path d="M10 22 Q22 18 34 22" stroke="#1C3A2B" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
            </svg>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="font-body font-800 text-[11px] tracking-widest text-forest hover:text-forest-light transition-colors relative group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pickle group-hover:w-full transition-all duration-200" />
              </a>
            ))}
          </div>

          {/* Lang toggle + hamburger */}
          <div className="flex items-center gap-2">
            <div className="flex rounded-full border-2 border-forest overflow-hidden text-[10px] md:text-xs font-body font-800">
              <button
                onClick={() => setLang("en")}
                className={`px-3 py-1.5 transition-colors ${lang === "en" ? "bg-forest text-[#F5F0E8]" : "bg-transparent text-forest hover:bg-forest/10"}`}
              >
                ENGLISH
              </button>
              <button
                onClick={() => setLang("vi")}
                className={`px-3 py-1.5 transition-colors ${lang === "vi" ? "bg-forest text-[#F5F0E8]" : "bg-transparent text-forest hover:bg-forest/10"}`}
              >
                TIẾNG VIỆT
              </button>
            </div>

            {/* Hamburger */}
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

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 border-t border-forest/10 pt-3 space-y-2">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="block font-body font-800 text-sm tracking-widest text-forest py-2 hover:text-forest-light"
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
