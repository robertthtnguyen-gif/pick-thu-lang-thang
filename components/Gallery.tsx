import type { Lang } from "@/app/HomeClient";
import type { GalleryPhoto } from "@prisma/client";

const t = {
  en: { label: "📸 Moments", section: "Gallery", viewAll: "View all photos →" },
  vi: { label: "📸 Khoảnh khắc", section: "Thư Viện Ảnh", viewAll: "Xem tất cả ảnh →" },
};

interface Props { lang: Lang; data: GalleryPhoto[]; }

export default function Gallery({ lang, data }: Props) {
  const tx = t[lang];
  const isEn = lang === "en";
  const first = data[0];
  const rest = data.slice(1, 5);

  return (
    <section id="gallery" className="section-pad bg-[#F0EDE5]">
      <div className="max-w-[1180px] mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="font-body text-forest/40 text-xs tracking-widest uppercase mb-2">{tx.label}</p>
            <h2 className="font-body font-900 text-forest text-4xl md:text-5xl tracking-tight">{tx.section}</h2>
            <div className="h-0.5 w-12 bg-[#F5C842] mt-3" />
          </div>
          <button className="font-body text-forest/50 text-sm hover:text-forest transition-colors">
            {tx.viewAll}
          </button>
        </div>

        {data.length === 0 ? (
          <div className="h-80 bg-forest/5 rounded-3xl flex items-center justify-center text-forest/30 font-body text-sm">
            No photos yet — upload some via admin
          </div>
        ) : (
          <div className="flex gap-3" style={{ height: "580px" }}>
            {first && (
              <div className="relative overflow-hidden rounded-3xl bg-forest/5 cursor-pointer group shrink-0" style={{ width: "55%" }}>
                <img
                  src={first.src}
                  alt={isEn ? first.altEn : (first.altVi || first.altEn)}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
              </div>
            )}
            {rest.length > 0 && (
              <div className="flex-1 grid grid-cols-2 gap-3">
                {rest.map((p) => (
                  <div key={p.id} className="relative overflow-hidden rounded-2xl bg-forest/5 cursor-pointer group">
                    <img
                      src={p.src}
                      alt={isEn ? p.altEn : (p.altVi || p.altEn)}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
