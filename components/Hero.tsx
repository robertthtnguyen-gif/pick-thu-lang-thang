import type { Lang } from "@/app/HomeClient";
import type { Hero as HeroData } from "@prisma/client";

const defaults = {
  en: {
    line1: "GOOD GAMES.", line2: "BAD JOKES.",
    sub: "Sydney based. Friends first.", sub2: "Pickleball always.",
    badge: "DINKS, DRINKS & CHAOS",
  },
  vi: {
    line1: "CHƠI ĐỈNH.", line2: "JOKE DỞ.",
    sub: "Gốc Sydney. Bạn bè là trên hết.", sub2: "Pickleball mãi mãi.",
    badge: "DINK, NHẬU & LOẠN",
  },
};

interface Props { lang: Lang; data: HeroData | null; }

export default function Hero({ lang, data }: Props) {
  const isEn = lang === "en";
  const tx = {
    line1: (isEn ? data?.line1En : data?.line1Vi) || defaults[lang].line1,
    line2: (isEn ? data?.line2En : data?.line2Vi) || defaults[lang].line2,
    sub:   (isEn ? data?.subEn   : data?.subVi)   || defaults[lang].sub,
    sub2:  (isEn ? data?.sub2En  : data?.sub2Vi)  || defaults[lang].sub2,
    badge: (isEn ? data?.badgeEn : data?.badgeVi) || defaults[lang].badge,
  };
  const imageUrl = data?.imageUrl || "/images/hero-court.jpg";

  return (
    <section id="hero" className="relative w-full overflow-hidden" style={{ minHeight: "580px" }}>

      {/* Rich gradient base — always visible, looks great without a photo */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d1f15] via-[#1C3A2B] to-[#2e5c40]" />

      {/* Subtle court line art on the right half */}
      <div className="absolute inset-y-0 right-0 w-3/5 opacity-[0.07] pointer-events-none">
        <svg viewBox="0 0 600 580" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <rect x="60" y="40" width="480" height="500" fill="none" stroke="white" strokeWidth="5"/>
          <line x1="300" y1="40" x2="300" y2="540" stroke="white" strokeWidth="3"/>
          <line x1="60" y1="185" x2="540" y2="185" stroke="white" strokeWidth="3"/>
          <line x1="60" y1="395" x2="540" y2="395" stroke="white" strokeWidth="3"/>
          <line x1="30" y1="290" x2="570" y2="290" stroke="white" strokeWidth="8"/>
          <ellipse cx="300" cy="290" rx="40" ry="40" fill="none" stroke="white" strokeWidth="3"/>
        </svg>
      </div>

      {/* Background photo — overlays the gradient when it loads */}
      <div
        className="absolute inset-0"
        style={{ backgroundImage: `url('${imageUrl}')`, backgroundSize: "cover", backgroundPosition: "center" }}
      />

      {/* Left-to-right overlay — keeps text readable over both gradient and photo */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0d1f15]/95 via-[#1C3A2B]/75 to-[#1C3A2B]/15" />

      {/* Bottom wave transition */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#F5F0E8" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20 md:py-28 lg:py-36">
        <div className="max-w-xl">
          <h1 className="font-marker text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] mb-5 drop-shadow-lg">
            {tx.line1}<br />{tx.line2}
          </h1>
          <div className="flex items-center gap-4 mt-3">
            <p className="font-pacifico text-[#F5C842] text-xl sm:text-2xl md:text-[1.75rem] leading-relaxed drop-shadow">
              {tx.sub}<br />{tx.sub2}
            </p>
            <div className="h-px w-10 bg-[#F5C842] opacity-70 shrink-0" />
          </div>
        </div>

        {/* Badge */}
        <div className="absolute right-8 md:right-16 lg:right-20 bottom-20 md:bottom-24 rotate-3">
          <div className="bg-[#F5F0E8] border-2 border-[#1C3A2B] rounded-xl px-4 py-3 shadow-2xl max-w-[148px] text-center">
            <p className="font-body font-900 text-[#1C3A2B] text-[13px] leading-snug uppercase tracking-wide">
              {tx.badge}
            </p>
            <span className="text-base text-[#1C3A2B]">♡</span>
          </div>
        </div>
      </div>
    </section>
  );
}
