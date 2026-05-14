import type { Lang } from "@/app/HomeClient";
import type { ScheduleSession } from "@prisma/client";

function PinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  );
}
function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
  );
}
function LevelIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
    </svg>
  );
}

const t = {
  en: { label: "📅 When do we play?", section: "Schedule", viewFull: "View full calendar →", viewDetails: "VIEW DETAILS →" },
  vi: { label: "📅 Khi nào chơi?", section: "Lịch Chơi", viewFull: "Xem toàn bộ lịch →", viewDetails: "XEM CHI TIẾT →" },
};

interface Props { lang: Lang; data: ScheduleSession[]; }

export default function Schedule({ lang, data }: Props) {
  const tx = t[lang];
  const isEn = lang === "en";

  return (
    <section id="schedule" className="section-pad bg-[#F0EDE5]">
      <div className="max-w-[1180px] mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="font-body text-forest/40 text-xs tracking-widest uppercase mb-2">{tx.label}</p>
            <h2 className="font-body font-900 text-forest text-4xl md:text-5xl tracking-tight">{tx.section}</h2>
            <div className="h-0.5 w-12 bg-[#F5C842] mt-3" />
          </div>
          <button className="font-body text-forest/50 text-sm hover:text-forest transition-colors">
            {tx.viewFull}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.map((s) => (
            <div
              key={s.id}
              className="bg-white rounded-2xl overflow-hidden flex flex-col hover:-translate-y-1 transition-all duration-200"
              style={{ boxShadow: "0 4px 20px rgba(28,58,43,0.08), 0 1px 4px rgba(28,58,43,0.04)" }}
            >
              <div className="p-8 flex-1">
                <span className="inline-block bg-[#F5C842] text-[#1C3A2B] text-[10px] font-body font-900 px-3 py-1 rounded-full uppercase tracking-widest mb-5">
                  {isEn ? s.dayEn : s.dayVi}
                </span>
                <h3 className="font-body font-900 text-forest text-2xl leading-tight mb-6">
                  {isEn ? s.titleEn : s.titleVi}
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-forest/50 text-sm">
                    <PinIcon /><span className="font-body">{s.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-forest/50 text-sm">
                    <ClockIcon /><span className="font-body">{isEn ? s.timeEn : s.timeVi}</span>
                  </div>
                  <div className="flex items-center gap-3 text-forest/50 text-sm">
                    <LevelIcon /><span className="font-body">{isEn ? s.levelEn : s.levelVi}</span>
                  </div>
                </div>
              </div>
              <button className="w-full bg-[#1C3A2B] hover:bg-[#2A5240] text-white font-body font-900 text-xs tracking-widest py-4 transition-colors">
                {tx.viewDetails}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
