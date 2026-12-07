export type Era = "Ancient" | "Medieval" | "Modern";

export interface Ruler {
  name: string;
  /** Negative numbers are BCE years. */
  reignStart: number;
  reignEnd: number;
  notable?: string;
  image?: string;
  achievements?: string[];
  militaryVictories?: string[];
}

export interface Kingdom {
  id: string;
  name: string;
  dynasty?: string;
  /** Negative numbers are BCE years. */
  startYear: number;
  endYear: number;
  period: Era;
  capital: string;
  /** One-line hook shown on cards. */
  tagline?: string;
  /** A short paragraph shown at the top of the kingdom page. */
  summary?: string;
  image?: string;
  achievements?: string[];
  majorWars?: string[];
  militaryCampaigns?: string[];
  wars?: { name: string; period: string; description: string; outcome: string }[];
  highlights?: { title: string; category: string; description: string }[];
  monuments?: {
    name: string;
    location: string;
    period: string;
    description: string;
    type: string;
    image?: string;
  }[];
  rulers: Ruler[];
  territory: {
    lat: number;
    lng: number;
    /** Position on the India map SVG (viewBox 0 0 800 900). */
    x: number;
    y: number;
  };
  color: string;
  importance: "major" | "medium" | "minor";
  stateColor: string;
  architecturalMarvels?: {
    name: string;
    image: string;
    description: string;
  }[];
}
