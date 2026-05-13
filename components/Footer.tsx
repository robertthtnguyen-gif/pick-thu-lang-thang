import type { Lang } from "@/app/HomeClient";

const t = {
  en: {
    tagline: "Good games. Bad jokes.",
    sub: "Sydney based. Friends first. Pickleball always.",
    rights: "© 2025 Pick Thu Lang Thang Pickleball Club. All rights reserved.",
  },
  vi: {
    tagline: "Chơi đỉnh. Joke dở.",
    sub: "Gốc Sydney. Bạn bè là trên hết. Pickleball mãi mãi.",
    rights: "© 2025 Pick Thu Lang Thang Pickleball Club. Bảo lưu mọi quyền.",
  },
};

interface Props { lang: Lang; }

export default function Footer({ lang }: Props) {
  const tx = t[lang];

  return (
    <footer className="bg-forest text-cream py-10 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo area */}
        <div className="text-center md:text-left">
          <div className="font-marker text-2xl text-cream flex items-center gap-2 justify-center md:justify-start">
            Pick Thu–<span className="text-yellow-accent">Lang Thang</span>
            <span className="text-xl">🏓</span>
          </div>
          <p className="font-pacifico text-yellow-accent text-sm mt-1">{tx.tagline}</p>
          <p className="font-body text-cream/60 text-xs mt-1">{tx.sub}</p>
        </div>

        {/* Center deco */}
        <div className="flex items-center gap-3 opacity-30">
          <div className="h-px w-16 bg-cream" />
          <span className="text-xl">🥒</span>
          <div className="h-px w-16 bg-cream" />
        </div>

        {/* Rights */}
        <p className="font-body text-cream/40 text-xs text-center md:text-right">
          {tx.rights}
        </p>
      </div>
    </footer>
  );
}
