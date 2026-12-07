import { Era, Kingdom, Ruler } from './types';
import { ancientKingdoms } from './kingdoms/ancient';
import { medievalKingdoms } from './kingdoms/medieval';
import { modernKingdoms } from './kingdoms/modern';
import { regionalKingdoms } from './kingdoms/regional';
import { kingdomMeta } from './kingdomMeta';
import { getRulerDetails } from './rulerDetails';
import { getArchitectureDetails } from './architectureDetails';
import { getAchievementsData, getArchitectureData, getWarsData } from './kingdomExtras';

export type { Kingdom, Ruler, Era } from './types';

export const ERAS: { id: Era; label: string; range: string; blurb: string }[] = [
  { id: "Ancient", label: "Ancient", range: "321 BCE – 1200 CE", blurb: "Mauryas, Guptas and the great temple builders of the south." },
  { id: "Medieval", label: "Medieval", range: "1200 – 1700 CE", blurb: "Sultanates, Rajput kingdoms, Vijayanagara and the Mughals." },
  { id: "Modern", label: "Early Modern", range: "1700 – 1947 CE", blurb: "Marathas, Mysore and the Sikh Empire face the East India Company." },
];

/** All kingdoms with presentation metadata applied, ordered by founding year. */
export const kingdoms: Kingdom[] = [
  ...ancientKingdoms,
  ...medievalKingdoms,
  ...modernKingdoms,
  ...regionalKingdoms,
]
  .map((k) => {
    const meta = kingdomMeta[k.id];
    if (!meta) return k;
    return {
      ...k,
      tagline: k.tagline ?? meta.tagline,
      summary: k.summary ?? meta.summary,
      image: meta.cover ?? k.image,
      territory: { ...k.territory, x: meta.x ?? k.territory.x, y: meta.y ?? k.territory.y },
    };
  })
  .sort((a, b) => a.startYear - b.startYear);

export const getKingdom = (id?: string) => kingdoms.find((k) => k.id === id);

export const getKingdomsForYear = (year: number): Kingdom[] =>
  kingdoms.filter((k) => year >= k.startYear && year <= k.endYear);

export const getRulersForYear = (kingdom: Kingdom, year: number) =>
  kingdom.rulers.filter((r) => year >= r.reignStart && year <= r.reignEnd);

export interface RulerProfile extends Ruler {
  id: string;
  kingdomId: string;
  kingdomName: string;
  achievements: string[];
  militaryVictories: string[];
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Merges the short ruler entry with its longer biography, if one exists. */
export const getRulerProfile = (ruler: Ruler, kingdom: Kingdom): RulerProfile => {
  const d = getRulerDetails(ruler.name, kingdom.name);
  return {
    ...ruler,
    id: `${kingdom.id}-${slug(ruler.name)}`,
    kingdomId: kingdom.id,
    kingdomName: kingdom.name,
    notable: ruler.notable ?? d.notable,
    image: ruler.image ?? d.image,
    achievements: ruler.achievements?.length ? ruler.achievements : d.achievements ?? [],
    militaryVictories: ruler.militaryVictories?.length ? ruler.militaryVictories : d.militaryVictories ?? [],
  };
};

export const getRulers = (kingdom: Kingdom) => kingdom.rulers.map((r) => getRulerProfile(r, kingdom));

export const getWars = (kingdom: Kingdom) => kingdom.wars ?? getWarsData(kingdom.name);

export const getHighlights = (kingdom: Kingdom) => kingdom.highlights ?? getAchievementsData(kingdom.name);

export interface MonumentProfile {
  name: string;
  location: string;
  period: string;
  description: string;
  type: string;
  image?: string;
  details?: string;
  architecturalStyle?: string;
  significance?: string[];
  currentStatus?: string;
  kingdomId: string;
  kingdomName: string;
}

export const getMonuments = (kingdom: Kingdom): MonumentProfile[] =>
  (kingdom.monuments ?? getArchitectureData(kingdom.name)).map((m) => {
    const d = getArchitectureDetails(m.name);
    return {
      ...m,
      image: m.image || d?.image,
      details: d?.details,
      architecturalStyle: d?.architecturalStyle,
      significance: d?.significance,
      currentStatus: d?.currentStatus,
      kingdomId: kingdom.id,
      kingdomName: kingdom.name,
    };
  });

export const allRulers = (): RulerProfile[] => kingdoms.flatMap(getRulers);

export const allMonuments = (): MonumentProfile[] => kingdoms.flatMap(getMonuments);

export const siteStats = () => ({
  kingdoms: kingdoms.length,
  rulers: kingdoms.reduce((n, k) => n + k.rulers.length, 0),
  monuments: allMonuments().length,
  years: Math.max(...kingdoms.map((k) => k.endYear)) - Math.min(...kingdoms.map((k) => k.startYear)),
});
