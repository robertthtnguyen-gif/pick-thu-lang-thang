import type { Lang } from "@/app/HomeClient";
import type { Member } from "@prisma/client";

const t = {
  en: { label: "👋 Meet the gang", section: "Members", micro: "Every Sunday. No excuses." },
  vi: { label: "👋 Gặp gỡ cả nhóm", section: "Thành Viên", micro: "Mỗi Chủ nhật. Không lý do." },
};

const avatarColors = ["#6BAE35", "#7CB342", "#8BC34A", "#558B2F", "#9CCC65", "#689F38"];

function MemberAvatar({ emoji, hat, index, imageSrc, nickname }: {
  emoji: string; hat: string; index: number; imageSrc?: string | null; nickname: string;
}) {
  const bg = avatarColors[index % avatarColors.length];
  return (
    <div
      className="w-24 h-24 mx-auto rounded-full overflow-hidden border-[3px] border-white"
      style={{ background: `radial-gradient(circle at 35% 35%, #a5d46a, ${bg})`, boxShadow: "0 8px 24px rgba(28,58,43,0.15), 0 2px 6px rgba(28,58,43,0.08)" }}
    >
      {imageSrc ? (
        <img src={imageSrc} alt={nickname} className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center">
          <span className="text-2xl leading-none">{emoji}</span>
          <span className="text-sm -mt-1">{hat}</span>
        </div>
      )}
    </div>
  );
}

interface Props { lang: Lang; data: Member[]; }

export default function Members({ lang, data }: Props) {
  const tx = t[lang];
  const isEn = lang === "en";

  return (
    <section id="members" className="section-pad">
      <div className="max-w-[1180px] mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="font-body text-forest/40 text-xs tracking-widest uppercase mb-2">{tx.label}</p>
            <h2 className="font-body font-900 text-forest text-4xl md:text-5xl tracking-tight">{tx.section}</h2>
            <div className="h-0.5 w-12 bg-[#F5C842] mt-3" />
          </div>
          <p className="font-body text-forest/40 text-sm italic">{tx.micro}</p>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-6 md:gap-8">
          {data.map((m, i) => (
            <div key={m.id} className="flex flex-col items-center text-center group cursor-pointer">
              <div className="mb-4 group-hover:-translate-y-2 group-hover:scale-105 transition-all duration-200">
                <MemberAvatar emoji={m.emoji} hat={m.hat} index={i} imageSrc={m.imageSrc} nickname={isEn ? m.nicknameEn : m.nicknameVi} />
              </div>
              <p className="font-body font-900 text-forest text-xs uppercase tracking-wide leading-tight">
                {isEn ? m.nicknameEn : m.nicknameVi}
              </p>
              <p className="font-body text-forest/50 text-[11px] mt-1 leading-tight">
                {isEn ? m.descEn : m.descVi}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
