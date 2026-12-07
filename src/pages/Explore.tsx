import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Bookmark, Crown, Grid3X3, Landmark, Search, X } from "lucide-react";
import { ERAS, Era, allMonuments, allRulers, getKingdom, kingdoms } from "@/data/kingdoms";
import KingdomCard from "@/components/KingdomCard";
import PostDialog, { PostItem } from "@/components/PostDialog";
import SmartImage from "@/components/SmartImage";
import { usePageMeta, useSaved } from "@/hooks/use-page";
import { formatRange } from "@/lib/years";
import { cn } from "@/lib/utils";

type Tab = "kingdoms" | "rulers" | "monuments" | "saved";

const TABS: { id: Tab; label: string; icon: typeof Crown }[] = [
  { id: "kingdoms", label: "Kingdoms", icon: Grid3X3 },
  { id: "rulers", label: "Rulers", icon: Crown },
  { id: "monuments", label: "Monuments", icon: Landmark },
  { id: "saved", label: "Saved", icon: Bookmark },
];

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

const Explore = () => {
  usePageMeta("Explore", "Search every kingdom, ruler and monument in the collection.");
  const [params, setParams] = useSearchParams();
  const tab = (params.get("tab") as Tab) || "kingdoms";
  const era = (params.get("era") as Era | null) ?? null;
  const [q, setQ] = useState(params.get("q") ?? "");
  const [post, setPost] = useState<{ items: PostItem[]; index: number } | null>(null);
  const { saved } = useSaved();

  const update = (key: string, value: string | null) => {
    const p = new URLSearchParams(params);
    if (value) p.set(key, value);
    else p.delete(key);
    setParams(p, { replace: true });
  };

  const rulers = useMemo(allRulers, []);
  const monuments = useMemo(allMonuments, []);
  const eraOf = (kingdomId: string) => getKingdom(kingdomId)?.period;
  const term = norm(q.trim());

  const matches = (...fields: (string | undefined)[]) => !term || fields.some((f) => f && norm(f).includes(term));

  const kingdomResults = kingdoms.filter(
    (k) => (!era || k.period === era) && matches(k.name, k.capital, k.dynasty, k.tagline, ...k.rulers.map((r) => r.name)),
  );
  const rulerResults = rulers.filter((r) => (!era || eraOf(r.kingdomId) === era) && matches(r.name, r.kingdomName, r.notable));
  const monumentResults = monuments.filter(
    (m) => (!era || eraOf(m.kingdomId) === era) && matches(m.name, m.location, m.kingdomName, m.type),
  );
  const savedItems: PostItem[] = [
    ...rulers.filter((r) => saved.includes(r.id)).map((data) => ({ kind: "ruler" as const, data })),
    ...monuments.filter((m) => saved.includes(`m:${m.kingdomId}:${m.name}`)).map((data) => ({ kind: "monument" as const, data })),
  ];

  const counts: Record<Tab, number> = {
    kingdoms: kingdomResults.length,
    rulers: rulerResults.length,
    monuments: monumentResults.length,
    saved: savedItems.length,
  };

  const tile = (item: PostItem, items: PostItem[], i: number) => {
    const d = item.data;
    const sub = item.kind === "ruler" ? formatRange(item.data.reignStart, item.data.reignEnd) : item.data.location;
    return (
      <button
        type="button"
        onClick={() => setPost({ items, index: i })}
        className="group relative aspect-square overflow-hidden bg-card text-left sm:rounded-2xl"
      >
        <SmartImage
          src={d.image}
          alt={d.name}
          name={d.name}
          className="absolute inset-0 h-full w-full"
          imgClassName={cn("transition-transform duration-700 group-hover:scale-105", item.kind === "ruler" && "object-top")}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/5 to-transparent opacity-90 transition group-hover:opacity-100" />
        <div className="absolute inset-x-0 bottom-0 p-3">
          <p className="line-clamp-1 font-playfair text-sm font-semibold text-white sm:text-lg">{d.name}</p>
          <p className="line-clamp-1 text-[11px] text-white/70 sm:text-xs">
            {d.kingdomName} · {sub}
          </p>
        </div>
      </button>
    );
  };

  const grid = (items: PostItem[], empty: string) =>
    items.length === 0 ? (
      <p className="rounded-2xl border border-dashed border-white/10 p-12 text-center text-sm text-muted-foreground">{empty}</p>
    ) : (
      <div className="grid grid-cols-2 gap-1 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
        {items.map((it, i) => (
          <div key={`${it.kind}-${it.data.kingdomId}-${it.data.name}`} className="contents">{tile(it, items, i)}</div>
        ))}
      </div>
    );

  return (
    <div className="mx-auto max-w-7xl px-1 pb-24 pt-24 sm:px-6">
      <div className="space-y-6 px-3 sm:px-0">
        <div className="space-y-2">
          <p className="section-eyebrow">Explore</p>
          <h1 className="text-4xl font-semibold sm:text-5xl">Find a kingdom, ruler or monument</h1>
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                update("q", e.target.value || null);
              }}
              placeholder="Try “Chola”, “Hampi” or “Akbar”"
              className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.04] pl-11 pr-11 text-sm outline-none transition placeholder:text-muted-foreground focus:border-amber-300/50 focus:bg-white/[0.06]"
            />
            {q && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setQ("");
                  update("q", null);
                }}
                className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
          <div className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:px-0" aria-label="Filter by era">
            {[null, ...ERAS.map((e) => e.id)].map((id) => (
              <button
                key={id ?? "all"}
                type="button"
                aria-pressed={era === id}
                onClick={() => update("era", id)}
                className={cn(
                  "h-10 shrink-0 rounded-full border px-4 text-sm font-medium transition",
                  era === id ? "border-transparent bg-foreground text-background" : "border-white/10 text-muted-foreground hover:text-foreground",
                )}
              >
                {id ? ERAS.find((e) => e.id === id)?.label : "All eras"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div role="tablist" aria-label="Result type" className="mt-8 flex justify-center gap-1 border-t border-white/10 sm:justify-start sm:gap-8">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            onClick={() => update("tab", id === "kingdoms" ? null : id)}
            className={cn(
              "-mt-px flex items-center gap-2 border-t-2 px-3 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition",
              tab === id ? "border-foreground text-foreground" : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon className="h-4 w-4" />
            <span className="hidden sm:inline">{label}</span>
            <span className="text-[10px] opacity-60">{counts[id]}</span>
          </button>
        ))}
      </div>

      <div className="mt-4">
        {tab === "kingdoms" &&
          (kingdomResults.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-white/10 p-12 text-center text-sm text-muted-foreground">No kingdoms match “{q}”.</p>
          ) : (
            <div className="grid gap-4 px-3 sm:grid-cols-2 sm:px-0 lg:grid-cols-3">
              {kingdomResults.map((k) => (
                <KingdomCard key={k.id} kingdom={k} />
              ))}
            </div>
          ))}
        {tab === "rulers" && grid(rulerResults.map((data) => ({ kind: "ruler", data })), `No rulers match “${q}”.`)}
        {tab === "monuments" && grid(monumentResults.map((data) => ({ kind: "monument", data })), `No monuments match “${q}”.`)}
        {tab === "saved" && grid(savedItems, "Nothing saved yet. Open a ruler or monument and tap Save to keep it here.")}
      </div>

      {post && (
        <PostDialog
          items={post.items}
          index={post.index}
          onIndexChange={(i) => setPost(i === null ? null : { ...post, index: i })}
          kingdomImage={(id) => getKingdom(id)?.image}
        />
      )}
    </div>
  );
};

export default Explore;
