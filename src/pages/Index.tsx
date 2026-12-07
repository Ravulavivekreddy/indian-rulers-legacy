import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Compass, Crown, Hourglass, Landmark, Map, Sparkles } from "lucide-react";
import {
  ERAS,
  Era,
  allMonuments,
  allRulers,
  getKingdom,
  kingdoms,
  siteStats,
  type RulerProfile,
} from "@/data/kingdoms";
import KingdomCard from "@/components/KingdomCard";
import PostDialog, { PostItem } from "@/components/PostDialog";
import SmartImage from "@/components/SmartImage";
import StoryAvatar from "@/components/StoryAvatar";
import QuizDialog from "@/components/quiz/QuizDialog";
import { usePageMeta, useReveal } from "@/hooks/use-page";
import { formatRange } from "@/lib/years";
import { cn } from "@/lib/utils";

const LEGENDS = [
  "Chandragupta Maurya",
  "Ashoka the Great",
  "Samudragupta",
  "Pulakeshin II",
  "Rajaraja Chola I",
  "Rajendra Chola I",
  "Razia Sultana",
  "Rudrama Devi",
  "Krishnadevaraya",
  "Akbar",
  "Maharana Pratap",
  "Shivaji",
  "Baji Rao I",
  "Tipu Sultan",
  "Maharaja Ranjit Singh",
];

const FEATURED = ["Ashoka the Great", "Rajaraja Chola I", "Krishnadevaraya", "Akbar", "Shivaji", "Maharaja Ranjit Singh"];

const STORY_MS = 5000;

/** Auto-advancing "story" card in the hero. */
const HeroStory = ({ rulers, onOpen }: { rulers: RulerProfile[]; onOpen: (r: RulerProfile) => void }) => {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((n) => (n + 1) % rulers.length), STORY_MS);
    return () => clearTimeout(t);
  }, [i, paused, rulers.length]);

  const r = rulers[i];
  if (!r) return null;
  const kingdom = getKingdom(r.kingdomId);

  return (
    <div
      className="relative mx-auto w-full max-w-[360px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute -inset-8 -z-10 rounded-[3rem] bg-gradient-to-tr from-amber-500/25 via-rose-500/15 to-fuchsia-500/20 blur-3xl" />
      <div className="relative aspect-[9/16] max-h-[70vh] overflow-hidden rounded-[2rem] border border-white/10 bg-black shadow-2xl">
        <SmartImage
          key={r.id}
          src={r.image}
          alt={`Portrait of ${r.name}`}
          name={r.name}
          priority
          className="absolute inset-0 h-full w-full"
          imgClassName="animate-ken-burns object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/90" />

        <div className="absolute inset-x-3 top-3 flex gap-1">
          {rulers.map((x, n) => (
            <button
              key={x.id}
              type="button"
              aria-label={`Show ${x.name}`}
              onClick={() => setI(n)}
              className="h-1 flex-1 overflow-hidden rounded-full bg-white/30"
            >
              <span
                className={cn("block h-full bg-white", n < i ? "w-full" : "w-0")}
                style={
                  n === i
                    ? { animation: `story-progress ${STORY_MS}ms linear forwards`, animationPlayState: paused ? "paused" : "running" }
                    : undefined
                }
              />
            </button>
          ))}
        </div>

        <div className="absolute inset-x-3 top-7 flex items-center gap-2.5">
          <StoryAvatar name={r.kingdomName} image={kingdom?.image} size="sm" />
          <div className="min-w-0 text-white">
            <p className="truncate text-sm font-semibold">{r.kingdomName}</p>
            <p className="text-[11px] text-white/70">{formatRange(r.reignStart, r.reignEnd)}</p>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 space-y-3 p-5 text-white">
          <h2 className="text-3xl font-semibold leading-tight">{r.name}</h2>
          {r.notable && <p className="line-clamp-2 text-sm text-white/80">{r.notable}</p>}
          <button
            type="button"
            onClick={() => onOpen(r)}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-amber-200"
          >
            Read the story <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

const Index = () => {
  usePageMeta(undefined, "Explore 2,000 years of Indian kingdoms, rulers and monuments through an interactive map, timeline and stories.");
  const revealRef = useReveal<HTMLDivElement>();
  const [era, setEra] = useState<Era | "All">("All");
  const [post, setPost] = useState<{ items: PostItem[]; index: number } | null>(null);
  const [quizOpen, setQuizOpen] = useState(false);

  const rulers = useMemo(allRulers, []);
  const byName = (n: string) => rulers.find((r) => r.name === n);
  const legends = useMemo(() => LEGENDS.map(byName).filter(Boolean) as RulerProfile[], [rulers]); // eslint-disable-line react-hooks/exhaustive-deps
  const featured = useMemo(() => FEATURED.map(byName).filter(Boolean) as RulerProfile[], [rulers]); // eslint-disable-line react-hooks/exhaustive-deps
  const monuments = useMemo(() => allMonuments().filter((m) => m.image), []);
  const stats = useMemo(siteStats, []);
  const shown = era === "All" ? kingdoms : kingdoms.filter((k) => k.period === era);
  const gallery = [
    "Brihadeeswarar Temple",
    "Taj Mahal",
    "Hampi Monuments",
    "Shore Temple",
    "Mehrangarh Fort",
    "Qutub Minar",
    "Rang Ghar",
  ]
    .map((n) => monuments.find((m) => m.name === n))
    .filter(Boolean) as typeof monuments;

  const legendItems: PostItem[] = legends.map((data) => ({ kind: "ruler", data }));
  const galleryItems: PostItem[] = gallery.map((data) => ({ kind: "monument", data }));

  const openRuler = (r: RulerProfile) => {
    const idx = legends.findIndex((l) => l.id === r.id);
    setPost(idx >= 0 ? { items: legendItems, index: idx } : { items: [{ kind: "ruler", data: r }], index: 0 });
  };

  return (
    <div ref={revealRef}>
      {/* Hero */}
      <section className="relative overflow-hidden pt-16">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <div className="absolute -left-40 top-20 h-[28rem] w-[28rem] rounded-full bg-amber-500/15 blur-[120px]" />
        <div className="absolute -right-20 top-40 h-[24rem] w-[24rem] rounded-full bg-rose-600/15 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:pb-24 lg:pt-20">
          <div className="space-y-8">
            <span className="chip animate-fade-in">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              321 BCE → 1947 CE · {stats.kingdoms} kingdoms · {stats.rulers} rulers
            </span>
            <h1 className="animate-fade-in text-5xl font-semibold leading-[1.02] [animation-delay:80ms] sm:text-6xl lg:text-7xl">
              Two thousand years of <span className="text-gradient italic">Indian kings</span>, one scroll away.
            </h1>
            <p className="max-w-xl animate-fade-in text-lg leading-relaxed text-muted-foreground [animation-delay:160ms]">
              Follow the empires that shaped the subcontinent, from the Mauryas and Cholas to the Mughals and the
              Marathas. Scrub through time on a live map, read each ruler's story and explore the monuments they left
              behind.
            </p>
            <div className="flex animate-fade-in flex-wrap gap-3 [animation-delay:240ms]">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-[0_10px_40px_-10px_rgba(245,158,11,0.6)] transition hover:brightness-110"
              >
                <Compass className="h-4 w-4" /> Explore kingdoms
              </Link>
              <Link
                to="/timeline"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-semibold transition hover:bg-white/5"
              >
                <Hourglass className="h-4 w-4" /> Open the timeline
              </Link>
            </div>
          </div>

          <div className="animate-scale-in [animation-delay:200ms]">
            <HeroStory rulers={featured} onOpen={openRuler} />
          </div>
        </div>
      </section>

      {/* Stories row */}
      <section aria-labelledby="legends" className="border-y border-white/[0.06] bg-white/[0.015]">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          <div className="mb-4 flex items-baseline justify-between">
            <h2 id="legends" className="font-inter text-sm font-semibold">
              Legends
            </h2>
            <span className="text-xs text-muted-foreground">Tap a ruler to read their story</span>
          </div>
          <div className="scrollbar-none -mx-4 flex gap-3 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6">
            {legends.map((r, i) => (
              <StoryAvatar
                key={r.id}
                name={r.name}
                image={r.image}
                label={r.name.replace(/^Maharaja |^Maharana /, "")}
                sublabel={r.kingdomName.replace(/ Empire| Kingdom| Dynasty/, "")}
                onClick={() => setPost({ items: legendItems, index: i })}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            { k: "Kingdoms & empires", v: stats.kingdoms, icon: Crown },
            { k: "Rulers profiled", v: stats.rulers, icon: Sparkles },
            { k: "Monuments", v: stats.monuments, icon: Landmark },
            { k: "Years of history", v: `${stats.years.toLocaleString()}+`, icon: Hourglass },
          ].map(({ k, v, icon: Icon }, i) => (
            <div key={k} className="card-surface reveal p-5" style={{ transitionDelay: `${i * 70}ms` }}>
              <Icon className="mb-6 h-5 w-5 text-amber-300" />
              <dd className="font-playfair text-4xl font-semibold">{v}</dd>
              <dt className="mt-1 text-sm text-muted-foreground">{k}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* Kingdoms by era */}
      <section id="kingdoms" aria-labelledby="kingdoms-title" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-20 sm:px-6">
        <div className="reveal mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-3">
            <p className="section-eyebrow">The dynasties</p>
            <h2 id="kingdoms-title" className="text-4xl font-semibold sm:text-5xl">
              Kingdoms through the ages
            </h2>
            <p className="max-w-xl text-muted-foreground">
              {era === "All" ? "Every kingdom in the collection, from oldest to newest." : ERAS.find((e) => e.id === era)?.blurb}
            </p>
          </div>
          <div role="tablist" aria-label="Filter by era" className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:px-0">
            {(["All", ...ERAS.map((e) => e.id)] as const).map((id) => {
              const meta = ERAS.find((e) => e.id === id);
              const count = id === "All" ? kingdoms.length : kingdoms.filter((k) => k.period === id).length;
              return (
                <button
                  key={id}
                  role="tab"
                  aria-selected={era === id}
                  onClick={() => setEra(id)}
                  className={cn(
                    "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition",
                    era === id ? "border-transparent bg-foreground text-background" : "border-white/10 text-muted-foreground hover:text-foreground",
                  )}
                >
                  {meta?.label ?? "All"} <span className="opacity-60">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((k, i) => (
            <div key={k.id} className="min-w-0 animate-fade-in" style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}>
              <KingdomCard kingdom={k} />
            </div>
          ))}
        </div>
      </section>

      {/* Monuments bento */}
      <section aria-labelledby="monuments-title" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="reveal mb-8 flex items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="section-eyebrow">Built to last</p>
            <h2 id="monuments-title" className="text-4xl font-semibold sm:text-5xl">
              Monuments
            </h2>
          </div>
          <Link to="/explore?tab=monuments" className="hidden items-center gap-1 text-sm text-muted-foreground hover:text-foreground sm:inline-flex">
            See all {monuments.length} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4">
          {gallery.map((m, i) => (
            <button
              key={m.name}
              type="button"
              onClick={() => setPost({ items: galleryItems, index: i })}
              className={cn(
                "reveal group relative overflow-hidden rounded-2xl text-left",
                i === 0 && "col-span-2 row-span-2",
                i === 3 && "md:col-span-2",
              )}
            >
              <SmartImage src={m.image} alt={m.name} className="absolute inset-0 h-full w-full" imgClassName="transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-[11px] font-medium uppercase tracking-wider text-amber-200/90">{m.kingdomName}</p>
                <p className={cn("font-playfair font-semibold text-white", i === 0 ? "text-2xl md:text-3xl" : "text-lg")}>{m.name}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* CTA cards */}
      <section className="mx-auto grid max-w-7xl gap-4 px-4 pb-24 sm:px-6 md:grid-cols-2">
        <Link
          to="/timeline"
          className="reveal group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-amber-500/15 via-card to-card p-8"
        >
          <Map className="mb-10 h-8 w-8 text-amber-300" />
          <h3 className="text-3xl font-semibold">Scrub through time</h3>
          <p className="mt-2 max-w-sm text-muted-foreground">
            Drag the year slider and watch kingdoms rise and fall on the map, with the rulers on the throne in that year.
          </p>
          <span className="mt-6 inline-flex items-center gap-2 font-semibold text-amber-300">
            Open the timeline <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setQuizOpen(true)}
          className="reveal group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-rose-500/15 via-card to-card p-8 text-left"
        >
          <Sparkles className="mb-10 h-8 w-8 text-rose-300" />
          <h3 className="text-3xl font-semibold">Which ruler are you?</h3>
          <p className="mt-2 max-w-sm text-muted-foreground">
            Answer five questions about how you lead and find your match among India's legendary rulers.
          </p>
          <span className="mt-6 inline-flex items-center gap-2 font-semibold text-rose-300">
            Take the quiz <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </button>
      </section>

      {post && (
        <PostDialog
          items={post.items}
          index={post.index}
          onIndexChange={(i) => setPost(i === null ? null : { ...post, index: i })}
          kingdomImage={(id) => getKingdom(id)?.image}
        />
      )}
      <QuizDialog open={quizOpen} onOpenChange={setQuizOpen} />
    </div>
  );
};

export default Index;
