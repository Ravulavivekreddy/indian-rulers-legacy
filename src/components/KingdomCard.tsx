import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Kingdom, getRulers } from "@/data/kingdoms";
import { formatRange } from "@/lib/years";
import { cn } from "@/lib/utils";
import SmartImage from "./SmartImage";
import StoryAvatar from "./StoryAvatar";

const ERA_STYLE: Record<string, string> = {
  Ancient: "text-amber-200 border-amber-300/30 bg-amber-400/10",
  Medieval: "text-orange-200 border-orange-300/30 bg-orange-400/10",
  Modern: "text-rose-200 border-rose-300/30 bg-rose-400/10",
};

export const EraBadge = ({ era, className }: { era: string; className?: string }) => (
  <span className={cn("chip border backdrop-blur", ERA_STYLE[era], className)}>{era === "Modern" ? "Early Modern" : era}</span>
);

const KingdomCard = ({ kingdom, priority }: { kingdom: Kingdom; priority?: boolean }) => {
  const rulers = getRulers(kingdom);
  return (
    <Link
      to={`/kingdom/${kingdom.id}`}
      className="group relative flex aspect-[4/5] min-w-0 flex-col overflow-hidden rounded-3xl border border-white/[0.07] bg-card outline-none ring-amber-300/60 transition duration-500 hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_30px_60px_-20px_rgba(245,158,11,0.25)] focus-visible:ring-2"
    >
      <SmartImage
        src={kingdom.image}
        alt={kingdom.name}
        name={kingdom.name}
        priority={priority}
        className="absolute inset-0 h-full w-full"
        imgClassName="transition-transform [transition-duration:1200ms] ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/0" />

      <div className="relative flex items-center justify-between p-4">
        <EraBadge era={kingdom.period} />
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white opacity-0 backdrop-blur transition duration-300 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <div className="relative mt-auto space-y-3 p-5">
        <p className="text-xs font-medium tracking-wide text-amber-200/90">{formatRange(kingdom.startYear, kingdom.endYear)}</p>
        <div>
          <h3 className="text-2xl font-semibold leading-tight text-white">{kingdom.name}</h3>
          {kingdom.tagline && <p className="mt-1 text-sm text-white/70">{kingdom.tagline}</p>}
        </div>
        <div className="flex items-center justify-between gap-3 pt-1">
          <div className="flex items-center">
            <div className="flex -space-x-2">
              {rulers.slice(0, 4).map((r) => (
                <StoryAvatar key={r.id} name={r.name} image={r.image} size="sm" className="ring-2 ring-black/60 rounded-full" />
              ))}
            </div>
            <span className="ml-2 whitespace-nowrap text-xs text-white/70">{rulers.length} rulers</span>
          </div>
          <span className="flex min-w-0 items-center gap-1 text-xs text-white/60">
            <MapPin className="h-3 w-3 shrink-0" />
            <span className="truncate">{kingdom.capital}</span>
          </span>
        </div>
      </div>
    </Link>
  );
};

export default KingdomCard;
