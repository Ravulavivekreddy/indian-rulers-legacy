import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight, Crown, MapPin, Pause, Play, Sparkles } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { getKingdomsForYear, getRulersForYear, kingdoms, type Kingdom } from "@/data/kingdoms";
import IndiaMap from "@/components/IndiaMap";
import SmartImage from "@/components/SmartImage";
import QuizDialog from "@/components/quiz/QuizDialog";
import { EraBadge } from "@/components/KingdomCard";
import { usePageMeta } from "@/hooks/use-page";
import { formatRange, formatYear } from "@/lib/years";
import { cn } from "@/lib/utils";

const MIN = -350;
const MAX = 1950;
const STEP = 5;

const PERIODS = [
  { label: "Mauryan age", year: -270 },
  { label: "Classical", year: 400 },
  { label: "Early medieval", year: 850 },
  { label: "Sultanates", year: 1350 },
  { label: "Mughal age", year: 1600 },
  { label: "Company era", year: 1790 },
];

const clamp = (y: number) => Math.min(MAX, Math.max(MIN, y));

/** Horizontal bar chart of every kingdom's lifespan with a cursor at the selected year. */
const DynastyChart = ({ year, selectedId, onPick }: { year: number; selectedId?: string; onPick: (k: Kingdom) => void }) => {
  const pct = (y: number) => ((y - MIN) / (MAX - MIN)) * 100;
  const ticks = [-300, 0, 300, 600, 900, 1200, 1500, 1800];
  return (
    <div className="scrollbar-none overflow-x-auto">
      <div className="relative min-w-[760px] pb-2">
        <div className="relative ml-40 h-6 border-b border-white/10 text-[11px] text-muted-foreground">
          {ticks.map((t) => (
            <span key={t} className="absolute -translate-x-1/2" style={{ left: `${pct(t)}%` }}>
              {t === 0 ? "1 CE" : t < 0 ? `${-t} BCE` : t}
            </span>
          ))}
        </div>
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-40 right-0">
            {ticks.map((t) => (
              <span key={t} className="absolute inset-y-0 w-px bg-white/[0.05]" style={{ left: `${pct(t)}%` }} />
            ))}
            <span className="absolute inset-y-0 z-10 w-0.5 bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,0.8)]" style={{ left: `${pct(year)}%` }} />
          </div>
          {kingdoms.map((k) => {
            const active = year >= k.startYear && year <= k.endYear;
            return (
              <button
                key={k.id}
                type="button"
                onClick={() => onPick(k)}
                className="group flex w-full items-center py-1 text-left"
                aria-label={`${k.name}, ${formatRange(k.startYear, k.endYear)}`}
              >
                <span
                  className={cn(
                    "w-40 shrink-0 truncate pr-3 text-xs transition",
                    active ? "font-semibold text-foreground" : "text-muted-foreground group-hover:text-foreground",
                  )}
                >
                  {k.name}
                </span>
                <span className="relative h-5 flex-1">
                  <span
                    className={cn(
                      "absolute inset-y-0 rounded-full transition-all duration-300",
                      active ? "opacity-100" : "opacity-35 group-hover:opacity-70",
                      selectedId === k.id && "ring-2 ring-white",
                    )}
                    style={{
                      left: `${pct(k.startYear)}%`,
                      width: `${Math.max(pct(k.endYear) - pct(k.startYear), 0.8)}%`,
                      background: `linear-gradient(90deg, ${k.stateColor}, ${k.stateColor}cc)`,
                    }}
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const Timeline = () => {
  usePageMeta("Timeline", "Scrub through 2,000 years of Indian history and watch kingdoms rise and fall on the map.");
  const [params, setParams] = useSearchParams();
  const [year, setYear] = useState(() => clamp(Number(params.get("year")) || 1250));
  const [selectedId, setSelectedId] = useState<string | undefined>(params.get("k") ?? undefined);
  const [playing, setPlaying] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const active = useMemo(() => getKingdomsForYear(year), [year]);
  const selected = active.find((k) => k.id === selectedId);

  // Keep the URL in sync without adding history entries.
  useEffect(() => {
    const t = setTimeout(() => {
      const p = new URLSearchParams();
      p.set("year", String(year));
      if (selectedId) p.set("k", selectedId);
      setParams(p, { replace: true });
    }, 250);
    return () => clearTimeout(t);
  }, [year, selectedId, setParams]);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setYear((y) => {
        if (y >= MAX - STEP) {
          setPlaying(false);
          return MAX;
        }
        return y + 10;
      });
    }, 90);
    return () => clearInterval(t);
  }, [playing]);

  const pick = (k: Kingdom) => {
    setSelectedId(k.id);
    if (year < k.startYear || year > k.endYear) setYear(clamp(Math.round((k.startYear + k.endYear) / 2 / STEP) * STEP));
    if (window.innerWidth < 1024) panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="pb-24 pt-20">
      {/* Controls */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="section-eyebrow">Timeline explorer</p>
            <h1 className="text-4xl font-semibold sm:text-5xl">Who ruled India in…</h1>
          </div>
          <div className="flex items-baseline gap-3" aria-live="polite">
            <span className="font-playfair text-6xl font-semibold tabular-nums text-gradient sm:text-7xl">{Math.abs(year)}</span>
            <span className="text-xl font-medium text-muted-foreground">{year < 0 ? "BCE" : "CE"}</span>
          </div>
        </div>

        <div className="card-surface mt-6 space-y-5 p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (!playing && year >= MAX - STEP) setYear(MIN);
                setPlaying((p) => !p);
              }}
              aria-label={playing ? "Pause" : "Play through history"}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition hover:brightness-110"
            >
              {playing ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5" />}
            </button>
            <button
              type="button"
              onClick={() => setYear((y) => clamp(y - 25))}
              aria-label="Back 25 years"
              className="hidden h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 text-muted-foreground transition hover:text-foreground sm:grid"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <Slider
              value={[year]}
              min={MIN}
              max={MAX}
              step={STEP}
              onValueChange={([v]) => {
                setPlaying(false);
                setYear(v);
              }}
              aria-label="Year"
              className="flex-1 [&_[role=slider]]:h-6 [&_[role=slider]]:w-6 [&_[role=slider]]:border-amber-300 [&_[role=slider]]:bg-background [&_.bg-primary]:bg-gradient-to-r [&_.bg-primary]:from-amber-400 [&_.bg-primary]:to-orange-500"
            />
            <button
              type="button"
              onClick={() => setYear((y) => clamp(y + 25))}
              aria-label="Forward 25 years"
              className="hidden h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 text-muted-foreground transition hover:text-foreground sm:grid"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <div className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 sm:-mx-6 sm:px-6">
            {PERIODS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setYear(p.year);
                }}
                className="chip shrink-0 transition hover:border-amber-300/40 hover:text-foreground"
              >
                {p.label} <span className="text-muted-foreground">{formatYear(p.year)}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Map + panel */}
      <section className="mx-auto mt-6 grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="card-surface relative overflow-hidden p-2 sm:p-4">
          <div className="absolute left-4 top-4 z-10 flex flex-col gap-1 text-xs sm:left-6 sm:top-6">
            <span className="chip bg-black/50">
              <span className="h-2 w-2 rounded-full bg-amber-300" />
              {active.length} {active.length === 1 ? "kingdom" : "kingdoms"} in {formatYear(year)}
            </span>
          </div>
          <div className="aspect-[740/820] max-h-[78vh] w-full">
            <IndiaMap kingdoms={active} selectedId={selected?.id} onSelect={pick} />
          </div>
          <p className="absolute bottom-3 right-4 text-[10px] text-muted-foreground">Markers show capitals on present-day borders</p>
        </div>

        <div ref={panelRef} className="scroll-mt-24 space-y-3">
          <h2 className="font-inter text-sm font-semibold text-muted-foreground">On the throne in {formatYear(year)}</h2>
          {active.length === 0 && (
            <p className="card-surface p-6 text-sm text-muted-foreground">
              None of the kingdoms in this collection ruled in {formatYear(year)}. Try another year or pick a period above.
            </p>
          )}
          {active.map((k) => {
            const onThrone = getRulersForYear(k, year);
            const isSel = k.id === selected?.id;
            return (
              <div
                key={k.id}
                className={cn(
                  "card-surface overflow-hidden transition",
                  isSel ? "border-amber-300/40 shadow-[0_0_0_1px_rgba(252,211,77,0.25)]" : "hover:border-white/15",
                )}
              >
                <button type="button" onClick={() => setSelectedId(isSel ? undefined : k.id)} className="flex w-full items-center gap-3 p-3 text-left">
                  <SmartImage src={k.image} alt="" name={k.name} className="h-14 w-14 shrink-0 rounded-xl" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: k.stateColor }} />
                      <p className="truncate font-semibold">{k.name}</p>
                    </div>
                    <p className="truncate text-xs text-muted-foreground">
                      {onThrone.length ? (
                        <>
                          <Crown className="mr-1 inline h-3 w-3 text-amber-300" />
                          {onThrone.map((r) => r.name).join(", ")}
                        </>
                      ) : (
                        formatRange(k.startYear, k.endYear)
                      )}
                    </p>
                  </div>
                  <ChevronRight className={cn("h-4 w-4 shrink-0 text-muted-foreground transition", isSel && "rotate-90")} />
                </button>
                {isSel && (
                  <div className="animate-fade-in space-y-3 border-t border-white/[0.06] p-4">
                    <div className="flex flex-wrap gap-2">
                      <EraBadge era={k.period} />
                      <span className="chip">{formatRange(k.startYear, k.endYear)}</span>
                      <span className="chip">
                        <MapPin className="h-3 w-3" /> {k.capital}
                      </span>
                    </div>
                    {k.summary && <p className="line-clamp-4 text-sm leading-relaxed text-foreground/80">{k.summary}</p>}
                    <Link
                      to={`/kingdom/${k.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 hover:text-amber-200"
                    >
                      Open {k.name} <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Chart */}
      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6">
        <div className="card-surface p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-2xl font-semibold">Dynasties at a glance</h2>
              <p className="text-sm text-muted-foreground">Click a bar to jump to that kingdom.</p>
            </div>
          </div>
          <DynastyChart year={year} selectedId={selected?.id} onPick={pick} />
        </div>
      </section>

      <button
        type="button"
        onClick={() => setQuizOpen(true)}
        className="glass fixed bottom-20 right-4 z-40 flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold shadow-xl transition hover:border-white/20 md:bottom-6 md:right-6"
      >
        <Sparkles className="h-4 w-4 text-amber-300" /> Which ruler are you?
      </button>
      <QuizDialog open={quizOpen} onOpenChange={setQuizOpen} />
    </div>
  );
};

export default Timeline;
