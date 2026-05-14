import type { Lang } from "@/app/HomeClient";

const t = {
  en: {
    sub: "Sydney based. Friends first. Pickleball always.",
    rights: "© 2025 Pick Thu Lang Thang Pickleball Club",
  },
  vi: {
    sub: "Gốc Sydney. Bạn bè là trên hết. Pickleball mãi mãi.",
    rights: "© 2025 Pick Thu Lang Thang Pickleball Club",
  },
};

interface Props { lang: Lang; }

export default function Footer({ lang }: Props) {
  const tx = t[lang];

  return (
    <footer className="bg-[#0d1f15] py-12 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <p className="font-body font-900 text-white text-sm tracking-wide mb-1">Pick Thu Lang Thang</p>
          <p className="font-body text-white/40 text-xs">{tx.sub}</p>
        </div>
        <p className="font-body text-white/30 text-xs">{tx.rights}</p>
      </div>
    </footer>
  );
}
