import Link from "next/link";
import { Hills } from "@/components/hills";
import { Icon, Orb, Sheet, SheetTitle } from "@/components/ui";
import { magazine, todayArticle } from "@/lib/sample-data";

const tones = ["green", "blue", "clay", "lime"] as const;

export function MagazineView() {
  const rest = magazine.filter((a) => a.slug !== todayArticle.slug);
  return (
    <div className="fade-in">
      <header className="px-5 pt-8 text-center">
        <p className="font-serif text-[20px] italic">Tu revista</p>
        <h1 className="text-[56px] leading-none">Lesen</h1>
      </header>

      <Link href={`/lesen/${todayArticle.slug}`} className="relative mx-5 mt-6 block overflow-hidden rounded-[32px] bg-gradient-to-b from-[#e3ebe9] to-[#d3dde3]">
        <Hills variant="b" className="absolute inset-0 h-full w-full opacity-90" />
        <div className="relative px-5 pb-5 pt-5">
          <span className="rounded-full bg-white/85 px-3 py-1 text-[12px] font-semibold">Heute · {todayArticle.kicker}</span>
          <p className="mt-16 max-w-[85%] font-serif text-[34px] leading-[1.02]">{todayArticle.title}</p>
          <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/85 py-1.5 pl-1.5 pr-4 text-[13px] font-semibold">
            <span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-forest text-lime">
              <Icon name="play" size={13} />
            </span>
            Lesen & hören · {todayArticle.minutes} Min.
          </span>
        </div>
      </Link>

      <Sheet className="mt-5">
        <SheetTitle aside="Archiv">Weitere Texte</SheetTitle>
        <ul>
          {rest.map((a, i) => (
            <li key={a.slug} className={i < rest.length - 1 ? "border-b border-line" : ""}>
              <div className="flex items-center gap-3.5 py-3.5">
                <Orb tone={tones[i % tones.length]} />
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-semibold text-sage">
                    {a.kicker} · {a.level}
                  </p>
                  <p className="font-serif text-[21px] leading-tight">{a.title}</p>
                  <p className="mt-0.5 line-clamp-2 text-[13px] text-sage">{a.intro}</p>
                </div>
                <span className="text-right">
                  <span className="block font-serif text-[22px] leading-tight">{a.minutes}</span>
                  <span className="block text-[12px] text-sage">{a.done ? "gelesen" : "Min."}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-2 rounded-2xl bg-mist px-4 py-3 text-[13px] text-moss">
          Beispieltexte: Ab der KI-Integration entstehen hier jeden Tag neue Texte zu deinen Themen.
        </p>
      </Sheet>
    </div>
  );
}
