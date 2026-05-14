import type { Lang } from "@/app/HomeClient";
import type { Hero as HeroData } from "@prisma/client";

const defaults = {
  en: { line1: "Good games.", line2: "Bad jokes.", sub: "Sydney based. Friends first.", sub2: "Pickleball always." },
  vi: { line1: "Chơi đỉnh.", line2: "Joke dở.", sub: "Gốc Sydney. Bạn bè là trên hết.", sub2: "Pickleball mãi mãi." },
};

interface Props { lang: Lang; data: HeroData | null; }

export default function Hero({ lang, data }: Props) {
  const isEn = lang === "en";
  const tx = {
    line1: (isEn ? data?.line1En : data?.line1Vi) || defaults[lang].line1,
    line2: (isEn ? data?.line2En : data?.line2Vi) || defaults[lang].line2,
    sub:   (isEn ? data?.subEn   : data?.subVi)   || defaults[lang].sub,
    sub2:  (isEn ? data?.sub2En  : data?.sub2Vi)  || defaults[lang].sub2,
  };
  const imageUrl = data?.imageUrl || null;

  return (
    <section id="hero" className="bg-[#F5F0E8]">
      <div className="max-w-[1180px] mx-auto px-6 flex flex-col-reverse md:flex-row md:items-stretch gap-8 md:gap-14 lg:gap-20 py-12 md:py-20">

        {/* Left: text */}
        <div className="md:shrink-0 md:w-[45%] flex flex-col justify-center">
          <div className="inline-flex items-center gap-1.5 bg-[#F5C842] text-[#1C3A2B] text-[10px] font-body font-900 px-3 py-1.5 rounded-full uppercase tracking-widest mb-6 self-start">
            🏓 Sydney Pickleball Club
          </div>

          <h1 className="font-marker text-[#1C3A2B] leading-[1.02] mb-5" style={{ fontSize: "clamp(42px, 7vw, 82px)" }}>
            {tx.line1}<br />{tx.line2}
          </h1>

          <p className="font-body text-[#1C3A2B]/70 text-base md:text-lg leading-relaxed mb-8">
            {tx.sub} {tx.sub2}
          </p>

          <div className="flex items-center gap-6 md:gap-8 mb-10">
            <div>
              <p className="font-body font-900 text-[#1C3A2B] text-2xl md:text-3xl leading-none">20+</p>
              <p className="font-body text-[#1C3A2B]/40 text-[11px] uppercase tracking-widest mt-1.5">
                {isEn ? "Friends" : "Bạn bè"}
              </p>
            </div>
            <div className="w-px h-10 bg-[#1C3A2B]/15" />
            <div>
              <p className="font-body font-900 text-[#1C3A2B] text-2xl md:text-3xl leading-none">3×</p>
              <p className="font-body text-[#1C3A2B]/40 text-[11px] uppercase tracking-widest mt-1.5">
                {isEn ? "Weekly" : "Mỗi tuần"}
              </p>
            </div>
            <div className="w-px h-10 bg-[#1C3A2B]/15" />
            <div>
              <p className="font-body font-900 text-[#1C3A2B] text-2xl md:text-3xl leading-none">100%</p>
              <p className="font-body text-[#1C3A2B]/40 text-[11px] uppercase tracking-widest mt-1.5">
                Chaos 🎉
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <a href="#schedule" className="bg-[#1C3A2B] text-white font-body font-900 text-sm px-7 py-3.5 rounded-full hover:bg-[#2A5240] transition-colors shadow-lg shadow-[#1C3A2B]/20">
              {isEn ? "View Schedule" : "Xem Lịch"}
            </a>
            <a href="#gallery" className="border-2 border-[#1C3A2B] text-[#1C3A2B] font-body font-900 text-sm px-7 py-3.5 rounded-full hover:bg-[#1C3A2B]/5 transition-colors">
              {isEn ? "See Gallery" : "Xem Ảnh"}
            </a>
          </div>
        </div>

        {/* Right: image card */}
        <div className="flex-1 relative py-2 md:py-4" style={{ minHeight: "260px" }}>
          <div className="absolute -top-4 -left-8 w-20 h-20 md:w-28 md:h-28 bg-[#F5C842] rounded-full opacity-50 pointer-events-none" />
          <div className="absolute -bottom-4 -right-6 w-12 h-12 md:w-16 md:h-16 bg-[#F5C842] rounded-full opacity-30 pointer-events-none" />
          <div className="absolute top-1/2 -right-4 w-6 h-6 md:w-8 md:h-8 bg-[#6BAE35] rounded-full opacity-40 pointer-events-none" />
          <div className="relative z-10 rounded-3xl overflow-hidden w-full h-full bg-[#1C3A2B]/10"
            style={{ transform: "rotate(1.5deg)", boxShadow: "0 32px 80px rgba(28,58,43,0.22), 0 8px 24px rgba(28,58,43,0.12)" }}>
            {imageUrl ? (
              <img src={imageUrl} alt="Pick Thu Lang Thang" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-3">
                <span className="text-5xl">🏓</span>
                <p className="font-body text-[#1C3A2B]/30 text-sm">Upload a photo via admin</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
