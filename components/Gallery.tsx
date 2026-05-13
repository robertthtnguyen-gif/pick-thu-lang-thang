import type { Lang } from "@/app/HomeClient";
import type { GalleryPhoto } from "@prisma/client";

const t = {
  en: { section: "GALLERY", viewAll: "VIEW ALL PHOTOS →" },
  vi: { section: "GALLERY", viewAll: "XEM TẤT CẢ ẢNH →" },
};

const placeholderColors = [
  "from-forest/30 to-forest/60", "from-pickle/20 to-forest/40",
  "from-yellow-accent/20 to-forest/50", "from-forest/40 to-forest/70",
  "from-pickle/30 to-forest/30",
];

interface Props { lang: Lang; data: GalleryPhoto[]; }

export default function Gallery({ lang, data }: Props) {
  const tx = t[lang];
  const isEn = lang === "en";

  return (
    <section id="gallery" className="section-pad bg-cream-dark">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-marker text-forest text-2xl md:text-3xl flex items-center gap-2">
              {tx.section}<span className="text-xl">〜</span>
            </h2>
            <div className="h-1 w-16 bg-yellow-accent mt-1 rounded-full" />
          </div>
          <button className="font-body font-900 text-forest text-xs md:text-sm tracking-widest hover:text-forest-light underline underline-offset-4 decoration-pickle">
            {tx.viewAll}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 md:gap-3">
          {data.map((p, i) => (
            <div
              key={p.id}
              className={`relative overflow-hidden rounded-xl group cursor-pointer ${i === 0 ? "col-span-2 sm:col-span-1" : ""}`}
              style={{ aspectRatio: "4/3" }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${placeholderColors[i % placeholderColors.length]} flex items-center justify-center`}>
                <span className="text-white/30 text-4xl">📸</span>
              </div>
              <img
                src={p.src}
                alt={isEn ? p.altEn : (p.altVi || p.altEn)}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
              />
              <div className="absolute inset-0 bg-forest/0 group-hover:bg-forest/30 transition-all duration-300 flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-2xl">🔍</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
