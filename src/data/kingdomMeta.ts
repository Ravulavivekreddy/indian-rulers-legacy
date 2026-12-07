// Presentation data for each kingdom: card taglines, summaries, cover images
// and map positions (SVG viewBox 0 0 800 900 used by IndiaMap).

import cholaCover from '@/assets/chola-kingdom-image.webp';
import pallavaCover from '@/assets/pallava.webp';
import guptaCover from '@/assets/gupta-empire.webp';
import mauryaCover from '@/assets/ashoka-great.webp';
import delhiCover from '@/assets/qutub-minar.webp';
import mughalCover from '@/assets/taj-mahal.webp';
import marathaCover from '@/assets/raigad-fort.webp';
import vijayanagaraCover from '@/assets/hampi-monuments.webp';
import bahmaniCover from '@/assets/bahmani-sultanate.webp';
import ahomCover from '@/assets/rang-ghar.webp';
import mewarCover from '@/assets/city-palace.webp';
import marwarCover from '@/assets/mehrangarh-fort.webp';
import mysoreCover from '@/assets/daria-daulat-bagh.webp';
import sikhCover from '@/assets/harmandir-sahib.webp';

export interface KingdomMeta {
  tagline: string;
  summary: string;
  cover?: string;
  x?: number;
  y?: number;
}

export const kingdomMeta: Record<string, KingdomMeta> = {
  maurya: {
    tagline: "India's first great empire",
    summary:
      "Founded by Chandragupta Maurya with the counsel of Chanakya, the Mauryan Empire united most of the subcontinent for the first time. Under Ashoka it turned from conquest to dhamma, carving edicts of tolerance and non-violence across its realm.",
    cover: mauryaCover,
    x: 450, y: 415,
  },
  satavahana: {
    tagline: "Lords of the Deccan",
    summary:
      "The Satavahanas ruled the Deccan for more than four centuries, issuing some of India's earliest royal coinage, patronising Buddhist sites such as Amaravati, and trading across the Indian Ocean with Rome.",
    x: 300, y: 715,
  },
  gupta: {
    tagline: "The classical golden age",
    summary:
      "The Gupta age is remembered for Kalidasa's poetry, Aryabhata's astronomy, the decimal system and the earliest free-standing Hindu temples. Its rulers combined military reach with lavish patronage of learning at Nalanda.",
    cover: guptaCover,
    x: 438, y: 430,
  },
  pallava: {
    tagline: "Architects of Mahabalipuram",
    summary:
      "From Kanchipuram the Pallavas pioneered Dravidian temple architecture, moving from rock-cut shrines to the structural Shore Temple, and carried Indian culture across the sea to Southeast Asia.",
    cover: pallavaCover,
    x: 295, y: 800,
  },
  chola: {
    tagline: "Masters of land and sea",
    summary:
      "The Imperial Cholas built one of the most powerful states in Indian history. Rajaraja I and Rajendra I raised the Brihadeeswarar temple, sent fleets to Sri Lanka and Southeast Asia, and ran a sophisticated system of village self-government.",
    cover: cholaCover,
    x: 285, y: 845,
  },
  delhi_sultanate: {
    tagline: "Five dynasties, one throne",
    summary:
      "For three centuries the Mamluk, Khalji, Tughlaq, Sayyid and Lodi dynasties ruled from Delhi. The Sultanate held back the Mongols, introduced Indo-Islamic architecture and ended at the first Battle of Panipat.",
    cover: delhiCover,
    x: 240, y: 350,
  },
  mughal: {
    tagline: "Empire of marble and miniature",
    summary:
      "Babur's victory at Panipat began an empire that, under Akbar, Jahangir and Shah Jahan, became one of the richest in the world. The Mughals left the Taj Mahal, a refined court culture and an administrative system that outlived them.",
    cover: mughalCover,
    x: 262, y: 378,
  },
  maratha: {
    tagline: "Swarajya from the hill forts",
    summary:
      "Shivaji forged a Maratha state from the forts of the Sahyadris. Under the Peshwas it grew into the dominant power of 18th-century India before its defeat by the British in 1818.",
    cover: marathaCover,
    x: 160, y: 640,
  },
  vijayanagara: {
    tagline: "The city of victory",
    summary:
      "Founded by Harihara and Bukka, Vijayanagara became the bulwark of the south. At its height under Krishnadevaraya its capital at Hampi was among the largest cities in the world.",
    cover: vijayanagaraCover,
    x: 205, y: 720,
  },
  bahmani: {
    tagline: "The first Deccan Sultanate",
    summary:
      "The Bahmani Sultanate broke away from Delhi in 1347 and ruled the Deccan from Gulbarga and Bidar. Its minister Mahmud Gawan built a celebrated madrasa before the state split into five successor sultanates.",
    cover: bahmaniCover,
    x: 225, y: 670,
  },
  marwar: {
    tagline: "Rathores of the Thar",
    summary:
      "The Rathore rulers of Marwar held the desert kingdom from Mandore and later Jodhpur, where Rao Jodha raised the Mehrangarh Fort in 1459. Marwar remained a princely state until India's independence.",
    cover: marwarCover,
    x: 120, y: 420,
  },
  mewar: {
    tagline: "The kingdom that would not bow",
    summary:
      "The Sisodia ranas of Mewar are remembered for their long resistance to the Sultanate and the Mughals, from Rana Sanga at Khanwa to Maharana Pratap at Haldighati.",
    cover: mewarCover,
    x: 140, y: 465,
  },
  ahom: {
    tagline: "Six centuries in the Brahmaputra valley",
    summary:
      "The Ahoms ruled Assam for nearly 600 years, kept meticulous court chronicles called buranjis, and famously defeated the Mughal fleet at the Battle of Saraighat in 1671.",
    cover: ahomCover,
    x: 660, y: 372,
  },
  mysore: {
    tagline: "The Tigers of Mysore",
    summary:
      "Hyder Ali and his son Tipu Sultan turned Mysore into a modern military state, pioneering iron-cased war rockets and fighting four wars against the East India Company until the fall of Srirangapatna in 1799.",
    cover: mysoreCover,
    x: 215, y: 790,
  },
  sikh: {
    tagline: "The Lion of Punjab",
    summary:
      "Maharaja Ranjit Singh united the Sikh misls into an empire stretching from Kashmir to Peshawar, with a modern, European-trained army. It was annexed by the British after the Anglo-Sikh wars.",
    cover: sikhCover,
    x: 192, y: 278,
  },
};
