import type { Lang } from "@/app/HomeClient";
import type { ScheduleSession } from "@prisma/client";

function PinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  );
}

function LevelIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"/>
      <line x1="12" y1="20" x2="12" y2="4"/>
      <line x1="6" y1="20" x2="6" y2="14"/>
    </svg>
  );
}

function SunIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="12" cy="12" r="5"/>
      <line x1="12" y1="1" x2="12" y2="4"/>
      <line x1="12" y1="20" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22" x2="6.34" y2="6.34"/>
      <line x1="17.66" y1="17.66" x2="19.78" y2="19.78"/>
      <line x1="1" y1="12" x2="4" y2="12"/>
      <line x1="20" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="6.34" y2="17.66"/>
      <line x1="17.66" y1="6.34" x2="19.78" y2="4.22"/>
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/>
    </svg>
  );
}

const SESSION_ICON_MAP: Record<string, React.ReactElement> = {
  "☀️": <SunIcon />,
  "🌙": <MoonIcon />,
  "✨": <SparkleIcon />,
};

const t = {
  en: { section: "SCHEDULE", sub: "Upcoming sessions", viewFull: "VIEW FULL CALENDAR →", viewDetails: "VIEW DETAILS →" },
  vi: { section: "LỊCH CHƠI", sub: "Các buổi sắp tới", viewFull: "XEM TOÀN BỘ LỊCH →", viewDetails: "XEM CHI TIẾT →" },
};

interface Props { lang: Lang; data: ScheduleSession[]; }

export default function Schedule({ lang, data }: Props) {
  const tx = t[lang];
  const isEn = lang === "en";

  return (
    <section id="schedule" className="section-pad bg-cream-dark">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-start gap-6 md:gap-10">
          <div className="shrink-0 pt-1 min-w-[120px] md:min-w-[160px]">
            <h2 className="font-marker text-forest text-2xl md:text-3xl flex items-center gap-2">
              {tx.section}<span className="text-xl">〜</span>
            </h2>
            <div className="h-1 w-16 bg-yellow-accent mt-1 rounded-full mb-3" />
            <p className="font-body text-forest/60 text-sm">{tx.sub}</p>
            <div className="mt-4 text-lg">↘</div>
          </div>

          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.map((s) => (
                <div
                  key={s.id}
                  className="bg-[#FDFAF4] rounded-2xl overflow-hidden border border-forest/10 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 group"
                >
                  <div className="p-4 pb-3">
                    <div className="flex items-center justify-between mb-3">
                      <span className="bg-pickle text-forest text-[11px] font-body font-900 px-2.5 py-1 rounded-full uppercase">
                        {isEn ? s.dayEn : s.dayVi}
                      </span>
                      <span className="text-forest/60">{SESSION_ICON_MAP[s.icon] ?? <span className="text-2xl">{s.icon}</span>}</span>
                    </div>
                    <h3 className="font-body font-900 text-forest text-lg leading-tight mb-3">
                      {isEn ? s.titleEn : s.titleVi}
                    </h3>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-forest/70 text-sm">
                        <span className="shrink-0"><PinIcon /></span>
                        <span className="font-body font-600">{s.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-forest/70 text-sm">
                        <span className="shrink-0"><ClockIcon /></span>
                        <span className="font-body font-600">{isEn ? s.timeEn : s.timeVi}</span>
                      </div>
                      <div className="flex items-center gap-2 text-forest/70 text-sm">
                        <span className="shrink-0"><LevelIcon /></span>
                        <span className="font-body font-600">{isEn ? s.levelEn : s.levelVi}</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-forest group-hover:bg-forest-light transition-colors">
                    <button className="w-full py-3 text-cream font-body font-900 text-xs tracking-widest uppercase">
                      {tx.viewDetails}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-6">
              <button className="font-body font-900 text-forest text-sm tracking-widest hover:text-forest-light underline underline-offset-4 decoration-pickle">
                {tx.viewFull}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
