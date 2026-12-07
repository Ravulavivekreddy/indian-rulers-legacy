import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Bookmark, Check, ChevronLeft, ChevronRight, Crown, Landmark, Link2, MapPin, Swords, Trophy, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { MonumentProfile, RulerProfile } from "@/data/kingdoms";
import { useSaved } from "@/hooks/use-page";
import { formatRange, spanYears } from "@/lib/years";
import { cn } from "@/lib/utils";
import SmartImage from "./SmartImage";
import StoryAvatar from "./StoryAvatar";

export type PostItem = { kind: "ruler"; data: RulerProfile } | { kind: "monument"; data: MonumentProfile };

interface PostDialogProps {
  items: PostItem[];
  index: number | null;
  onIndexChange: (i: number | null) => void;
  /** Image for the small avatar in the header (usually the kingdom cover). */
  kingdomImage?: (kingdomId: string) => string | undefined;
}

const Section = ({ icon: Icon, title, items, tone, dot }: { icon: typeof Trophy; title: string; items?: string[]; tone: string; dot: string }) =>
  items && items.length > 0 ? (
    <section className="space-y-2">
      <h3 className="flex items-center gap-2 font-inter text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
        <Icon className={cn("h-3.5 w-3.5", tone)} /> {title}
      </h3>
      <ul className="space-y-2">
        {items.map((t) => (
          <li key={t} className="flex gap-2.5 text-sm leading-relaxed text-foreground/85">
            <span className={cn("mt-2 h-1.5 w-1.5 shrink-0 rounded-full", dot)} />
            {t}
          </li>
        ))}
      </ul>
    </section>
  ) : null;

/** A full-screen "post" view for a ruler or monument, with keyboard navigation. */
const PostDialog = ({ items, index, onIndexChange, kingdomImage }: PostDialogProps) => {
  const { isSaved, toggle } = useSaved();
  const [copied, setCopied] = useState(false);
  const item = index !== null ? items[index] : undefined;

  const go = useCallback(
    (d: number) => {
      if (index === null) return;
      const n = index + d;
      if (n >= 0 && n < items.length) onIndexChange(n);
    },
    [index, items.length, onIndexChange],
  );

  useEffect(() => {
    if (index === null) return;
    const on = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [go, index]);

  useEffect(() => setCopied(false), [index]);

  if (!item) return null;

  const isRuler = item.kind === "ruler";
  const d = item.data;
  const name = d.name;
  const image = d.image;
  const saveId = isRuler ? item.data.id : `m:${item.data.kingdomId}:${name}`;

  const copyLink = async () => {
    const url = `${window.location.origin}/kingdom/${d.kingdomId}${isRuler ? `?ruler=${item.data.id}` : ""}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      /* clipboard blocked */
    }
  };

  return (
    <Dialog open onOpenChange={(o) => !o && onIndexChange(null)}>
      <DialogContent className="max-h-[92vh] w-[calc(100vw-1.5rem)] max-w-5xl gap-0 overflow-hidden rounded-3xl border-white/10 bg-card p-0 sm:rounded-3xl [&>button:last-child]:hidden">
        <div className="grid max-h-[92vh] md:h-[min(86vh,680px)] md:grid-cols-[1.15fr_1fr]">
          {/* Media */}
          <div className="relative h-[38vh] overflow-hidden bg-black md:h-auto">
            {image && (
              <img src={image} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl" />
            )}
            <SmartImage
              key={name}
              src={image}
              alt={isRuler ? `Portrait of ${name}` : name}
              name={name}
              priority
              className="relative h-full w-full bg-transparent"
              imgClassName={isRuler ? "object-contain" : "object-cover"}
            />
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  disabled={index === 0}
                  aria-label="Previous"
                  className="absolute left-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-black shadow transition hover:bg-white disabled:opacity-0"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  disabled={index === items.length - 1}
                  aria-label="Next"
                  className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-black shadow transition hover:bg-white disabled:opacity-0"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1">
                  {items.slice(0, 12).map((_, i) => (
                    <span key={i} className={cn("h-1.5 w-1.5 rounded-full transition", i === index ? "bg-white" : "bg-white/35")} />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Details */}
          <div className="flex min-h-0 flex-col">
            <header className="flex items-center gap-3 border-b border-white/[0.07] px-5 py-3.5">
              <StoryAvatar name={d.kingdomName} image={kingdomImage?.(d.kingdomId)} size="sm" />
              <div className="min-w-0 flex-1">
                <Link
                  to={`/kingdom/${d.kingdomId}`}
                  onClick={() => onIndexChange(null)}
                  className="block truncate text-sm font-semibold hover:text-amber-300"
                >
                  {d.kingdomName}
                </Link>
                <p className="truncate text-xs text-muted-foreground">
                  {isRuler ? "Ruler" : item.data.type}
                  {!isRuler && item.data.location && ` · ${item.data.location}`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onIndexChange(null)}
                aria-label="Close"
                className="grid h-8 w-8 place-items-center rounded-full text-muted-foreground transition hover:bg-white/10 hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-5 py-5">
              <div className="space-y-2">
                <DialogTitle className="text-3xl font-semibold leading-tight">{name}</DialogTitle>
                <DialogDescription asChild>
                  <div className="flex flex-wrap gap-2">
                    {isRuler ? (
                      <>
                        <span className="chip">
                          <Crown className="h-3 w-3 text-amber-300" /> {formatRange(item.data.reignStart, item.data.reignEnd)}
                        </span>
                        <span className="chip">{spanYears(item.data.reignStart, item.data.reignEnd)} years on the throne</span>
                      </>
                    ) : (
                      <>
                        <span className="chip">
                          <Landmark className="h-3 w-3 text-amber-300" /> {item.data.period}
                        </span>
                        {item.data.location && (
                          <span className="chip">
                            <MapPin className="h-3 w-3" /> {item.data.location}
                          </span>
                        )}
                      </>
                    )}
                  </div>
                </DialogDescription>
              </div>

              {isRuler ? (
                <>
                  {item.data.notable && (
                    <p className="border-l-2 border-amber-400/70 pl-4 font-playfair text-lg italic leading-relaxed text-foreground/90">
                      {item.data.notable}
                    </p>
                  )}
                  <Section icon={Trophy} title="Achievements" items={item.data.achievements} tone="text-amber-300" dot="bg-amber-300" />
                  <Section icon={Swords} title="Campaigns & victories" items={item.data.militaryVictories} tone="text-rose-400" dot="bg-rose-400" />
                  {item.data.achievements.length === 0 && item.data.militaryVictories.length === 0 && (
                    <p className="text-sm text-muted-foreground">A detailed biography for this ruler is still being written.</p>
                  )}
                </>
              ) : (
                <>
                  <p className="text-sm leading-relaxed text-foreground/85">{item.data.details ?? item.data.description}</p>
                  {item.data.architecturalStyle && (
                    <section className="space-y-1.5">
                      <h3 className="font-inter text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Style</h3>
                      <p className="text-sm leading-relaxed text-foreground/85">{item.data.architecturalStyle}</p>
                    </section>
                  )}
                  <Section icon={Trophy} title="Why it matters" items={item.data.significance} tone="text-amber-300" dot="bg-amber-300" />
                  {item.data.currentStatus && <span className="chip">{item.data.currentStatus}</span>}
                </>
              )}
            </div>

            <footer className="flex items-center gap-1 border-t border-white/[0.07] px-3 py-2.5">
              <button
                type="button"
                onClick={() => toggle(saveId)}
                aria-pressed={isSaved(saveId)}
                className="flex items-center gap-2 rounded-full px-3 py-2 text-sm transition hover:bg-white/5"
              >
                <Bookmark
                  key={String(isSaved(saveId))}
                  className={cn("h-5 w-5", isSaved(saveId) && "animate-pop fill-amber-300 text-amber-300")}
                />
                {isSaved(saveId) ? "Saved" : "Save"}
              </button>
              <button
                type="button"
                onClick={copyLink}
                className="flex items-center gap-2 rounded-full px-3 py-2 text-sm transition hover:bg-white/5"
              >
                {copied ? <Check className="h-5 w-5 text-emerald-400" /> : <Link2 className="h-5 w-5" />}
                {copied ? "Link copied" : "Copy link"}
              </button>
              <span className="ml-auto pr-2 text-xs text-muted-foreground">
                {index! + 1} / {items.length}
              </span>
            </footer>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PostDialog;
