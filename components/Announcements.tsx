import type { Lang } from "@/app/HomeClient";
import type { Announcement } from "@prisma/client";

const sectionLabel = { en: "ANNOUNCEMENTS", vi: "THÔNG BÁO" };

interface Props { lang: Lang; data: Announcement[]; }

export default function Announcements({ lang, data }: Props) {
  const isEn = lang === "en";

  return (
    <section id="announcements" className="section-pad max-w-7xl mx-auto">
      <div className="flex items-start gap-6 md:gap-10">
        <div className="shrink-0 pt-1">
          <h2 className="font-marker text-forest text-2xl md:text-3xl whitespace-nowrap flex items-center gap-2">
            {sectionLabel[lang]}
            <span className="text-xl">〜</span>
          </h2>
          <div className="h-1 w-16 bg-yellow-accent mt-1 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 flex-1">
          {data.map((card) => {
            const tag = isEn ? card.tagEn : card.tagVi;
            const title = isEn ? card.titleEn : card.titleVi;
            const body = isEn ? card.bodyEn : card.bodyVi;
            const cta = isEn ? card.ctaEn : card.ctaVi;

            return (
              <div
                key={card.id}
                className="bg-[#FDFAF4] rounded-2xl border border-forest/10 p-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
              >
                {tag && (
                  <span className="absolute top-3 left-3 bg-pickle text-forest text-[10px] font-body font-900 px-2 py-0.5 rounded-full uppercase tracking-wide">
                    {tag}
                  </span>
                )}

                <div className={`text-2xl mb-3 ${tag ? "mt-5" : ""}`}>{card.icon}</div>

                <h3 className="font-body font-900 text-forest text-sm md:text-base leading-snug mb-2">
                  {title}
                </h3>

                {card.imageSrc && (
                  <div className="w-full h-20 rounded-xl overflow-hidden mb-2 bg-forest/10">
                    <img
                      src={card.imageSrc}
                      alt={card.imageAlt || ""}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                    />
                  </div>
                )}

                <p className="font-body text-forest/70 text-xs md:text-sm leading-relaxed">{body}</p>
                {cta && (
                  <p className="font-body font-800 text-forest text-xs mt-2 hover:text-forest-light cursor-pointer">
                    {cta}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
