import type { Lang } from "@/app/HomeClient";
import type { Announcement } from "@prisma/client";

const t = {
  en: { label: "🏓 What's happening?", section: "Announcements" },
  vi: { label: "🏓 Có gì mới?", section: "Thông Báo" },
};

const cardAccents = ["#F5C842", "#6BAE35", "#1C3A2B", "#D4E157"];

function CalendarIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  );
}
function TrophyIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
      <path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/>
    </svg>
  );
}
function CameraIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
      <circle cx="12" cy="13" r="4"/>
    </svg>
  );
}
function ShirtIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.57a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.57a2 2 0 0 0-1.34-2.23z"/>
    </svg>
  );
}

const ICON_MAP: Record<string, React.ReactElement> = {
  "🏆": <TrophyIcon />, "📅": <CalendarIcon />, "📷": <CameraIcon />, "👕": <ShirtIcon />,
};

interface Props { lang: Lang; data: Announcement[]; }

export default function Announcements({ lang, data }: Props) {
  const isEn = lang === "en";
  const tx = t[lang];

  return (
    <section id="announcements" className="section-pad">
      <div className="max-w-[1180px] mx-auto">
        <div className="mb-12">
          <p className="font-body text-forest/40 text-xs tracking-widest uppercase mb-2">{tx.label}</p>
          <h2 className="font-body font-900 text-forest text-4xl md:text-5xl tracking-tight">{tx.section}</h2>
          <div className="h-0.5 w-12 bg-[#F5C842] mt-3" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {data.map((card, idx) => {
            const tag = isEn ? card.tagEn : card.tagVi;
            const title = isEn ? card.titleEn : card.titleVi;
            const body = isEn ? card.bodyEn : card.bodyVi;
            const cta = isEn ? card.ctaEn : card.ctaVi;
            const icon = card.icon ? ICON_MAP[card.icon] : null;
            const accent = cardAccents[idx % cardAccents.length];

            return (
              <div
                key={card.id}
                className="bg-white rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-300"
                style={{ boxShadow: "0 4px 20px rgba(28,58,43,0.08), 0 1px 4px rgba(28,58,43,0.04)" }}
              >
                <div className="overflow-hidden bg-forest/5 relative" style={{ height: "180px" }}>
                  {card.imageSrc ? (
                    <img
                      src={card.imageSrc}
                      alt={card.imageAlt || ""}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const parent = (e.target as HTMLImageElement).parentElement;
                        if (parent) parent.style.background = accent + "22";
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center" style={{ background: accent + "22" }}>
                      <div style={{ color: accent, opacity: 0.7 }}>{icon || <CalendarIcon />}</div>
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: accent }} />
                </div>
                <div className="p-5">
                  {tag && (
                    <span
                      className="inline-block text-[9px] font-body font-900 px-2.5 py-0.5 rounded-full uppercase tracking-widest mb-3 text-[#1C3A2B]"
                      style={{ background: accent }}
                    >
                      {tag}
                    </span>
                  )}
                  <h3 className="font-body font-900 text-forest text-base leading-snug mb-2">{title}</h3>
                  <p className="font-body text-forest/60 text-sm leading-relaxed">{body}</p>
                  {cta && (
                    <p className="font-body font-900 text-forest text-xs mt-4 tracking-wide hover:text-forest-light cursor-pointer">
                      {cta}
                    </p>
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
