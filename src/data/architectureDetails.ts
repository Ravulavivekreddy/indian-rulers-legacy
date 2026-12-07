// Detailed descriptions of monuments, keyed by structure name.
import brihadeeswararTempleImg from '@/assets/brihadeeswarar-temple.webp';
import gangaikondaCholapuramImg from '@/assets/gangaikonda-cholapuram.webp';
import panchaRathasImg from '@/assets/pancha-rathas.webp';
import shoreTempleImg from '@/assets/shore-temple.webp';

import tajMahalImg from '@/assets/taj-mahal.webp';
import redFortImg from '@/assets/red-fort-alt.webp';
import fatehpursikriImg from '@/assets/fatehpur-sikri.webp';
import hampiMonumentsImg from '@/assets/hampi-monuments-alt.webp';

import vittalaTempleImg from '@/assets/vittala-temple.webp';
import dashavataraTempleImg from '@/assets/dashavatara-temple.webp';
import udayagiriCavesImg from '@/assets/udayagiri-caves.webp';
import qutubMinarImg from '@/assets/qutub-minar.webp';
import alaiDarwazaImg from '@/assets/alai-darwaza.webp';
import tughlaqabadFortImg from '@/assets/tughlaqabad-fort.webp';
import golGumbazImg from '@/assets/gol-gumbaz.webp';
import mahmudGawanMadrasaImg from '@/assets/mahmud-gawan-madrasa.webp';
import talatalGharImg from '@/assets/talatal-ghar.webp';
import rangGharImg from '@/assets/rang-ghar.webp';
import cityPalaceImg from '@/assets/city-palace.webp';
import kumbhalgarhFortImg from '@/assets/kumbhalgarh-fort.webp';
import mehrangarhFortImg from '@/assets/mehrangarh-fort.webp';
import umaidBhawanPalaceImg from '@/assets/umaid-bhawan-palace.webp';
import harmandirSahibImg from '@/assets/harmandir-sahib.webp';
import ramBaghPalaceImg from '@/assets/ram-bagh-palace.webp';
import dariaDaulatBaghImg from '@/assets/daria-daulat-bagh.webp';
import jamaMasjidImg from '@/assets/jama-masjid.webp';

export interface MonumentDetails {
  image: string;
  details: string;
  architecturalStyle: string;
  significance: string[];
  currentStatus: string;
}

export const getArchitectureDetails = (structureName: string): MonumentDetails | undefined => {
  const architectureDatabase: Record<string, {
    image: string;
    details: string;
    architecturalStyle: string;
    significance: string[];
    currentStatus: string;
  }> = {
    "Brihadeeswarar Temple": {
      image: brihadeeswararTempleImg,
      details: "The Brihadeeswarar Temple, also known as Peruvudaiyar Kovil, is a magnificent Hindu temple dedicated to Lord Shiva. Built by Raja Raja Chola I in Thanjavur, it stands as a UNESCO World Heritage Site and is an architectural marvel of the Chola dynasty. The temple is renowned for its massive vimana (tower), intricate carvings, and grand scale, symbolizing the zenith of Chola architectural achievement.",
      architecturalStyle: "Dravidian architecture with intricate carvings and massive vimana tower. Represents the zenith of Chola architectural achievement.",
      significance: [
        "UNESCO World Heritage Site",
        "Architectural marvel of the Chola dynasty",
        "Symbol of Tamil culture and religious devotion",
        "Attracts scholars and tourists worldwide"
      ],
      currentStatus: "UNESCO World Heritage Site - Well preserved"
    },
    "Gangaikonda Cholapuram": {
      image: gangaikondaCholapuramImg,
      details: "Gangaikonda Cholapuram was established by Rajendra Chola I to commemorate his victorious expedition to the Ganges River. This temple city is celebrated for its grand architecture, including a towering vimana and exquisite sculptures. It served as the capital of the Chola Empire for several centuries and remains a testament to the empire's power and artistic excellence.",
      architecturalStyle: "Dravidian architecture with grand vimana and exquisite sculptures. Symbolizes the power and artistic excellence of the Chola Empire.",
      significance: [
        "Capital of the Chola Empire for several centuries",
        "Architectural masterpiece with towering vimana",
        "Cultural and historical significance",
        "Attracts historians and tourists worldwide"
      ],
      currentStatus: "Historical monument - Well preserved"
    },
    "Dashavatara Temple": {
      image: dashavataraTempleImg,
      details: "Early example of Gupta temple architecture",
      architecturalStyle: "Gupta style temple architecture",
      significance: [
        "One of the earliest Hindu temples",
        "Represents Gupta architectural innovation",
        "Important religious site"
      ],
      currentStatus: "Historical monument"
    },
    "Udayagiri Caves": {
      image: udayagiriCavesImg,
      details: "Rock-cut caves with Hindu and Jain sculptures",
      architecturalStyle: "Rock-cut architecture",
      significance: [
        "Important religious and historical site",
        "Showcases early Indian rock-cut architecture",
        "Contains significant sculptures and inscriptions"
      ],
      currentStatus: "Protected heritage site"
    },
    "Pancha Rathas": {
      image: panchaRathasImg,
      details: "A group of monolithic rock-cut temples at Mahabalipuram, representing the architectural brilliance of the Pallava dynasty.",
      architecturalStyle: "Dravidian rock-cut architecture",
      significance: [
        "UNESCO World Heritage Site",
        "Architectural masterpiece of Pallava dynasty",
        "Important religious site"
      ],
      currentStatus: "UNESCO World Heritage Site - Well preserved"
    },
    
    "Shore Temple": {
      image: shoreTempleImg,
      details: "The Shore Temple is a UNESCO World Heritage Site located in Mahabalipuram. It is one of the earliest examples of structural temples in South India, built with granite blocks. The temple overlooks the Bay of Bengal and showcases the elegance of Pallava architecture.",
      architecturalStyle: "Dravidian architecture with coastal structural elements",
      significance: [
        "UNESCO World Heritage Site",
        "Important coastal temple",
        "Early example of structural Dravidian architecture"
      ],
      currentStatus: "UNESCO World Heritage Site - Well preserved"
    },
    "Taj Mahal": {
      image: tajMahalImg,
      details: "The Taj Mahal, located in Agra, is a UNESCO World Heritage Site and one of the most iconic monuments in the world. Built by Mughal Emperor Shah Jahan in memory of his wife Mumtaz Mahal, it is a symbol of love and architectural brilliance. The white marble mausoleum is renowned for its stunning symmetry, intricate carvings, and beautiful gardens, attracting millions of visitors each year.",
      architecturalStyle: "Mughal architecture with Persian, Indian, and Islamic influences. Features include a white marble mausoleum, intricate inlay work, and expansive gardens.",
      significance: [
        "UNESCO World Heritage Site",
        "Symbol of love and architectural brilliance",
        "One of the Seven Wonders of the World",
        "Major tourist attraction in India"
      ],
      currentStatus: "UNESCO World Heritage Site - Well preserved"
    },
    "Red Fort": {
      image: redFortImg,
      details: "The Red Fort, also known as Lal Qila, is a UNESCO World Heritage Site located in Delhi. Built by Mughal Emperor Shah Jahan in the 17th century  as the main residence of the Mughal emperors, it is a symbol of India's rich history and architectural grandeur. The fort is renowned for its massive red sandstone walls, intricate carvings, and beautiful gardens. It served as the ceremonial and political center of Mughal rule for nearly 200 years.",
      architecturalStyle: "Mughal architecture with red sandstone walls, intricate carvings, and expansive gardens. Represents the zenith of Mughal architectural achievement.",
      significance: [
        "UNESCO World Heritage Site",
        "Symbol of India's rich history and architectural grandeur",
        "Former residence of Mughal emperors",
        "Major tourist attraction in Delhi"
      ],
      currentStatus: "UNESCO World Heritage Site - Well preserved"
    },
    "Fatehpur Sikri": {
      image: fatehpursikriImg,
      details: "Fatehpur Sikri, built by Mughal Emperor Akbar in the late 16th century, is a UNESCO World Heritage Site and a masterpiece of Mughal architecture. It served as the capital of the Mughal Empire for a brief period and is known for its stunning red sandstone structures, intricate carvings, and harmonious blend of Persian, Indian, and Islamic architectural styles. The city features several notable structures, including the Buland Darwaza, Diwan-i-Khas, and the Tomb of Salim Chishti.",
      architecturalStyle: "Mughal architecture with red sandstone structures, intricate carvings, and a blend of Persian, Indian, and Islamic styles. Represents the zenith of Mughal architectural achievement.",
      significance: [
        "UNESCO World Heritage Site",
        "Former capital of the Mughal Empire",
        "Architectural marvel with unique structures",
        "Major tourist attraction in Uttar Pradesh"
      ],
      currentStatus: "UNESCO World Heritage Site - Well preserved"
    },
    "Hampi Monuments": {
      image: hampiMonumentsImg,
      details: "Hampi, a UNESCO World Heritage Site, is an ancient city in Karnataka known for its stunning ruins and temples from the Vijayanagara Empire. The site features a unique blend of Dravidian and Indo-Islamic architecture, with iconic structures like the Virupaksha Temple, Vittala Temple, and the Royal Enclosure. Hampi's landscape is dotted with boulders, hills, and lush greenery, making it a remarkable archaeological site that reflects the grandeur of the Vijayanagara Empire.",
      architecturalStyle: "Dravidian and Indo-Islamic architecture with intricate carvings, massive stone structures, and unique temple designs. Represents the zenith of Vijayanagara architectural achievement.",
      significance: [
        "UNESCO World Heritage Site",
        "Ancient city of the Vijayanagara Empire",
        "Architectural marvel with unique temple designs",
        "Major tourist attraction in Karnataka"
      ],
      currentStatus: "UNESCO World Heritage Site - Well preserved"
    },
    "Vittala Temple": {
      image: vittalaTempleImg,
      details: "The Vittala Temple in Hampi is renowned for its iconic stone chariot and musical pillars. Built during the Vijayanagara Empire, it showcases the grandeur of Dravidian architecture with its intricate carvings and unique architectural features. The temple complex is dedicated to Lord Vittala, an incarnation of Lord Vishnu, and is a significant pilgrimage site.",
      architecturalStyle: "Dravidian architecture with intricate carvings and unique features like the stone chariot and musical pillars. Represents the zenith of Vijayanagara architectural achievement.",
      significance: [
        "UNESCO World Heritage Site",
        "Iconic stone chariot and musical pillars",
        "Major pilgrimage site dedicated to Lord Vittala",
        "Architectural marvel of the Vijayanagara Empire"
      ],
      currentStatus: "UNESCO World Heritage Site - Well preserved"
    },
    
    "Qutub Minar": {
      image: qutubMinarImg,
      details: "The Qutub Minar, located in Delhi, is the tallest brick minaret in the world. Built by Qutb-ud-din Aibak, it is part of the Qutub complex and represents the early Indo-Islamic architecture with intricate carvings and Quranic inscriptions.",
      architecturalStyle: "Indo-Islamic architecture with sandstone carvings",
      significance: [
        "UNESCO World Heritage Site",
        "Tallest brick minaret in the world",
        "Symbol of Delhi Sultanate power"
      ],
      currentStatus: "UNESCO World Heritage Site - Well preserved"
    },
    "Alai Darwaza": {
      image: alaiDarwazaImg,
      details: "Built by Alauddin Khalji, the Alai Darwaza is a gateway in the Qutub complex. It features pointed arches, red sandstone construction, and intricate lattice work, marking the introduction of true Islamic architecture in India.",
      architecturalStyle: "Indo-Islamic architecture with pointed arches and lattice work",
      significance: [
        "Important gateway in Qutub complex",
        "Showcases Islamic architectural features"
      ],
      currentStatus: "Historical monument"
    },
    "Tughlaqabad Fort": {
      image: tughlaqabadFortImg,
      details: "The Tughlaqabad Fort, built by Ghiyasuddin Tughlaq, is a massive fortification reflecting the militaristic and defensive architecture of the Tughlaq dynasty. It served as the third historic city of Delhi.",
      architecturalStyle: "Tughlaq architecture with massive stone walls",
      significance: [
        "Symbol of Tughlaq military power",
        "Example of early Indo-Islamic fort design"
      ],
      currentStatus: "Ruins - Protected heritage site"
    },
    "Gol Gumbaz": {
      image: golGumbazImg,
      details: "Gol Gumbaz is the mausoleum of Mohammed Adil Shah in Bijapur. Known for its colossal dome—the second-largest in the world—it also features a unique whispering gallery where even whispers can be heard across the dome.",
      architecturalStyle: "Deccan Indo-Islamic architecture with a large hemispherical dome",
      significance: [
        "One of the largest domes in the world",
        "Architectural landmark of the Deccan"
      ],
      currentStatus: "Historical monument - Well preserved"
    },
    "Mahmud Gawan Madrasa": {
      image: mahmudGawanMadrasaImg,
      details: "Located in Bidar, the Mahmud Gawan Madrasa is a Persian-style Islamic educational institution. Built in the 15th century, it represents the Bahmani Sultanate's commitment to learning and cultural patronage.",
      architecturalStyle: "Persian-Islamic architecture with colorful tilework",
      significance: [
        "Important educational institution",
        "Architectural marvel of Bidar"
      ],
      currentStatus: "Ruins - Protected monument"
    },
    "Talatal Ghar": {
      image: talatalGharImg,
      details: "Talatal Ghar in Assam was a royal palace and military base of the Ahom kings. The structure is known for its secret tunnels, underground chambers, and robust construction, reflecting military foresight.",
      architecturalStyle: "Ahom architecture with subterranean passages",
      significance: [
        "Historical seat of Ahom power",
        "Architectural ingenuity with secret tunnels"
      ],
      currentStatus: "Protected archaeological site"
    },
    "Rang Ghar": {
      image: rangGharImg,
      details: "Rang Ghar is one of Asia’s oldest surviving amphitheaters. Built by the Ahom kings, it was used as a royal pavilion for watching traditional games and cultural events.",
      architecturalStyle: "Ahom-style architecture with layered domes",
      significance: [
        "One of Asia’s oldest surviving amphitheaters",
        "Cultural and historical landmark"
      ],
      currentStatus: "Protected heritage site"
    },
    "City Palace": {
      image: cityPalaceImg,
      details: "The City Palace in Udaipur is a grand complex built by various Mewar rulers over centuries. It combines Rajput military architecture with Mughal decorative techniques.",
      architecturalStyle: "Rajput architecture with Mughal influence",
      significance: [
        "Royal residence of Mewar dynasty",
        "Architectural and cultural landmark"
      ],
      currentStatus: "Museum and tourist attraction"
    },
    "Kumbhalgarh Fort": {
      image: kumbhalgarhFortImg,
      details: "Kumbhalgarh Fort is known for having the second-longest continuous wall in the world. It served as a refuge and birthplace of Maharana Pratap, a Mewar hero.",
      architecturalStyle: "Rajput military architecture with extensive fortifications",
      significance: [
        "UNESCO World Heritage Site",
        "Strategic and historical importance"
      ],
      currentStatus: "Well preserved - Tourist site"
    },
    "Mehrangarh Fort": {
      image: mehrangarhFortImg,
      details: "Mehrangarh Fort, perched on a rocky hill in Jodhpur, is a majestic stronghold built by Rao Jodha. It houses several palaces, museums, and galleries showcasing Marwar’s royal heritage.",
      architecturalStyle: "Rajput architecture with massive courtyards and ornate palaces",
      significance: [
        "One of the largest forts in India",
        "Symbol of Marwar's legacy"
      ],
      currentStatus: "Museum and heritage site"
    },
    "Umaid Bhawan Palace": {
      image: umaidBhawanPalaceImg,
      details: "Umaid Bhawan Palace in Jodhpur was constructed during a famine to provide employment. It combines Indian and European styles and is partly a royal residence and luxury hotel.",
      architecturalStyle: "Indo-Deco style with domes and Greco-Roman motifs",
      significance: [
        "Modern royal palace",
        "Blend of eastern and western architectural elements"
      ],
      currentStatus: "Partially royal residence and luxury hotel"
    },
    "Harmandir Sahib": {
      image: harmandirSahibImg,
      details: "The Harmandir Sahib, also known as the Golden Temple, is the spiritual nucleus of Sikhism. Built in Amritsar by Guru Arjan, it features a gold-covered sanctum and a serene holy tank.",
      architecturalStyle: "Sikh architecture with gold gilding and sacred tank",
      significance: [
        "Spiritual center of Sikhism",
        "Architectural marvel"
      ],
      currentStatus: "Active place of worship"
    },
    "Ram Bagh Palace": {
      image: ramBaghPalaceImg,
      details: "Ram Bagh Palace was a garden palace built by Maharaja Ranjit Singh. It served as a summer retreat and now functions as a museum chronicling Sikh heritage.",
      architecturalStyle: "Sikh architecture with garden layout",
      significance: [
        "Royal residence of Ranjit Singh",
        "Now a museum preserving Sikh heritage"
      ],
      currentStatus: "Museum - Well maintained"
    },
    "Daria Daulat Bagh": {
      image: dariaDaulatBaghImg,
      details: "Daria Daulat Bagh, located in Srirangapatna, was Tipu Sultan’s summer palace. Constructed in teakwood, the palace features exquisite frescoes and Indo-Saracenic architecture.",
      architecturalStyle: "Indo-Saracenic architecture with painted interiors",
      significance: [
        "Residence of Tipu Sultan",
        "Beautiful wall murals and woodwork"
      ],
      currentStatus: "Protected heritage site"
    },
   "Jama Masjid": {
  image: jamaMasjidImg,
  details: "Jama Masjid in Srirangapatna was built by Tipu Sultan in the late 18th century. This historical mosque features two tall minarets and an open prayer hall with Persian-style arches. It showcases the architectural grandeur of the Mysore Sultanate period and remains an important religious site today.",
  architecturalStyle: "Indo-Islamic architecture with Persian influences",
  significance: [
    "Built by Tipu Sultan in 1782-84",
    "Features twin minarets and Persian-style arches",
    "Important Islamic religious site in Karnataka",
    "Represents the architectural style of Mysore Sultanate"
  ],
  currentStatus: "Active mosque - Protected heritage site"
}
  };
  return architectureDatabase[structureName] ?? architectureDatabase[structureName.replace(/\s*\(.*\)$/, "")];
};
