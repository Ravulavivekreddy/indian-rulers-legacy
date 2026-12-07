import { useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Calendar, Check, Grid3X3, Hourglass, Landmark, Link2, MapPin, Swords, Trophy } from "lucide-react";
import { getHighlights, getKingdom, getMonuments, getRulers, getWars, kingdoms } from "@/data/kingdoms";
import { EraBadge } from "@/components/KingdomCard";
import PostDialog, { PostItem } from "@/components/PostDialog";
import SmartImage from "@/components/SmartImage";
import StoryAvatar from "@/components/StoryAvatar";
import { usePageMeta } from "@/hooks/use-page";
import { formatRange, formatYear, spanYears } from "@/lib/years";
import { cn } from "@/lib/utils";

type Tab = "rulers" | "wars" | "legacy" | "monuments";

const OUTCOME_STYLE: Record<string, string> = {
  Victory: "bg-emerald-400/10 text-emerald-300 border-emerald-400/30",
  Defeat: "bg-rose-400/10 text-rose-300 border-rose-400/30",
  Mixed: "bg-amber-400/10 text-amber-200 border-amber-400/30",
};

const Empty = ({ children }: { children: React.ReactNode }) => (
  <p className="rounded-2xl border border-dashed border-white/10 p-10 text-center text-sm text-muted-foreground">{children}</p>
);

const KingdomDetail = () => {
  const { kingdomId } = useParams();
  const [params, setParams] = useSearchParams();
  const kingdom = getKingdom(kingdomId);
  const [copied, setCopied] = useState(false);

  usePageMeta(kingdom?.name ?? "Kingdom not found", kingdom?.summary);

  const rulers = useMemo(() => (kingdom ? getRulers(kingdom) : []), [kingdom]);
  const monuments = useMemo(() => (kingdom ? getMonuments(kingdom) : []), [kingdom]);
  const wars = kingdom ? getWars(kingdom) : [];
  const highlights = kingdom ? getHighlights(kingdom) : [];

  const tab = (params.get("tab") as Tab) || "rulers";
  const setTab = (t: Tab) => {
    const p = new URLSearchParams(params);
    p.set("tab", t);
    setParams(p, { replace: true });
  };

  // Post dialog state lives in the URL so ruler posts can be shared.
  const rulerParam = params.get("ruler");
  const monumentParam = params.get("monument");
  const openIndex =
    rulerParam !== null
      ? rulers.findIndex((r) => r.id === rulerParam)
      : monumentParam !== null
        ? Number(monumentParam)
        : -1;
  const setOpen = (i: number | null, kind: "ruler" | "monument") => {
    const p = new URLSearchParams(params);
    p.delete("ruler");
    p.delete("monument");
    if (i !== null) {
      if (kind === "ruler") p.set("ruler", rulers[i].id);
      else p.set("monument", String(i));
    }
    setParams(p, { replace: true });
  };

  if (!kingdom) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center gap-6 px-4 pt-16 text-center">
        <h1 className="text-4xl font-semibold">Kingdom not found</h1>
        <p className="text-muted-foreground">We couldn't find that kingdom. It may have been renamed.</p>
        <Link to="/explore" className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">
          Browse all kingdoms
        </Link>
      </div>
    );
  }

  const idx = kingdoms.findIndex((k) => k.id === kingdom.id);
  const prev = kingdoms[idx - 1];
  const next = kingdoms[idx + 1];
  const contemporaries = kingdoms.filter(
    (k) => k.id !== kingdom.id && k.startYear <= kingdom.endYear && k.endYear >= kingdom.startYear,
  );

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/kingdom/${kingdom.id}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked */
    }
  };

  const TABS: { id: Tab; label: string; icon: typeof Grid3X3; count: number }[] = [
    { id: "rulers", label: "Rulers", icon: Grid3X3, count: rulers.length },
    { id: "wars", label: "Wars", icon: Swords, count: wars.length },
    { id: "legacy", label: "Legacy", icon: Trophy, count: highlights.length },
    { id: "monuments", label: "Monuments", icon: Landmark, count: monuments.length },
  ];

  return (
    <article>
      {/* Cover */}
      <div className="relative h-[38vh] min-h-[260px] overflow-hidden md:h-[46vh]">
        <SmartImage src={kingdom.image} alt="" name={kingdom.name} priority patternOnly className="absolute inset-0 h-full w-full" imgClassName="animate-ken-burns" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-background" />
        <div className="relative mx-auto max-w-6xl px-4 pt-20 sm:px-6">
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 rounded-full bg-black/40 px-3 py-1.5 text-sm text-white/90 backdrop-blur transition hover:bg-black/60"
          >
            <ArrowLeft className="h-4 w-4" /> All kingdoms
          </Link>
        </div>
      </div>

      {/* Profile header */}
      <header className="relative mx-auto -mt-24 max-w-6xl px-4 sm:px-6 md:-mt-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:gap-10">
          <StoryAvatar name={kingdom.name} image={kingdom.image} size="lg" />
          <div className="flex-1 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-4xl font-semibold leading-tight md:text-5xl">{kingdom.name}</h1>
              <EraBadge era={kingdom.period} />
            </div>
            <dl className="flex gap-8 text-sm">
              {[
                ["rulers", rulers.length],
                ["monuments", monuments.length],
                ["years", spanYears(kingdom.startYear, kingdom.endYear)],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline gap-1.5">
                  <dd className="text-lg font-semibold">{v}</dd>
                  <dt className="text-muted-foreground">{k}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-[1fr_auto]">
          <div className="max-w-3xl space-y-3">
            {kingdom.tagline && <p className="font-semibold">{kingdom.tagline}</p>}
            {kingdom.summary && <p className="leading-relaxed text-foreground/80">{kingdom.summary}</p>}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="chip">
                <Calendar className="h-3.5 w-3.5 text-amber-300" /> {formatRange(kingdom.startYear, kingdom.endYear)}
              </span>
              <span className="chip">
                <MapPin className="h-3.5 w-3.5 text-amber-300" /> {kingdom.capital}
              </span>
              {kingdom.dynasty && <span className="chip">{kingdom.dynasty} dynasty</span>}
            </div>
          </div>
          <div className="flex gap-2 md:flex-col">
            <Link
              to={`/timeline?year=${kingdom.startYear + Math.round((kingdom.endYear - kingdom.startYear) / 2)}&k=${kingdom.id}`}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
            >
              <Hourglass className="h-4 w-4" /> See on timeline
            </Link>
            <button
              type="button"
              onClick={copyLink}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-white/[0.07] px-5 py-2.5 text-sm font-semibold transition hover:bg-white/[0.12]"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Link2 className="h-4 w-4" />}
              {copied ? "Copied" : "Share"}
            </button>
          </div>
        </div>

        {/* Highlights row */}
        {monuments.length > 0 && (
          <div className="scrollbar-none -mx-4 mt-8 flex gap-4 overflow-x-auto px-4 sm:-mx-6 sm:px-6">
            {monuments.map((m, i) => (
              <StoryAvatar
                key={m.name}
                name={m.name}
                image={m.image}
                label={m.name.replace(/\s*\(.*\)/, "").replace(/,.*$/, "")}
                seen
                onClick={() => setOpen(i, "monument")}
              />
            ))}
          </div>
        )}
      </header>

      {/* Tabs */}
      <div className="glass sticky top-16 z-30 mt-8 border-x-0">
        <div role="tablist" aria-label="Kingdom sections" className="mx-auto flex max-w-6xl justify-center gap-2 px-2 sm:gap-10">
          {TABS.map(({ id, label, icon: Icon, count }) => (
            <button
              key={id}
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={cn(
                "-mb-px flex items-center gap-2 border-t-2 px-3 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition",
                tab === id ? "border-foreground text-foreground" : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon className="h-4 w-4" />
              <span className="hidden sm:inline">{label}</span>
              <span className="text-[10px] opacity-60">{count}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-1 py-8 sm:px-6">
        {tab === "rulers" && (
          <div className="grid grid-cols-2 gap-1 sm:grid-cols-3 sm:gap-4">
            {rulers.map((r, i) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setOpen(i, "ruler")}
                className="group relative aspect-[4/5] overflow-hidden bg-card text-left sm:rounded-2xl"
              >
                <SmartImage src={r.image} alt={`Portrait of ${r.name}`} name={r.name} className="absolute inset-0 h-full w-full" imgClassName="object-top transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 p-4 text-center opacity-0 transition duration-300 group-hover:opacity-100">
                  <p className="line-clamp-4 text-sm text-white/90">{r.notable}</p>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                  <p className="font-playfair text-base font-semibold leading-tight text-white sm:text-xl">{r.name}</p>
                  <p className="text-[11px] text-white/70 sm:text-xs">{formatRange(r.reignStart, r.reignEnd)}</p>
                </div>
              </button>
            ))}
          </div>
        )}

        {tab === "wars" && (
          <div className="mx-auto max-w-3xl px-3 sm:px-0">
            {kingdom.militaryCampaigns && kingdom.militaryCampaigns.length > 0 && wars.length === 0 && (
              <ul className="space-y-2">
                {kingdom.militaryCampaigns.map((c) => (
                  <li key={c} className="card-surface p-4 text-sm">{c}</li>
                ))}
              </ul>
            )}
            {wars.length === 0 && !kingdom.militaryCampaigns?.length ? (
              <Empty>No major wars recorded for this kingdom yet.</Empty>
            ) : (
              <ol className="relative space-y-4 border-l border-white/10 pl-6">
                {wars.map((w) => (
                  <li key={w.name} className="relative">
                    <span className="absolute -left-[31px] top-5 h-3 w-3 rounded-full border-2 border-background bg-amber-300" />
                    <div className="card-surface p-5">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-medium text-amber-200/90">{w.period}</p>
                          <h3 className="mt-1 text-xl font-semibold">{w.name}</h3>
                        </div>
                        <span className={cn("rounded-full border px-2.5 py-0.5 text-xs font-semibold", OUTCOME_STYLE[w.outcome] ?? OUTCOME_STYLE.Mixed)}>
                          {w.outcome}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>
        )}

        {tab === "legacy" && (
          <div className="px-3 sm:px-0">
            {highlights.length === 0 ? (
              <Empty>The legacy section for this kingdom is still being written.</Empty>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {highlights.map((h, i) => (
                  <div key={h.title} className="card-surface relative overflow-hidden p-6">
                    <span className="absolute right-4 top-3 font-playfair text-6xl font-bold text-white/[0.04]">{String(i + 1).padStart(2, "0")}</span>
                    <span className="chip mb-4">{h.category}</span>
                    <h3 className="text-xl font-semibold">{h.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{h.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "monuments" && (
          <div className="px-3 sm:px-0">
            {monuments.length === 0 ? (
              <Empty>No monuments recorded for this kingdom yet.</Empty>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {monuments.map((m, i) => (
                  <button key={m.name} type="button" onClick={() => setOpen(i, "monument")} className="group card-surface overflow-hidden text-left">
                    <SmartImage src={m.image} alt={m.name} name={m.name} className="aspect-[4/3] w-full" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                    <div className="space-y-1.5 p-5">
                      <p className="text-xs text-amber-200/90">
                        {m.type} · {m.period}
                      </p>
                      <h3 className="text-xl font-semibold">{m.name}</h3>
                      <p className="line-clamp-2 text-sm text-muted-foreground">{m.description}</p>
                      <p className="flex items-center gap-1 pt-1 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3" /> {m.location}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Contemporaries */}
      {contemporaries.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
          <h2 className="mb-4 font-inter text-sm font-semibold">Ruling at the same time</h2>
          <div className="scrollbar-none -mx-4 flex gap-3 overflow-x-auto px-4 sm:-mx-6 sm:px-6">
            {contemporaries.map((k) => (
              <Link
                key={k.id}
                to={`/kingdom/${k.id}`}
                className="card-surface flex shrink-0 items-center gap-3 py-2.5 pl-2.5 pr-5 transition hover:border-white/20"
              >
                <SmartImage src={k.image} alt="" name={k.name} className="h-11 w-11 rounded-xl" />
                <div>
                  <p className="text-sm font-semibold">{k.name}</p>
                  <p className="text-xs text-muted-foreground">{formatRange(k.startYear, k.endYear)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Prev / next */}
      <nav aria-label="Chronological navigation" className="mx-auto grid max-w-6xl gap-3 px-4 pb-20 sm:grid-cols-2 sm:px-6">
        {prev ? (
          <Link to={`/kingdom/${prev.id}`} className="card-surface group p-5 transition hover:border-white/20">
            <p className="flex items-center gap-1 text-xs text-muted-foreground">
              <ArrowLeft className="h-3 w-3 transition group-hover:-translate-x-0.5" /> Earlier · {formatYear(prev.startYear)}
            </p>
            <p className="mt-1 font-playfair text-xl font-semibold">{prev.name}</p>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={`/kingdom/${next.id}`} className="card-surface group p-5 text-right transition hover:border-white/20">
            <p className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
              Later · {formatYear(next.startYear)} <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
            </p>
            <p className="mt-1 font-playfair text-xl font-semibold">{next.name}</p>
          </Link>
        )}
      </nav>

      {openIndex >= 0 && (
        <PostDialog
          items={rulerParam !== null ? rulers.map((data) => ({ kind: "ruler", data })) : monuments.map((data) => ({ kind: "monument", data }))}
          index={openIndex}
          onIndexChange={(i) => setOpen(i, rulerParam !== null ? "ruler" : "monument")}
          kingdomImage={() => kingdom.image}
        />
      )}
    </article>
  );
};

export default KingdomDetail;
