import { Kingdom } from '../types';

/**
 * Deccan and eastern kingdoms that fill the gaps between the larger empires
 * on the timeline. They have no portraits yet, so the UI shows monogram art.
 */
export const regionalKingdoms: Kingdom[] = [
  {
    id: "chalukya",
    name: "Chalukyas of Badami",
    dynasty: "Chalukya",
    startYear: 543,
    endYear: 753,
    period: "Ancient",
    capital: "Vatapi (Badami)",
    rulers: [
      { name: "Pulakeshin I", reignStart: 543, reignEnd: 566, notable: "Founded the dynasty and fortified Vatapi" },
      { name: "Kirtivarman I", reignStart: 566, reignEnd: 597, notable: "Defeated the Kadambas and Mauryas of Konkan" },
      { name: "Mangalesha", reignStart: 597, reignEnd: 609, notable: "Commissioned the Badami cave temples" },
      { name: "Pulakeshin II", reignStart: 610, reignEnd: 642, notable: "Stopped Harsha at the Narmada", achievements: ["Defeated Emperor Harsha on the banks of the Narmada", "Received a Persian embassy, per later accounts", "Praised in Ravikirti's Aihole inscription (634 CE)"], militaryVictories: ["Battle of the Narmada against Harsha", "Campaigns against the Pallavas of Kanchi"] },
      { name: "Vikramaditya I", reignStart: 655, reignEnd: 680, notable: "Restored Chalukya power after the Pallava sack of Badami" },
      { name: "Vijayaditya", reignStart: 696, reignEnd: 733, notable: "Long, peaceful reign of temple building" },
      { name: "Vikramaditya II", reignStart: 733, reignEnd: 744, notable: "Captured Kanchipuram and spared its temples" },
      { name: "Kirtivarman II", reignStart: 746, reignEnd: 753, notable: "Last ruler, overthrown by the Rashtrakuta Dantidurga" }
    ],
    wars: [
      { name: "Battle of the Narmada", period: "c. 618–619 CE", description: "Pulakeshin II halted Harsha's southward advance, fixing the Narmada as the frontier between north and south.", outcome: "Victory" },
      { name: "Sack of Vatapi", period: "642 CE", description: "The Pallava king Narasimhavarman I captured Badami; Pulakeshin II died in the fighting.", outcome: "Defeat" },
      { name: "Capture of Kanchipuram", period: "c. 740 CE", description: "Vikramaditya II took the Pallava capital and endowed its Kailasanatha temple instead of looting it.", outcome: "Victory" }
    ],
    highlights: [
      { title: "Birth of Vesara architecture", category: "Architecture", description: "Aihole, Badami and Pattadakal blended northern Nagara and southern Dravida temple styles." },
      { title: "Aihole inscription", category: "Literature", description: "Ravikirti's Sanskrit prasasti of 634 CE is a landmark of early Kannada-country history." },
      { title: "Unifying the Deccan", category: "Political", description: "First dynasty to rule the whole region between the Narmada and the Kaveri." }
    ],
    monuments: [
      { name: "Pattadakal Group of Monuments", location: "Karnataka", period: "7th–8th century CE", description: "UNESCO World Heritage Site where Nagara and Dravida temples stand side by side.", type: "Temple Complex" },
      { name: "Badami Cave Temples", location: "Badami, Karnataka", period: "6th century CE", description: "Four rock-cut cave temples carved into the sandstone cliffs above Agastya lake.", type: "Rock-cut Caves" },
      { name: "Durga Temple, Aihole", location: "Aihole, Karnataka", period: "7th–8th century CE", description: "Apsidal temple from the 'cradle of Indian temple architecture'.", type: "Temple" }
    ],
    territory: { lat: 15.9, lng: 75.7, x: 190, y: 705 },
    color: "heritage-gold",
    importance: "medium",
    stateColor: "#C9A227"
  },
  {
    id: "rashtrakuta",
    name: "Rashtrakuta Empire",
    dynasty: "Rashtrakuta",
    startYear: 753,
    endYear: 982,
    period: "Ancient",
    capital: "Manyakheta",
    rulers: [
      { name: "Dantidurga", reignStart: 735, reignEnd: 756, notable: "Overthrew the Chalukyas and founded the empire" },
      { name: "Krishna I", reignStart: 756, reignEnd: 774, notable: "Commissioned the Kailasa temple at Ellora" },
      { name: "Govinda III", reignStart: 793, reignEnd: 814, notable: "Campaigned from Kannauj to Kanchi" },
      { name: "Amoghavarsha I", reignStart: 814, reignEnd: 878, notable: "Scholar-king, built Manyakheta", achievements: ["Founded the capital at Manyakheta", "Credited with the Kavirajamarga, the earliest surviving Kannada work on poetics", "Patron of Jain scholars such as Jinasena"] },
      { name: "Indra III", reignStart: 914, reignEnd: 929, notable: "Raided and briefly occupied Kannauj" },
      { name: "Krishna III", reignStart: 939, reignEnd: 967, notable: "Defeated the Cholas at Takkolam" }
    ],
    wars: [
      { name: "Tripartite Struggle", period: "8th–10th century CE", description: "Long contest with the Palas and Gurjara-Pratiharas for control of Kannauj.", outcome: "Mixed" },
      { name: "Battle of Takkolam", period: "949 CE", description: "Krishna III defeated the Chola army under prince Rajaditya and occupied Tondaimandalam.", outcome: "Victory" }
    ],
    highlights: [
      { title: "Kailasa Temple", category: "Architecture", description: "The largest monolithic rock-cut structure in the world, carved top-down at Ellora." },
      { title: "Kannada literature", category: "Literature", description: "Royal patronage produced classics of Kannada and Sanskrit, including the Kavirajamarga." },
      { title: "Pan-Indian power", category: "Political", description: "Arab travellers counted the Rashtrakuta king among the four great rulers of the world." }
    ],
    monuments: [
      { name: "Kailasa Temple, Ellora", location: "Maharashtra", period: "8th century CE", description: "A complete temple cut from a single basalt cliff; part of the Ellora UNESCO site.", type: "Rock-cut Temple" },
      { name: "Jain Narayana Temple", location: "Pattadakal, Karnataka", period: "9th century CE", description: "Jain basadi built under Rashtrakuta patronage.", type: "Temple" }
    ],
    territory: { lat: 17.2, lng: 77.1, x: 232, y: 662 },
    color: "heritage-gold",
    importance: "major",
    stateColor: "#B8860B"
  },
  {
    id: "pala",
    name: "Pala Empire",
    dynasty: "Pala",
    startYear: 750,
    endYear: 1161,
    period: "Ancient",
    capital: "Pataliputra / Gauda",
    rulers: [
      { name: "Gopala", reignStart: 750, reignEnd: 770, notable: "Chosen by chieftains to end anarchy in Bengal" },
      { name: "Dharmapala", reignStart: 770, reignEnd: 810, notable: "Founded Vikramashila university" },
      { name: "Devapala", reignStart: 810, reignEnd: 850, notable: "Took the empire to its widest extent" },
      { name: "Mahipala I", reignStart: 988, reignEnd: 1038, notable: "Revived Pala power after decline" },
      { name: "Ramapala", reignStart: 1077, reignEnd: 1130, notable: "Recovered Varendra from the Kaivarta revolt" }
    ],
    wars: [
      { name: "Tripartite Struggle", period: "8th–10th century CE", description: "Fought the Rashtrakutas and Pratiharas for Kannauj.", outcome: "Mixed" },
      { name: "Recovery of Varendra", period: "c. 1080 CE", description: "Ramapala crushed the Kaivarta rebellion and restored Pala rule in north Bengal.", outcome: "Victory" }
    ],
    highlights: [
      { title: "Great monasteries", category: "Education", description: "Patronised Nalanda and founded Vikramashila and Somapura, drawing students from across Asia." },
      { title: "Buddhism abroad", category: "Religion", description: "Pala-era scholars such as Atisha carried Buddhism to Tibet." },
      { title: "Pala school of art", category: "Art", description: "Bronze and black-stone sculpture that shaped Himalayan and Southeast Asian art." }
    ],
    monuments: [
      { name: "Somapura Mahavihara", location: "Paharpur (Bangladesh)", period: "8th century CE", description: "One of the largest monasteries south of the Himalayas; a UNESCO World Heritage Site.", type: "Monastery" },
      { name: "Vikramashila", location: "Bhagalpur, Bihar", period: "c. 800 CE", description: "Ruins of the university founded by Dharmapala.", type: "University" }
    ],
    territory: { lat: 25.0, lng: 88.1, x: 492, y: 440 },
    color: "heritage-gold",
    importance: "major",
    stateColor: "#DAA520"
  },
  {
    id: "kakatiya",
    name: "Kakatiya Dynasty",
    dynasty: "Kakatiya",
    startYear: 1163,
    endYear: 1323,
    period: "Medieval",
    capital: "Orugallu (Warangal)",
    rulers: [
      { name: "Rudradeva", reignStart: 1158, reignEnd: 1195, notable: "Declared independence and built the Thousand Pillar Temple" },
      { name: "Ganapati Deva", reignStart: 1199, reignEnd: 1262, notable: "Longest reign; united the Telugu lands", achievements: ["Moved the capital to Orugallu (Warangal)", "His general Recharla Rudra built the Ramappa Temple (1213)", "Encouraged trade through the port of Motupalli"] },
      { name: "Rudrama Devi", reignStart: 1262, reignEnd: 1289, notable: "One of the few women to rule in medieval India", achievements: ["Ruled in her own name and held off rival feudatories", "Completed the fortifications of Warangal", "Her kingdom was praised by Marco Polo"] },
      { name: "Prataparudra II", reignStart: 1289, reignEnd: 1323, notable: "Last ruler, defeated by the Tughlaqs" }
    ],
    wars: [
      { name: "Siege of Warangal", period: "1310 CE", description: "Alauddin Khalji's general Malik Kafur besieged Warangal; Prataparudra agreed to pay tribute.", outcome: "Defeat" },
      { name: "Fall of Warangal", period: "1323 CE", description: "Ulugh Khan, the future Muhammad bin Tughluq, captured Warangal and ended the dynasty.", outcome: "Defeat" }
    ],
    highlights: [
      { title: "Ramappa Temple", category: "Architecture", description: "UNESCO World Heritage Site (2021) famed for its floating bricks and sculpted brackets." },
      { title: "Tank irrigation", category: "Engineering", description: "Built large lakes such as Pakhal and Ramappa that still irrigate Telangana." },
      { title: "Telugu unity", category: "Political", description: "First dynasty to bring most Telugu-speaking regions under one rule." }
    ],
    monuments: [
      { name: "Ramappa Temple", location: "Palampet, Telangana", period: "1213 CE", description: "Rudreswara temple with sculptures of dancers and lightweight bricks that float on water.", type: "Temple" },
      { name: "Thousand Pillar Temple", location: "Hanamkonda, Telangana", period: "1163 CE", description: "Star-shaped temple dedicated to Shiva, Vishnu and Surya.", type: "Temple" },
      { name: "Warangal Fort", location: "Warangal, Telangana", period: "13th century CE", description: "Concentric walls and the four Kakatiya Kala Thoranam gateways, now Telangana's emblem.", type: "Fort" }
    ],
    territory: { lat: 18.0, lng: 79.6, x: 300, y: 640 },
    color: "heritage-saffron",
    importance: "medium",
    stateColor: "#E07B39"
  },
  {
    id: "hoysala",
    name: "Hoysala Empire",
    dynasty: "Hoysala",
    startYear: 1026,
    endYear: 1343,
    period: "Medieval",
    capital: "Dwarasamudra (Halebidu)",
    rulers: [
      { name: "Nripa Kama II", reignStart: 1026, reignEnd: 1047, notable: "Early Hoysala chieftain under the Chalukyas" },
      { name: "Vishnuvardhana", reignStart: 1108, reignEnd: 1152, notable: "Built the Chennakeshava Temple at Belur", achievements: ["Commissioned the Chennakeshava Temple at Belur (1117)", "Expanded Hoysala territory by defeating the Cholas at Talakad", "Patron of the philosopher Ramanuja"] },
      { name: "Veera Ballala II", reignStart: 1173, reignEnd: 1220, notable: "Won full independence from the Chalukyas" },
      { name: "Vira Narasimha II", reignStart: 1220, reignEnd: 1235, notable: "Intervened in Chola and Pandya affairs" },
      { name: "Veera Ballala III", reignStart: 1292, reignEnd: 1343, notable: "Last great ruler; resisted the Delhi Sultanate" }
    ],
    wars: [
      { name: "Battle of Talakad", period: "1116 CE", description: "Vishnuvardhana drove the Cholas out of Gangavadi.", outcome: "Victory" },
      { name: "Independence from the Chalukyas", period: "1187 CE", description: "Veera Ballala II defeated the Western Chalukyas and declared sovereignty.", outcome: "Victory" },
      { name: "Raid on Dwarasamudra", period: "1311 CE", description: "Malik Kafur sacked the Hoysala capital during Alauddin Khalji's southern campaign.", outcome: "Defeat" }
    ],
    highlights: [
      { title: "Hoysala temple style", category: "Architecture", description: "Star-shaped plans and soapstone carving of extraordinary detail." },
      { title: "Sacred Ensembles of the Hoysalas", category: "Heritage", description: "Belur, Halebidu and Somanathapura were inscribed as a UNESCO World Heritage Site in 2023." },
      { title: "Kannada literature", category: "Literature", description: "Poets such as Harihara and Janna flourished at the Hoysala court." }
    ],
    monuments: [
      { name: "Chennakeshava Temple, Belur", location: "Belur, Karnataka", period: "1117 CE", description: "Built to mark Vishnuvardhana's victory at Talakad, with 48 carved pillars.", type: "Temple" },
      { name: "Hoysaleswara Temple, Halebidu", location: "Halebidu, Karnataka", period: "12th century CE", description: "Twin-shrined Shiva temple with friezes running the length of its walls.", type: "Temple" },
      { name: "Keshava Temple, Somanathapura", location: "Mysuru district, Karnataka", period: "1268 CE", description: "Compact, star-shaped triple-shrined temple in pristine condition.", type: "Temple" }
    ],
    territory: { lat: 13.2, lng: 75.9, x: 195, y: 765 },
    color: "heritage-saffron",
    importance: "medium",
    stateColor: "#D2691E"
  }
];
