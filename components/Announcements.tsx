import type { Lang } from "@/app/HomeClient";
import type { Announcement } from "@prisma/client";

const sectionLabel = { en: "ANNOUNCEMENTS", vi: "THÔNG BÁO" };

function TrophyIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
      <path d="M4 22h16"/>
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/>
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8" y1="2" x2="8" y2="6"/>
      <line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  );
}

function CameraIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
      <circle cx="12" cy="13" r="4"/>
    </svg>
  );
}

function ShirtIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.57a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.57a2 2 0 0 0-1.34-2.23z"/>
    </svg>
  );
}

const ICON_MAP: Record<string, React.ReactElement> = {
  "🏆": <TrophyIcon />,
  "📅": <CalendarIcon />,
  "📷": <CameraIcon />,
  "👕": <ShirtIcon />,
};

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
            const icon = card.icon ? ICON_MAP[card.icon] : null;
            const hasImage = !!card.imageSrc;

            return (
              <div
                key={card.id}
                className="bg-[#FDFAF4] rounded-2xl border border-forest/10 p-4 shadow-sm hover:shadow-md transition-shadow"
              >
                {tag && (
                  <span className="inline-block bg-pickle text-forest text-[10px] font-body font-900 px-2 py-0.5 rounded-full uppercase tracking-wide mb-2">
                    {tag}
                  </span>
                )}

                <div className="flex items-start gap-2">
                  <div className="flex-1 min-w-0">
                    {!tag && icon && (
                      <div className="text-forest/70 mb-2">{icon}</div>
                    )}
                    <h3 className="font-body font-900 text-forest text-sm md:text-base leading-snug mb-1.5">
                      {title}
                    </h3>
                    <p className="font-body text-forest/70 text-xs md:text-sm leading-relaxed">{body}</p>
                    {cta && (
                      <p className="font-body font-800 text-forest text-xs mt-2 hover:text-forest-light cursor-pointer">
                        {cta}
                      </p>
                    )}
                  </div>

                  {hasImage && (
                    <div className="shrink-0 w-16 h-16 rounded-xl overflow-hidden bg-forest/10 ml-1">
                      <img
                        src={card.imageSrc!}
                        alt={card.imageAlt || ""}
                        className="w-full h-full object-cover"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
