import type { Lang } from "@/app/HomeClient";
import type { GalleryPhoto, GalleryCategory } from "@prisma/client";

const t = {
  en: { label: "📸 Moments", section: "Gallery", more: (n: number) => `+${n} more`, uncategorized: "Other shots" },
  vi: { label: "📸 Khoảnh khắc", section: "Thư Viện Ảnh", more: (n: number) => `+${n} ảnh`, uncategorized: "Ảnh khác" },
};

function categoryIcon(name: string): string {
  const n = name.toLowerCase();
  if (/tournam|compet|cup|champion/.test(n)) return "🏆";
  if (/train|practice|drill|skill/.test(n)) return "💪";
  if (/social|party|drink|dinner|bbq|food/.test(n)) return "🎉";
  if (/sunday|weekend|saturday/.test(n)) return "☀️";
  if (/beginn|newbie|learn/.test(n)) return "🌱";
  if (/advanced|pro|elite/.test(n)) return "⚡";
  if (/trip|travel|away/.test(n)) return "✈️";
  if (/night|evening/.test(n)) return "🌙";
  if (/team|squad|crew/.test(n)) return "👥";
  if (/fun|chaos|crazy/.test(n)) return "🎊";
  if (/court|venue|park/.test(n)) return "🏟️";
  if (/kid|junior|youth/.test(n)) return "🧒";
  return "🏓";
}

interface Props {
  lang: Lang;
  data: GalleryPhoto[];
  categories: GalleryCategory[];
}

export default function Gallery({ lang, data, categories }: Props) {
  const tx = t[lang];
  const isEn = lang === "en";

  type Section = { key: string; label: string; icon: string; photos: GalleryPhoto[] };
  const sections: Section[] = [];

  for (const cat of categories) {
    const photos = data.filter(p => p.category === cat.name);
    if (photos.length === 0) continue;
    sections.push({ key: cat.name, label: cat.name, icon: categoryIcon(cat.name), photos });
  }

  const uncategorized = data.filter(p => !p.category || !categories.find(c => c.name === p.category));
  if (uncategorized.length > 0) {
    sections.push({ key: "__other__", label: tx.uncategorized, icon: "📷", photos: uncategorized });
  }

  const showFlat = sections.length === 0;
  const flatFirst = data[0];
  const flatRest = data.slice(1, 5);

  return (
    <section id="gallery" className="section-pad bg-[#F0EDE5]">
      <div className="max-w-[1180px] mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="font-body text-forest/40 text-xs tracking-widest uppercase mb-2">{tx.label}</p>
            <h2 className="font-body font-900 text-forest text-4xl md:text-5xl tracking-tight">{tx.section}</h2>
            <div className="h-0.5 w-12 bg-[#F5C842] mt-3" />
          </div>
        </div>

        {data.length === 0 ? (
          <div className="h-80 bg-forest/5 rounded-3xl flex items-center justify-center text-forest/30 font-body text-sm">
            No photos yet — upload some via admin
          </div>
        ) : showFlat ? (
          <div className="flex flex-col md:flex-row gap-3 md:h-[580px]">
            {flatFirst && (
              <div className="relative overflow-hidden rounded-3xl bg-forest/5 cursor-pointer group md:shrink-0 md:w-[55%] h-[280px] md:h-auto">
                <img
                  src={flatFirst.src}
                  alt={isEn ? flatFirst.altEn : (flatFirst.altVi || flatFirst.altEn)}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
              </div>
            )}
            {flatRest.length > 0 && (
              <div className="flex-1 grid grid-cols-2 gap-3">
                {flatRest.map(p => (
                  <div key={p.id} className="relative overflow-hidden rounded-2xl bg-forest/5 cursor-pointer group">
                    <img
                      src={p.src}
                      alt={isEn ? p.altEn : (p.altVi || p.altEn)}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-14">
            {sections.map(sec => {
              const preview = sec.photos.slice(0, 4);
              const overflow = sec.photos.length - preview.length;
              return (
                <div key={sec.key}>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-2xl bg-[#1C3A2B] flex items-center justify-center text-xl shadow-md shadow-[#1C3A2B]/20">
                      {sec.icon}
                    </div>
                    <div>
                      <h3 className="font-body font-900 text-forest text-xl leading-none">{sec.label}</h3>
                      <p className="font-body text-forest/40 text-xs mt-0.5">
                        {sec.photos.length} {isEn ? "photos" : "ảnh"}
                      </p>
                    </div>
                    <div className="flex-1 h-px bg-forest/10 ml-2" />
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3" style={{ height: "220px" }}>
                    {preview.map((p, i) => (
                      <div
                        key={p.id}
                        className="relative overflow-hidden bg-forest/5 cursor-pointer group"
                        style={{
                          borderRadius: i === 0 ? "20px 8px 8px 20px" : i === preview.length - 1 ? "8px 20px 20px 8px" : "8px",
                        }}
                      >
                        <img
                          src={p.src}
                          alt={isEn ? p.altEn : (p.altVi || p.altEn)}
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-all duration-300" />
                        {overflow > 0 && i === preview.length - 1 && (
                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <span className="font-body font-900 text-white text-2xl">{tx.more(overflow)}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
