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
    <section id="hero" className="relative w-full overflow-hidden" style={{ minHeight: "520px" }}>
      <div
        className="absolute inset-0 bg-gradient-to-br from-forest via-forest-light to-[#3a6b50]"
        style={{ backgroundImage: `url('${imageUrl}')`, backgroundSize: "cover", backgroundPosition: "center" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-forest/90 via-forest/60 to-forest/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest/60 via-transparent to-transparent" />
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#F5F0E8" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
        <div className="max-w-2xl">
          <h1 className="font-marker text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-tight mb-4 drop-shadow-lg">
            {tx.line1}<br />{tx.line2}
          </h1>
          <div className="flex items-center gap-3 mt-2">
            <p className="font-pacifico text-yellow-accent text-xl sm:text-2xl md:text-3xl leading-relaxed drop-shadow">
              {tx.sub}<br />{tx.sub2}
            </p>
            <div className="h-0.5 w-12 bg-yellow-accent opacity-80" />
          </div>
        </div>

        <div className="absolute right-6 md:right-16 lg:right-24 bottom-16 md:bottom-20 rotate-3">
          <div className="bg-cream border-2 border-forest rounded-lg px-4 py-3 shadow-xl max-w-[140px] text-center">
            <p className="font-body font-900 text-forest text-sm leading-tight uppercase tracking-wide">
              {tx.badge}
            </p>
            <span className="text-base">♡</span>
          </div>
        </div>
      </div>
    </section>
  );
}
