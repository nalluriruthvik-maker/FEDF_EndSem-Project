// GlobeTrek AI Tourist Attractions & Destinations Data Service

const CURATED_ATTRACTIONS = {
  // INDIA
  IND: [
    {
      id: "taj_mahal",
      name: "Taj Mahal",
      category: "Historical Places",
      description: "An immense mausoleum of white marble, built in Agra between 1631 and 1648 by order of the Mughal emperor Shah Jahan in memory of his favorite wife.",
      longDescription: "The Taj Mahal is widely considered one of the most beautiful buildings ever created. Standing on the southern bank of the Yamuna River in Agra, India, this ivory-white marble mausoleum houses the tombs of Shah Jahan and Mumtaz Mahal. It represents the pinnacle of Mughal architecture, blending Persian, Islamic, and Indian design elements. Over 20,000 artisans worked to assemble the marble walls, inlaid with semi-precious stones forming intricate floral and calligraphic details.",
      location: "Agra, Uttar Pradesh",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=80"
      ],
      coordinates: { lat: 27.1751, lng: 78.0421 },
      budget: "$50 - $100 per day",
      bestTime: "October to March (Cool season)",
      nearby: ["Agra Fort", "Fatehpur Sikri", "Mehtab Bagh"]
    },
    {
      id: "jaipur_palace",
      name: "Hawa Mahal (Palace of Winds)",
      category: "Historical Places",
      description: "A stunning five-story palace constructed in 1799 in the form of the crown of Krishna, with 953 small windows decorated with intricate latticework.",
      longDescription: "The Hawa Mahal, or Palace of Winds, is a gorgeous pink-and-red sandstone palace in Jaipur, India. Built by Maharaja Sawai Pratap Singh, its unique exterior resembles a honeycomb with its hundreds of small windows (jharokhas). These windows were designed to let royal women observe daily street activities without being seen, while also generating a breeze through the Venturi effect, cooling the interior during hot summers.",
      location: "Jaipur, Rajasthan",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1477587458883-471a5ed94245?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1477587458883-471a5ed94245?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&q=80"
      ],
      coordinates: { lat: 26.9239, lng: 75.8267 },
      budget: "$40 - $80 per day",
      bestTime: "November to February",
      nearby: ["City Palace", "Amer Fort", "Jantar Mantar"]
    },
    {
      id: "kerala_backwaters",
      name: "Kerala Backwaters",
      category: "Adventure",
      description: "A chain of brackish lagoons and lakes lying parallel to the Arabian Sea coast, navigated using traditional slow-moving houseboats.",
      longDescription: "The Kerala Backwaters are a network of interconnected canals, rivers, lakes, and inlets, forming a labyrinthine system stretching over 900 km. Traveling in a traditional houseboat (Kettuvallam) lets you experience rural Kerala life up close, passing by lush green paddy fields, coconut groves, and small villages, accompanied by authentic Keralite cuisine prepared fresh on board.",
      location: "Alappuzha, Kerala",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80"
      ],
      coordinates: { lat: 9.4981, lng: 76.3388 },
      budget: "$80 - $150 per day (including houseboat)",
      bestTime: "September to March",
      nearby: ["Marari Beach", "Vembanad Lake", "Pathiramanal Island"]
    }
  ],
  // JAPAN
  JPN: [
    {
      id: "mount_fuji",
      name: "Mount Fuji",
      category: "Mountains",
      description: "Japan's tallest and most iconic peak, an active stratovolcano that has long been treated as a sacred mountain by the Japanese people.",
      longDescription: "Mount Fuji is an active volcano about 100 kilometers southwest of Tokyo. Commonly called 'Fuji-san,' it is Japan's tallest peak, standing at 3,776 meters. It is one of Japan's 'Three Holy Mountains' and has inspired artists and poets for centuries. Climbers from all over the world scale its slopes during July and August to witness the sunrise (Goraiko) from the summit.",
      location: "Shizuoka/Yamanashi Prefecture",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1509023464722-18d996393ca8?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=600&q=80"
      ],
      coordinates: { lat: 35.3606, lng: 138.7274 },
      budget: "$100 - $200 per day",
      bestTime: "July to September (For climbing); Spring (For cherry blossoms view)",
      nearby: ["Fuji Five Lakes", "Lake Kawaguchiko", "Arakurayama Sengen Park"]
    },
    {
      id: "fushimi_inari",
      name: "Fushimi Inari Taisha",
      category: "Historical Places",
      description: "The head shrine of Inari, located in Kyoto, famous for its path of thousands of vibrant red Torii gates scaling up Mount Inari.",
      longDescription: "Fushimi Inari Shrine is an important Shinto shrine in southern Kyoto. It is famous for its visual wonder: over 10,000 bright red Torii gates that straddle the scenic mountain trails winding up Mount Inari. Dedicated to the Shinto god of rice and agriculture, Inari, the shrine features numerous statues of foxes (kitsune), who are considered Inari's messengers. The hike to the top of the mountain and back takes about 2 to 3 hours, offering scenic views of Kyoto.",
      location: "Kyoto, Kansai Region",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80"
      ],
      coordinates: { lat: 34.9671, lng: 135.7727 },
      budget: "Free Admission (Donations welcome)",
      bestTime: "Early Morning or Late Evening (To avoid crowds)",
      nearby: ["Tofukuji Temple", "Kiyomizu-dera", "Gion District"]
    }
  ],
  // FRANCE
  FRA: [
    {
      id: "eiffel_tower",
      name: "Eiffel Tower",
      category: "Historical Places",
      description: "A wrought-iron lattice tower on the Champ de Mars in Paris, named after the engineer Gustave Eiffel, and an international icon of France.",
      longDescription: "The Eiffel Tower was constructed in 1889 as the entrance arch for the World's Fair. Standing at 330 meters tall, it was initially criticized by some of France's leading artists and intellectuals for its design, but it has since become the global cultural icon of France and one of the most recognizable structures in the world. Visitors can access three levels, with restaurants on the first and second, and an observation deck on the third.",
      location: "Paris, Île-de-France",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1499856871958-5b9647a640d0?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1522083165195-342750297f05?auto=format&fit=crop&w=600&q=80"
      ],
      coordinates: { lat: 48.8584, lng: 2.2945 },
      budget: "$120 - $250 per day",
      bestTime: "Spring (April to June) or Autumn (September to November)",
      nearby: ["Seine River Cruises", "Arc de Triomphe", "Louvre Museum"]
    },
    {
      id: "louvre_museum",
      name: "Louvre Museum",
      category: "Historical Places",
      description: "The world's largest art museum and a historic monument in Paris, housing masterpieces like the Mona Lisa and Venus de Milo.",
      longDescription: "The Louvre is a central landmark of Paris, France. Housed in the Louvre Palace, originally built as a fortress in the late 12th century, it features over 38,000 objects from prehistory to the 21st century exhibited over an area of 72,735 square meters. The modern glass Louvre Pyramid in the main courtyard, designed by I.M. Pei, serves as the museum's main entrance, offering a striking contrast to the historic renaissance palace facades.",
      location: "Paris, Île-de-France",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1569084024499-25b2441de3f9?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1569084024499-25b2441de3f9?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1601887389937-0b02c26b6c3c?auto=format&fit=crop&w=600&q=80"
      ],
      coordinates: { lat: 48.8606, lng: 2.3376 },
      budget: "$20 - $40 (Ticket price)",
      bestTime: "Wednesday and Friday evenings (Extended opening hours, fewer crowds)",
      nearby: ["Jardin des Tuileries", "Musée d'Orsay", "Palais Royal"]
    }
  ],
  // BRAZIL
  BRA: [
    {
      id: "christ_redeemer",
      name: "Christ the Redeemer",
      category: "Historical Places",
      description: "An Art Deco statue of Jesus Christ in Rio de Janeiro, created by French sculptor Paul Landowski, rising 30 meters atop Corcovado mountain.",
      longDescription: "Christ the Redeemer is a colossal statue of Jesus Christ standing at the summit of Corcovado Mountain in the Tijuca Forest National Park, overlooking the city of Rio de Janeiro. A symbol of Christianity across the world, the statue has also become a cultural icon of both Rio de Janeiro and Brazil, listed as one of the New Seven Wonders of the World. Constructed between 1922 and 1931, the statue is made of reinforced concrete and soapstone.",
      location: "Rio de Janeiro",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1516306580123-e6502787c02b?auto=format&fit=crop&w=600&q=80"
      ],
      coordinates: { lat: -22.9519, lng: -43.2105 },
      budget: "$60 - $120 per day",
      bestTime: "September to November or March to May",
      nearby: ["Sugarloaf Mountain", "Copacabana Beach", "Tijuca National Park"]
    },
    {
      id: "copacabana_beach",
      name: "Copacabana Beach",
      category: "Beaches",
      description: "A world-famous 4 km crescent-shaped beach in Rio de Janeiro, known for its lively atmosphere, beach soccer, and wave-patterned promenade.",
      longDescription: "Copacabana is a magnificent beach front located in the Southern Zone of Rio de Janeiro. Famous for its sweeping 4 km sand stretch, high energy, beach sports, and kiosks selling fresh coconut water and caipirinhas. The iconic black and white geometric wave-patterned promenade is a mosaic tile masterpiece designed by Roberto Burle Marx.",
      location: "Rio de Janeiro",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1473186578172-c141e6798cf4?auto=format&fit=crop&w=600&q=80"
      ],
      coordinates: { lat: -22.9714, lng: -43.1825 },
      budget: "Free Access",
      bestTime: "December to March (Summer season)",
      nearby: ["Ipanema Beach", "Forte de Copacabana", "Sugarloaf Mountain"]
    }
  ],
  // EGYPT
  EGY: [
    {
      id: "pyramids_giza",
      name: "Pyramids of Giza",
      category: "Historical Places",
      description: "The oldest and only surviving monument of the original Seven Wonders of the Ancient World, dating back over 4,500 years.",
      longDescription: "The Giza Pyramid Complex consists of the Great Pyramid of Giza (also known as the Pyramid of Khufu), the Pyramid of Khafre, and the Pyramid of Menkaure, along with their associated pyramid complexes and the Great Sphinx of Giza. Built during the Fourth Dynasty of the Old Kingdom of Ancient Egypt, these massive stone structures served as tombs for the pharaohs and stand as an enduring testament to ancient engineering, mathematics, and organization.",
      location: "Giza Plateau, Cairo",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1503177119275-0aa32b31d468?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1503177119275-0aa32b31d468?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1587595431973-160d0d94adb1?auto=format&fit=crop&w=600&q=80"
      ],
      coordinates: { lat: 29.9792, lng: 31.1342 },
      budget: "$40 - $90 per day",
      bestTime: "October to April (Cooler weather)",
      nearby: ["The Great Sphinx", "Grand Egyptian Museum", "Saqqara Step Pyramid"]
    }
  ],
  // ITALY
  ITA: [
    {
      id: "colosseum",
      name: "The Colosseum",
      category: "Historical Places",
      description: "An oval amphitheatre in the centre of the city of Rome, the largest ancient amphitheatre ever built, constructed under the Flavian dynasty.",
      longDescription: "The Colosseum, also known as the Flavian Amphitheatre, is a massive stone amphitheatre in the heart of Rome, Italy. Commissioned by Emperor Vespasian around AD 70-72 and completed by his son Titus in AD 80, it could hold an estimated 50,000 to 80,000 spectators. It was used for gladiatorial contests, public spectacles, mock sea battles, animal hunts, and dramas based on Classical mythology, standing as an architectural icon of Imperial Rome.",
      location: "Rome, Lazio",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?auto=format&fit=crop&w=600&q=80"
      ],
      coordinates: { lat: 41.8902, lng: 12.4922 },
      budget: "$120 - $220 per day",
      bestTime: "April to June or September to October",
      nearby: ["Roman Forum", "Palatine Hill", "Trevi Fountain"]
    },
    {
      id: "amalfi_coast",
      name: "Amalfi Coast",
      category: "Beaches",
      description: "A stretch of coastline along the southern edge of Italy’s Sorrentine Peninsula, famous for its vertical cliffs and colorful cliffside fishing villages.",
      longDescription: "The Amalfi Coast is a stunning 50-kilometer stretch of coastline in the Campania region of Italy. It is a popular holiday destination characterized by sheer cliffs, a rugged shoreline dotted with small beaches, and pastel-colored fishing villages cascading down to the turquoise sea. Positano, Amalfi, and Ravello are among its most famous towns, featuring scenic hiking routes (like the Path of the Gods) and lemon orchards.",
      location: "Campania Region",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=600&q=80"
      ],
      coordinates: { lat: 40.6340, lng: 14.6027 },
      budget: "$150 - $350 per day",
      bestTime: "May to September",
      nearby: ["Positano", "Ravello", "Capri Island"]
    }
  ],
  // USA
  USA: [
    {
      id: "grand_canyon",
      name: "Grand Canyon National Park",
      category: "Mountains",
      description: "A massive, deep canyon carved by the Colorado River in Arizona, revealing millions of years of geological layers in colorful rock.",
      longDescription: "The Grand Canyon is a steep-sided canyon carved by the Colorado River in Arizona, United States. It is 446 km long, up to 29 km wide, and attains a depth of over a mile (1,857 meters). For thousands of years, the area has been continuously inhabited by Native Americans, who built settlements within the canyon and its numerous caves. The combination of geologic significance, sheer scale, and beautiful colorful layered vistas make it a natural wonder of the world.",
      location: "Arizona",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1615551043360-33de8b5f410c?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1615551043360-33de8b5f410c?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=600&q=80"
      ],
      coordinates: { lat: 36.0544, lng: -112.1401 },
      budget: "$80 - $160 per day",
      bestTime: "March to May or September to November",
      nearby: ["Mather Point", "Bright Angel Trail", "Horseshoe Bend"]
    }
  ],
  // AUSTRALIA
  AUS: [
    {
      id: "great_barrier_reef",
      name: "Great Barrier Reef",
      category: "Adventure",
      description: "The world's largest coral reef system, composed of over 2,900 individual reefs stretching along Australia's northeast coast.",
      longDescription: "The Great Barrier Reef is the world's largest coral reef system, composed of over 2,900 individual reefs and 900 islands stretching for over 2,300 kilometres over an area of approximately 344,400 square kilometres. It is located in the Coral Sea, off the coast of Queensland, Australia. The reef is home to an abundance of marine life, including over 1,500 species of fish, turtles, sharks, and vibrant corals, making it a dream destination for scuba divers and snorkelers.",
      location: "Queensland",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1546026423-cc4642628d2b?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1546026423-cc4642628d2b?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&w=600&q=80"
      ],
      coordinates: { lat: -18.2871, lng: 147.6992 },
      budget: "$120 - $250 per day",
      bestTime: "June to October (Dry season, best visibility)",
      nearby: ["Whitsunday Islands", "Cairns", "Daintree Rainforest"]
    }
  ]
};

// Fallback high-res generic images for category tags
const CATEGORY_FALLBACK_IMAGES = {
  "Beaches": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
  "Mountains": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
  "Historical Places": "https://images.unsplash.com/photo-1508849789987-4e5333c12b78?auto=format&fit=crop&w=800&q=80",
  "Adventure": "https://images.unsplash.com/photo-1533240332313-0db49b439ad3?auto=format&fit=crop&w=800&q=80"
};

// Dynamic Generator for countries that aren't pre-coded in CURATED_ATTRACTIONS
export function generateAttractions(countryCode, countryName, latlng = [0, 0], region = "Global") {
  if (!countryCode) return [];
  const code = countryCode.toUpperCase();
  if (CURATED_ATTRACTIONS[code]) {
    return CURATED_ATTRACTIONS[code];
  }

  // Generate 3 standard attractions for the country
  const lat = latlng && latlng[0] ? latlng[0] : 20;
  const lng = latlng && latlng[1] ? latlng[1] : 20;
  
  return [
    {
      id: `${code.toLowerCase()}_heritage_site`,
      name: `${countryName} Old Town & Heritage Site`,
      category: "Historical Places",
      description: `Explore the gorgeous historical cobblestone streets, architectural landmarks, and ancient squares in the heart of ${countryName}.`,
      longDescription: `The ${countryName} Old Town represents centuries of preserved cultural heritage and local history. Walking through this district, visitors will find historic facades, traditional markets, museums, and beautifully preserved architecture reflecting the regional designs of ${region}. Local guide tours offer deep insights into the local legacy and histories of the early communities.`,
      location: `${countryName} Capital District`,
      rating: 4.6,
      image: CATEGORY_FALLBACK_IMAGES["Historical Places"],
      gallery: [
        CATEGORY_FALLBACK_IMAGES["Historical Places"],
        "https://images.unsplash.com/photo-1445262102387-5febb22207d1?auto=format&fit=crop&w=600&q=80"
      ],
      coordinates: { lat: lat + 0.05, lng: lng - 0.03 },
      budget: "$30 - $70 per day",
      bestTime: "Spring and Autumn seasons",
      nearby: ["National Museum", "Central Cathedral", "Local Craft Market"]
    },
    {
      id: `${code.toLowerCase()}_natural_wonder`,
      name: `${countryName} National Forest & Mountains`,
      category: "Mountains",
      description: `Scale the scenic vistas, stunning valleys, and experience raw eco-adventures in the pristine parks of ${countryName}.`,
      longDescription: `This massive reserve features some of the finest geological formations and rich ecological systems in ${countryName}. Visitors can enjoy scenic hiking paths, waterfalls, wildlife safaris, and overnight campsite platforms. It is highly valued for protecting local flora and fauna species and providing a peaceful retreat from busy urban life.`,
      location: `${countryName} Highlands`,
      rating: 4.7,
      image: CATEGORY_FALLBACK_IMAGES["Mountains"],
      gallery: [
        CATEGORY_FALLBACK_IMAGES["Mountains"],
        "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=600&q=80"
      ],
      coordinates: { lat: lat - 0.08, lng: lng + 0.05 },
      budget: "$25 - $50 per day",
      bestTime: "Summer season (clear trails)",
      nearby: ["Echo Valley Vista", "Crystal Falls Trail", "Nature Eco Lodge"]
    },
    {
      id: `${code.toLowerCase()}_coastal_escape`,
      name: `${countryName} Beach & Marine Sanctuary`,
      category: "Beaches",
      description: `Relax on golden sands and swim in warm crystalline waters at the primary coastal escape of ${countryName}.`,
      longDescription: `Perfect for leisure travelers and adventure seekers alike, the coastal sanctuary of ${countryName} offers sun-kissed beaches, diving spots in shallow reefs, water sports, and beachside fresh cuisine. Watch spectacular sunsets over the ocean while enjoying the gentle ocean breeze.`,
      location: `${countryName} Coastal Strip`,
      rating: 4.5,
      image: CATEGORY_FALLBACK_IMAGES["Beaches"],
      gallery: [
        CATEGORY_FALLBACK_IMAGES["Beaches"],
        "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=600&q=80"
      ],
      coordinates: { lat: lat - 0.12, lng: lng - 0.1 },
      budget: "$50 - $110 per day",
      bestTime: "Dry season (Warm sea temperatures)",
      nearby: ["Sunken Reef Diving", "Lighthouse Viewpoint", "Seaside Boardwalk"]
    }
  ];
}

// Get all pre-coded attractions in a flat list for general search or home highlights
export function getAllCuratedAttractions() {
  const all = [];
  Object.values(CURATED_ATTRACTIONS).forEach(arr => {
    all.push(...arr);
  });
  return all;
}

// Get single attraction details
export function getAttractionDetails(attractionId, countryCode = null, countryName = "Selected Country") {
  // Search in curated list first
  const allCurated = getAllCuratedAttractions();
  const found = allCurated.find(attr => attr.id === attractionId);
  if (found) return found;

  // Otherwise check if it's a dynamically generated one
  const parts = attractionId.split('_');
  if (parts.length >= 3 || countryCode) {
    const code = (countryCode || parts[0]).toUpperCase();
    // Reconstruct basic details or fallback
    const mockAttrList = generateAttractions(code, countryName);
    const dynamicFound = mockAttrList.find(attr => attr.id === attractionId);
    if (dynamicFound) return dynamicFound;
  }

  // Final fallback
  return null;
}

// List of all popular countries for Featured Section
export const POPULAR_COUNTRIES_LIST = [
  { code: "IND", name: "India", description: "Land of diversity, ancient temples, rich spices, and the majestic Taj Mahal.", image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80" },
  { code: "JPN", name: "Japan", description: "Seamless blend of futuristic technology, cherry blossoms, and sacred shrines.", image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80" },
  { code: "FRA", name: "France", description: "Global center for art, romantic avenues, gourmet bakeries, and historic palaces.", image: "https://images.unsplash.com/photo-1499856871958-5b9647a640d0?auto=format&fit=crop&w=800&q=80" },
  { code: "BRA", name: "Brazil", description: "Home of the Amazon basin, pulsating carnival parades, and golden beaches.", image: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=800&q=80" },
  { code: "EGY", name: "Egypt", description: "Land of pharaohs, timeless desert dunes, and the monumental Pyramids of Giza.", image: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=800&q=80" },
  { code: "ITA", name: "Italy", description: "Cradle of the Roman Empire, world-class pasta, and beautiful Mediterranean coastlines.", image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80" }
];
