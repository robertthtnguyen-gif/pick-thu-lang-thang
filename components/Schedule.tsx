import type { Lang } from "@/app/HomeClient";
import type { ScheduleSession } from "@prisma/client";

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
                      <span className="text-2xl">{s.icon}</span>
                    </div>
                    <h3 className="font-body font-900 text-forest text-lg leading-tight mb-3">
                      {isEn ? s.titleEn : s.titleVi}
                    </h3>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-forest/70 text-sm">
                        <span className="text-base">📍</span>
                        <span className="font-body font-600">{s.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-forest/70 text-sm">
                        <span className="text-base">🕐</span>
                        <span className="font-body font-600">{isEn ? s.timeEn : s.timeVi}</span>
                      </div>
                      <div className="flex items-center gap-2 text-forest/70 text-sm">
                        <span className="text-base">📊</span>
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
