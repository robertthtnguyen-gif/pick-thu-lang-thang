import type { Lang } from "@/app/HomeClient";
import type { Member } from "@prisma/client";

const t = {
  en: { section: "MEMBERS", taglines: ["The legends.", "The chaos.", "The family."], heart: "♡" },
  vi: { section: "THÀNH VIÊN", taglines: ["Huyền thoại.", "Hỗn loạn.", "Gia đình."], heart: "♡" },
};

const avatarColors = ["#6BAE35", "#7CB342", "#8BC34A", "#558B2F", "#9CCC65", "#689F38"];

function PickleAvatar({ emoji, hat, index, imageSrc }: {
  emoji: string; hat: string; index: number; imageSrc?: string | null;
}) {
  const bg = avatarColors[index % avatarColors.length];

  return (
    <div className="relative w-20 h-20 mx-auto">
      <div
        className="w-full h-full rounded-full flex flex-col items-center justify-center text-3xl border-3 border-forest shadow-md overflow-hidden"
        style={{ background: `radial-gradient(circle at 35% 35%, #a5d46a, ${bg})`, borderWidth: 3 }}
      >
        {imageSrc ? (
          <img src={imageSrc} alt="" className="w-full h-full object-cover" />
        ) : (
          <>
            <span className="text-lg leading-none">{emoji}</span>
            <span className="text-xs -mt-1">{hat}</span>
          </>
        )}
      </div>
      <div className="absolute top-2 left-2 w-4 h-4 rounded-full opacity-40" style={{ background: "white" }} />
    </div>
  );
}

interface Props { lang: Lang; data: Member[]; }

export default function Members({ lang, data }: Props) {
  const tx = t[lang];
  const isEn = lang === "en";

  return (
    <section id="members" className="section-pad max-w-7xl mx-auto">
      <div className="flex items-start gap-6 md:gap-10">
        <div className="shrink-0 pt-1 min-w-[100px] md:min-w-[140px]">
          <h2 className="font-marker text-forest text-2xl md:text-3xl flex items-center gap-2">
            {tx.section}<span className="text-xl">〜</span>
          </h2>
          <div className="h-1 w-16 bg-yellow-accent mt-1 rounded-full mb-4" />
          <div className="space-y-0.5">
            {tx.taglines.map((line, i) => (
              <p key={i} className="font-body font-600 text-forest/70 text-sm">{line}</p>
            ))}
            <p className="text-lg mt-1">{tx.heart}</p>
          </div>
        </div>

        <div className="flex-1 relative">
          <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-4 md:gap-6">
            {data.map((m, i) => (
              <div key={m.id} className="flex flex-col items-center text-center group cursor-pointer">
                <div className="transition-transform group-hover:-translate-y-1 group-hover:scale-105 duration-200">
                  <PickleAvatar emoji={m.emoji} hat={m.hat} index={i} imageSrc={m.imageSrc} />
                </div>
                <p className="font-body font-900 text-forest text-[11px] mt-2 uppercase tracking-wide leading-tight">
                  {isEn ? m.nicknameEn : m.nicknameVi}
                </p>
                <p className="font-body text-forest/60 text-[10px] mt-0.5 leading-tight">
                  {isEn ? m.descEn : m.descVi}
                </p>
              </div>
            ))}
          </div>

          <button className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-forest text-cream flex items-center justify-center shadow-md hover:bg-forest-light transition-colors text-sm">
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
