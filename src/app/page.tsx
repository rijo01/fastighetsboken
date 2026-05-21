import { Search, ArrowUpRight, Map as MapIcon } from "lucide-react";
import Link from "next/link";

const EXAMPLE_BETECKNINGAR = [
  "STOCKHOLM VASASTADEN 1:23",
  "GÖTEBORG MAJORNA 712:14",
  "MALMÖ INNERSTADEN 19:7",
  "UPPSALA LUTHAGEN 8:42",
  "LINKÖPING VASASTADEN 1:11",
  "VÄSTERÅS BJURHOVDA 12:89",
  "ÖREBRO ALMBY 2:156",
  "HELSINGBORG OLYMPIA 3:7",
  "JÖNKÖPING TORPA 4:21",
  "LUND NORRA NÖBBELÖV 23:8",
  "UMEÅ TEG 6:42",
  "BORÅS NORRBY 17:9",
];

const POPULARA_KOMMUNER = [
  { namn: "Stockholm", antal: 187432, kod: "0180" },
  { namn: "Göteborg", antal: 142098, kod: "1480" },
  { namn: "Malmö", antal: 98654, kod: "1280" },
  { namn: "Uppsala", antal: 76234, kod: "0380" },
];

export default function Home() {
  return (
    <>
      <section className="relative min-h-[90vh] overflow-hidden topo-bg">
        <div className="absolute top-8 left-8 font-mono text-xs text-muted tracking-widest">
          N 59°20&apos;12&quot;
        </div>
        <div className="absolute top-8 right-8 font-mono text-xs text-muted tracking-widest">
          E 18°04&apos;31&quot;
        </div>

        <div className="absolute top-24 left-8 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          <span className="size-1.5 rounded-full bg-accent live-dot" />
          Live data — Lantmäteriet
        </div>

        <div className="relative z-10 mx-auto max-w-[1400px] px-8 pt-32 pb-24 grid lg:grid-cols-[1.1fr_1fr] gap-16 items-center min-h-[90vh]">
          <div className="space-y-12">
            <div className="space-y-6">
              <div className="space-y-3">
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Indexerade fastigheter
                </div>
                <div className="font-display font-bold text-[clamp(3rem,9vw,7rem)] leading-none tracking-tight text-foreground">
                  3 247 891
                </div>
              </div>
              <h1 className="font-serif italic text-[clamp(1.5rem,3vw,2.5rem)] leading-tight text-foreground/90 max-w-[26ch]">
                Hela Sveriges fastighetsregister i en sökruta.
              </h1>
            </div>

            <div className="space-y-4">
              <div className="group relative">
                <div className="absolute inset-0 bg-accent/10 blur-xl rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative flex items-center gap-4 bg-surface border border-border-strong rounded-2xl px-6 py-5 hover:border-accent transition-colors">
                  <Search className="size-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Sök fastighet — beteckning eller adress"
                    className="flex-1 bg-transparent outline-none text-lg placeholder:text-muted-foreground"
                  />
                  <kbd className="hidden md:flex items-center gap-1 font-mono text-xs text-muted-foreground border border-border rounded px-2 py-1">
                    ⌘ K
                  </kbd>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <Link
                  href="/karta"
                  className="inline-flex items-center gap-2 hover:text-accent transition-colors"
                >
                  <MapIcon className="size-4" />
                  Bläddra interaktiv karta
                </Link>
                <span className="text-border-strong">·</span>
                <Link
                  href="/guider/vad-ar-fastighetsbeteckning"
                  className="hover:text-accent transition-colors"
                >
                  Vad är en fastighetsbeteckning?
                </Link>
              </div>
            </div>
          </div>

          <div className="relative aspect-square lg:aspect-auto lg:h-[600px] rounded-2xl overflow-hidden border border-border bg-surface">
            <div className="absolute inset-0 coord-grid opacity-40" />
            <svg
              viewBox="0 0 400 600"
              className="absolute inset-0 w-full h-full p-12"
              preserveAspectRatio="xMidYMid meet"
            >
              <path
                d="M195,40 Q220,80 215,130 L240,180 Q260,200 255,240 L280,290 Q285,330 270,370 L255,420 Q240,470 220,510 L195,560 L180,560 L160,510 Q145,470 140,430 L120,380 Q110,330 125,290 L140,240 Q135,200 155,180 L180,130 Q175,80 195,40 Z"
                fill="oklch(0.32 0.025 80)"
                stroke="oklch(0.72 0.18 145)"
                strokeWidth="1.5"
                opacity="0.85"
              />
              <circle
                cx="220"
                cy="380"
                r="4"
                fill="oklch(0.80 0.16 75)"
                className="live-dot"
              />
              <text
                x="232"
                y="384"
                fontSize="11"
                fill="oklch(0.96 0.005 90)"
                fontFamily="monospace"
              >
                STOCKHOLM
              </text>
              <circle cx="160" cy="430" r="3" fill="oklch(0.80 0.16 75)" />
              <text
                x="172"
                y="434"
                fontSize="10"
                fill="oklch(0.70 0.01 230)"
                fontFamily="monospace"
              >
                GÖTEBORG
              </text>
              <circle cx="180" cy="510" r="3" fill="oklch(0.80 0.16 75)" />
              <text
                x="192"
                y="514"
                fontSize="10"
                fill="oklch(0.70 0.01 230)"
                fontFamily="monospace"
              >
                MALMÖ
              </text>
            </svg>
            <div className="absolute bottom-4 left-4 font-mono text-[10px] text-muted-foreground/60 uppercase tracking-widest">
              SWEREF 99 TM · EPSG:3006
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0 border-t border-border bg-surface/50 backdrop-blur-sm overflow-hidden">
          <div className="marquee-track flex gap-12 py-4 whitespace-nowrap font-mono text-sm text-muted-foreground">
            {[...EXAMPLE_BETECKNINGAR, ...EXAMPLE_BETECKNINGAR].map((b, i) => (
              <span key={i} className="inline-flex items-center gap-12">
                {b}
                <span className="text-border-strong">▸</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-32 px-8">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
            {[
              { label: "Kommuner", value: "290", unit: "totalt" },
              { label: "Fastigheter", value: "3.2M", unit: "indexerade" },
              { label: "Byggnader", value: "4.4M", unit: "registrerade" },
              { label: "Mappad areal", value: "410 934", unit: "km²" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-background p-10 hover:bg-surface transition-colors"
              >
                <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">
                  {stat.label}
                </div>
                <div className="font-display font-bold text-5xl mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.unit}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-32 px-8">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex items-end justify-between mb-16">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">
                Utforska
              </div>
              <h2 className="font-display font-bold text-5xl tracking-tight">
                Populära kommuner
              </h2>
            </div>
            <Link
              href="/kommun"
              className="inline-flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors"
            >
              Alla 290 kommuner
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {POPULARA_KOMMUNER.map((k) => (
              <Link
                key={k.kod}
                href={`/kommun/${k.namn.toLowerCase()}`}
                className="group relative aspect-[4/5] rounded-xl border border-border bg-surface p-6 overflow-hidden hover:border-accent transition-colors"
              >
                <div className="absolute top-4 right-4 font-mono text-xs text-muted-foreground">
                  {k.kod}
                </div>
                <div className="absolute inset-0 coord-grid opacity-20" />
                <div className="relative h-full flex flex-col justify-between">
                  <div>
                    <div className="font-display font-bold text-2xl mb-2 group-hover:text-accent transition-colors">
                      {k.namn}
                    </div>
                    <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
                      {k.antal.toLocaleString("sv-SE")} fastigheter
                    </div>
                  </div>
                  <ArrowUpRight className="size-5 text-muted-foreground group-hover:text-accent transition-colors self-end" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-32 px-8 topo-bg">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid lg:grid-cols-3 gap-px bg-border">
            {[
              {
                num: "01",
                title: "Realtidsdata",
                body: "Direktanslutning till Lantmäteriets OGC API Features. Data uppdateras kontinuerligt i samma stund som fastighetsbildningen sker.",
              },
              {
                num: "02",
                title: "Smart sökning",
                body: "Sök på beteckning (Stockholm Vasastaden 1:23), gatuadress eller direkt på kartan. Autocomplete med svensk språkmodell.",
              },
              {
                num: "03",
                title: "Helt gratis",
                body: "Lantmäteriets värdefulla datamängder är gratis enligt EU:s öppna data-direktiv. Vi tar inget betalt och kommer aldrig att göra det.",
              },
            ].map((f) => (
              <div key={f.num} className="bg-background p-12">
                <div className="font-mono text-sm text-accent mb-6">{f.num}</div>
                <h3 className="font-display font-bold text-3xl mb-4 tracking-tight">
                  {f.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-32 px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">
            Anatomi
          </div>
          <h2 className="font-display font-bold text-5xl tracking-tight mb-16">
            Så läser du en fastighetsbeteckning
          </h2>

          <div className="bg-surface border border-border rounded-2xl p-12 relative coord-grid">
            <div className="relative">
              <div className="font-display font-bold text-[clamp(2rem,6vw,5rem)] tracking-tight text-center mb-12">
                <span className="text-foreground">STOCKHOLM</span>{" "}
                <span className="text-foreground">VASASTADEN</span>{" "}
                <span className="text-accent">1</span>
                <span className="text-muted-foreground">:</span>
                <span className="text-highlight">23</span>
              </div>

              <div className="grid md:grid-cols-4 gap-8 text-sm">
                {[
                  {
                    label: "Kommun",
                    value: "Stockholm",
                    desc: "Kommunens officiella namn",
                  },
                  {
                    label: "Trakt",
                    value: "Vasastaden",
                    desc: "Det lokala området",
                  },
                  {
                    label: "Block",
                    value: "1",
                    desc: "Block-nummer i trakten",
                    color: "accent",
                  },
                  {
                    label: "Enhet",
                    value: "23",
                    desc: "Avstyckning från blocket",
                    color: "highlight",
                  },
                ].map((d) => (
                  <div key={d.label} className="space-y-2">
                    <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                      {d.label}
                    </div>
                    <div
                      className={`font-display font-bold text-2xl ${
                        d.color === "accent"
                          ? "text-accent"
                          : d.color === "highlight"
                            ? "text-highlight"
                            : "text-foreground"
                      }`}
                    >
                      {d.value}
                    </div>
                    <div className="text-muted-foreground text-xs">{d.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
