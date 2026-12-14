import type { Listing, SearchFilters } from "./types";

const img = (seed: string) => `https://picsum.photos/seed/${seed}/900/700`;

export const AREAS = [
  "GS Road",
  "Zoo Road",
  "Chandmari",
  "Anil Nagar",
  "Fatasil",
  "Six Mile",
  "Beltola",
  "Dispur",
  "Maligaon",
  "Khanapara",
  "Bhangagarh",
  "Garchuk",
  "Uzanbazar",
  "Amingaon",
  "Basistha",
  "Jorabat",
  "Azara",
  "Nalapara",
] as const;

export const AMENITIES = [
  "WiFi",
  "Meals included",
  "Attached bathroom",
  "Laundry",
  "Air conditioner",
  "Study table",
  "Wardrobe",
  "Power backup",
  "CCTV",
  "Housekeeping",
  "Parking",
  "RO drinking water",
  "24×7 security",
  "Furnished",
  "Kitchen",
  "Geyser",
] as const;

export const listings: Listing[] = [
  {
    id: "1",
    slug: "green-leaf-pgs-zoo-road",
    name: "Green Leaf PG for Girls",
    type: "pg",
    gender: "girls",
    area: "Zoo Road",
    address: "Near Rajiv Bhawan, Zoo Road, Guwahati 781006",
    price: 7500,
    deposit: 10000,
    images: [img("greenleaf1"), img("greenleaf2"), img("greenleaf3"), img("greenleaf4")],
    amenities: ["WiFi", "Meals included", "Attached bathroom", "Laundry", "Study table", "Wardrobe", "Power backup", "CCTV", "Housekeeping", "RO drinking water", "24×7 security", "Geyser"],
    rating: 4.8,
    reviews: 126,
    owner: { name: "Mrs. Anima Das", phone: "+919435012345" },
    description:
      "A well-kept girls' PG on Zoo Road with homely Assamese and north-Indian meals served three times a day. Rooms are twin-sharing with attached bathrooms, study tables and 24×7 power backup. CCTV monitoring and a resident caretaker keep the building secure round the clock.",
    occupancy: "Single / Double sharing",
    meals: true,
    verified: true,
    featured: true,
    near: "5 min from Cotton University",
  },
  {
    id: "2",
    slug: "campus-nest-pgs-gs-road",
    name: "Campus Nest Boys PG",
    type: "pg",
    gender: "boys",
    area: "GS Road",
    address: "Above Ranigaon Market, GS Road, Guwahati 781005",
    price: 6500,
    deposit: 8000,
    images: [img("campusnest1"), img("campusnest2"), img("campusnest3"), img("campusnest4")],
    amenities: ["WiFi", "Meals included", "Attached bathroom", "Laundry", "Study table", "Wardrobe", "Power backup", "Parking", "RO drinking water", "24×7 security"],
    rating: 4.5,
    reviews: 89,
    owner: { name: "Rupam Kalita", phone: "+919864023456" },
    description:
      "Budget-friendly boys' PG in the heart of GS Road, walking distance from buses and auto stands. Meals, WiFi and housekeeping are included in the rent, and every floor has a common kitchen for late-night chai. Ideal for students who need quick access to the city centre.",
    occupancy: "Double / Triple sharing",
    meals: true,
    verified: true,
    featured: true,
    near: "10 min from B. Borooah College",
  },
  {
    id: "3",
    slug: "lakeside-hostel-khanapara",
    name: "Lakeside Student Hostel",
    type: "hostel",
    gender: "unisex",
    area: "Khanapara",
    address: "Near Khanapara Bus Stand, Guwahati 781022",
    price: 5500,
    deposit: 5000,
    images: [img("lakeside1"), img("lakeside2"), img("lakeside3"), img("lakeside4")],
    amenities: ["WiFi", "Attached bathroom", "Laundry", "Study table", "Wardrobe", "Power backup", "CCTV", "Housekeeping", "Parking", "RO drinking water", "24×7 security"],
    rating: 4.3,
    reviews: 214,
    owner: { name: "Hostel Office", phone: "+919706034567" },
    description:
      "A large unisex student hostel with separate wings for boys and girls, each with its own warden. Comes with a study hall, laundry room and secure bike parking. Mess food is optional — you can opt in for ₹2,500 a month.",
    occupancy: "Double / Triple / Four sharing",
    meals: false,
    verified: true,
    featured: true,
    near: "Near Khanapara crossing, easy route to GB Road",
  },
  {
    id: "4",
    slug: "cozy-corner-rent-chandmari",
    name: "Cosy 1BHK near Chandmari",
    type: "rent",
    gender: "unisex",
    area: "Chandmari",
    address: "Lachit Borphukan Path, Chandmari, Guwahati 781003",
    price: 9000,
    deposit: 20000,
    images: [img("cozycorner1"), img("cozycorner2"), img("cozycorner3"), img("cozycorner4")],
    amenities: ["Furnished", "Kitchen", "WiFi", "Geyser", "Power backup", "Parking", "RO drinking water"],
    rating: 4.6,
    reviews: 41,
    owner: { name: "Bhaskar Sarma", phone: "+919954045678" },
    description:
      "A fully furnished 1BHK on the first floor of a quiet family house in Chandmari. Comes with a bed, wardrobe, fridge, geyser and a compact kitchen — perfect for a student or working professional who wants their own space.",
    occupancy: "Whole flat (1-2 people)",
    meals: false,
    verified: true,
    featured: true,
    near: "Walking distance to Chandmari market",
  },
  {
    id: "5",
    slug: "girls-hostel-anil-nagar",
    name: "Sunrise Girls Hostel",
    type: "hostel",
    gender: "girls",
    area: "Anil Nagar",
    address: "RG Baruah Road, Anil Nagar, Guwahati 781003",
    price: 6000,
    deposit: 6000,
    images: [img("sunrise1"), img("sunrise2"), img("sunrise3"), img("sunrise4")],
    amenities: ["WiFi", "Meals included", "Attached bathroom", "Laundry", "Study table", "Wardrobe", "Power backup", "CCTV", "Housekeeping", "24×7 security", "Geyser"],
    rating: 4.7,
    reviews: 158,
    owner: { name: "Mrs. Junali Bora", phone: "+919435056789" },
    description:
      "A trusted girls' hostel on RG Baruah Road with strict entry timings, biometric access and a resident warden. Rooms are bright and ventilated, with mess food served in a clean dining hall. Popular with Cotton University and Handique College students.",
    occupancy: "Double / Triple sharing",
    meals: true,
    verified: true,
    featured: true,
    near: "5 min from Handique Girls' College",
  },
  {
    id: "6",
    slug: "smart-stay-pgs-six-mile",
    name: "Smart Stay PG (Co-ed)",
    type: "pg",
    gender: "unisex",
    area: "Six Mile",
    address: "HGB Path, Six Mile, Guwahati 781003",
    price: 7000,
    deposit: 10000,
    images: [img("smartstay1"), img("smartstay2"), img("smartstay3"), img("smartstay4")],
    amenities: ["WiFi", "Meals included", "Attached bathroom", "Laundry", "Air conditioner", "Study table", "Wardrobe", "Power backup", "CCTV", "Housekeeping", "Parking"],
    rating: 4.4,
    reviews: 73,
    owner: { name: "Navjyoti Properties", phone: "+919864067890" },
    description:
      "A modern co-ed PG with separate floors for boys and girls, AC rooms available on request. Rent covers all meals, high-speed WiFi and weekly laundry. The building sits right on HGB Path with easy autos to every part of the city.",
    occupancy: "Single / Double sharing",
    meals: true,
    verified: true,
    featured: false,
    near: "15 min from Aryabhatta Knowledge Institute",
  },
  {
    id: "7",
    slug: "family-room-rent-beltola",
    name: "Sunny Room on Rent – Beltola",
    type: "rent",
    gender: "unisex",
    area: "Beltola",
    address: "Near Beltola Market, Guwahati 781004",
    price: 4500,
    deposit: 8000,
    images: [img("sunnybeltola1"), img("sunnybeltola2"), img("sunnybeltola3"), img("sunnybeltola4")],
    amenities: ["Furnished", "WiFi", "Power backup", "Parking", "RO drinking water", "Kitchen"],
    rating: 4.1,
    reviews: 28,
    owner: { name: "Hemanta Pegu", phone: "+919954078901" },
    description:
      "A single furnished room with an attached kitchenette on the ground floor of a family home in Beltola. Shared with the family — a good fit for students who prefer a quiet, homely environment over a busy PG.",
    occupancy: "Single occupancy",
    meals: false,
    verified: false,
    featured: false,
    near: "Near Beltola tiniali",
  },
  {
    id: "8",
    slug: "university-view-pg-jorabat",
    name: "University View Boys PG",
    type: "pg",
    gender: "boys",
    area: "Jorabat",
    address: "Gopinath Nagar, Jorabat, Guwahati 781010",
    price: 5000,
    deposit: 5000,
    images: [img("uniview1"), img("uniview2"), img("uniview3"), img("uniview4")],
    amenities: ["WiFi", "Meals included", "Attached bathroom", "Study table", "Wardrobe", "Power backup", "Housekeeping", "RO drinking water"],
    rating: 4.2,
    reviews: 97,
    owner: { name: "Dipankar Nath", phone: "+919706089012" },
    description:
      "The most affordable boys' PG near the Gauhati University campus. Basic but clean rooms, homely meals and a big common hall with TV. A short auto ride gets you to the university main gate.",
    occupancy: "Double / Triple sharing",
    meals: true,
    verified: true,
    featured: false,
    near: "10 min from Gauhati University",
  },
  {
    id: "9",
    slug: "city-hearth-pg-dispur",
    name: "City Hearth Premium PG",
    type: "pg",
    gender: "unisex",
    area: "Dispur",
    address: "Near Assam Secretariat, Dispur, Guwahati 781003",
    price: 9500,
    deposit: 15000,
    images: [img("cityhearth1"), img("cityhearth2"), img("cityhearth3"), img("cityhearth4")],
    amenities: ["WiFi", "Meals included", "Attached bathroom", "Laundry", "Air conditioner", "Study table", "Wardrobe", "Power backup", "CCTV", "Housekeeping", "Parking", "RO drinking water", "24×7 security", "Geyser"],
    rating: 4.9,
    reviews: 64,
    owner: { name: "Astitva Stays", phone: "+919864090123" },
    description:
      "A premium, hotel-style PG in Dispur with AC rooms, daily housekeeping, gym access and chef-prepared meals. Best for interns and young professionals working around the Secretariat and IT parks.",
    occupancy: "Single / Double sharing",
    meals: true,
    verified: true,
    featured: true,
    near: "Near Assam Secretariat",
  },
  {
    id: "10",
    slug: "bharalu-bank-hostel-maligaon",
    name: "Bharalu Bank Student Hostel",
    type: "hostel",
    gender: "boys",
    area: "Maligaon",
    address: "Near Railway Colony, Maligaon, Guwahati 781010",
    price: 4800,
    deposit: 4000,
    images: [img("bharalu1"), img("bharalu2"), img("bharalu3"), img("bharalu4")],
    amenities: ["WiFi", "Attached bathroom", "Study table", "Wardrobe", "Power backup", "CCTV", "Parking", "RO drinking water"],
    rating: 4.0,
    reviews: 112,
    owner: { name: "Hostel Manager", phone: "+919954001234" },
    description:
      "A no-frills boys' hostel in Maligaon close to the railway station and the Guwahati Medical College bus route. Cheap rent, sturdy beds and a mess that serves unlimited dal-bhat — a favourite among long-term students.",
    occupancy: "Double / Four sharing",
    meals: false,
    verified: false,
    featured: false,
    near: "Near Maligaon Railway Station",
  },
  {
    id: "11",
    slug: "garchuk-greens-rent",
    name: "2BHK on Rent – Garchuk",
    type: "rent",
    gender: "unisex",
    area: "Garchuk",
    address: "Garchuk Chariali, Guwahati 781035",
    price: 12000,
    deposit: 25000,
    images: [img("garchuk1"), img("garchuk2"), img("garchuk3"), img("garchuk4")],
    amenities: ["Furnished", "Kitchen", "WiFi", "Geyser", "Power backup", "Parking", "CCTV", "RO drinking water"],
    rating: 4.4,
    reviews: 19,
    owner: { name: "Mridul Bhowmik", phone: "+919706012345" },
    description:
      "A semi-furnished 2BHK flat on the second floor, ideal for a small group of students or friends who want to split rent. Balcony gets great evening light and there's a vegetable market right downstairs.",
    occupancy: "Whole flat (2-4 people)",
    meals: false,
    verified: true,
    featured: false,
    near: "Garchuk Chariali, on the way to IIT Guwahati",
  },
  {
    id: "12",
    slug: "panbazar-girls-pg",
    name: "Her House Girls PG – Panbazar",
    type: "pg",
    gender: "girls",
    area: "Uzanbazar",
    address: "Lower Uzanbazar, near Panbazar, Guwahati 781001",
    price: 8000,
    deposit: 12000,
    images: [img("herhouse1"), img("herhouse2"), img("herhouse3"), img("herhouse4")],
    amenities: ["WiFi", "Meals included", "Attached bathroom", "Laundry", "Air conditioner", "Study table", "Wardrobe", "Power backup", "CCTV", "Housekeeping", "24×7 security", "Geyser"],
    rating: 4.7,
    reviews: 88,
    owner: { name: "Mrs. Kakoli Goswami", phone: "+919435023456" },
    description:
      "A girls' PG beside the Brahmaputra ghat in Uzanbazar, minutes from Panbazar's coaching centres and Cotton University. AC rooms with attached baths, fresh meals daily and a warden who actually checks in on you.",
    occupancy: "Single / Double sharing",
    meals: true,
    verified: true,
    featured: true,
    near: "5 min from Cotton University",
  },
  {
    id: "13",
    slug: "basistha-valley-pg",
    name: "Basistha Valley Co-ed PG",
    type: "pg",
    gender: "unisex",
    area: "Basistha",
    address: "Basistha Chariali, Guwahati 781029",
    price: 6000,
    deposit: 7000,
    images: [img("basistha1"), img("basistha2"), img("basistha3"), img("basistha4")],
    amenities: ["WiFi", "Meals included", "Attached bathroom", "Study table", "Wardrobe", "Power backup", "Housekeeping", "Parking", "RO drinking water"],
    rating: 4.2,
    reviews: 56,
    owner: { name: "Pranab Kalita", phone: "+919864034567" },
    description:
      "A relaxed co-ed PG near Basistha Charali with separate boys' and girls' wings and a shared rooftop study area. Meals are simple Assamese-style and the rent is gentle on a student budget.",
    occupancy: "Double / Triple sharing",
    meals: true,
    verified: true,
    featured: false,
    near: "Near Basistha Chariali",
  },
  {
    id: "14",
    slug: "azara-airport-road-hostel",
    name: "Skyway Hostel – Azara",
    type: "hostel",
    gender: "unisex",
    area: "Azara",
    address: "Airport Road, Azara, Guwahati 781017",
    price: 5200,
    deposit: 5000,
    images: [img("skyway1"), img("skyway2"), img("skyway3"), img("skyway4")],
    amenities: ["WiFi", "Attached bathroom", "Laundry", "Study table", "Wardrobe", "Power backup", "CCTV", "Housekeeping", "Parking", "24×7 security"],
    rating: 4.1,
    reviews: 47,
    owner: { name: "Skyway Education Trust", phone: "+919954045678" },
    description:
      "A modern hostel on Airport Road with biometric entry, a reading room and secure two-wheeler parking. Good option for students attending colleges along the GS Road–Azara corridor.",
    occupancy: "Double / Triple sharing",
    meals: false,
    verified: true,
    featured: false,
    near: "On Airport Road",
  },
  {
    id: "15",
    slug: "fatasil-friends-pg",
    name: "Friends Corner Boys PG – Fatasil",
    type: "pg",
    gender: "boys",
    area: "Fatasil",
    address: "Fatasil Bazar, Guwahati 781008",
    price: 5800,
    deposit: 6000,
    images: [img("friendscorner1"), img("friendscorner2"), img("friendscorner3"), img("friendscorner4")],
    amenities: ["WiFi", "Meals included", "Attached bathroom", "Laundry", "Study table", "Power backup", "Housekeeping", "RO drinking water"],
    rating: 4.3,
    reviews: 103,
    owner: { name: "Bhaskar Deka", phone: "+919706056789" },
    description:
      "A lively boys' PG in Fatasil Bazar run by a former student himself — expect cricket on the terrace, group study at night and decent mess food. Rent includes WiFi and weekly laundry.",
    occupancy: "Double / Triple sharing",
    meals: true,
    verified: false,
    featured: false,
    near: "Fatasil Bazar, 12 min from Cotton University",
  },
  {
    id: "16",
    slug: "nalapara-nest-girls-pg",
    name: "Nalapara Nest Girls PG",
    type: "pg",
    gender: "girls",
    area: "Nalapara",
    address: "Nalapara Main Road, Guwahati 781024",
    price: 6800,
    deposit: 8000,
    images: [img("nalapara1"), img("nalapara2"), img("nalapara3"), img("nalapara4")],
    amenities: ["WiFi", "Meals included", "Attached bathroom", "Laundry", "Study table", "Wardrobe", "Power backup", "CCTV", "Housekeeping", "RO drinking water", "Geyser"],
    rating: 4.5,
    reviews: 71,
    owner: { name: "Mrs. Elina Sen", phone: "+919435067890" },
    description:
      "A safe and affordable girls' PG on Nalapara Main Road with an in-house cook, backup power and a small garden for evening walks. Auto stands and grocery shops are right at the doorstep.",
    occupancy: "Double / Triple sharing",
    meals: true,
    verified: true,
    featured: false,
    near: "Near Nalapara crossing",
  },
];

export function getListingBySlug(slug: string): Listing | undefined {
  return listings.find((l) => l.slug === slug);
}

export function getFeatured(): Listing[] {
  return listings.filter((l) => l.featured);
}

export function getSimilar(listing: Listing): Listing[] {
  return listings
    .filter((l) => l.slug !== listing.slug)
    .map((l) => ({
      l,
      score:
        (l.type === listing.type ? 2 : 0) +
        (l.area === listing.area ? 2 : 0) +
        (l.gender === listing.gender ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score || b.l.rating - a.l.rating)
    .slice(0, 4)
    .map((x) => x.l);
}

export function areaCounts(): { area: string; count: number }[] {
  const map = new Map<string, number>();
  for (const l of listings) map.set(l.area, (map.get(l.area) ?? 0) + 1);
  return [...map.entries()]
    .map(([area, count]) => ({ area, count }))
    .sort((a, b) => b.count - a.count);
}

export function filterListings(filters: SearchFilters): Listing[] {
  const q = filters.q?.trim().toLowerCase();
  let result = listings.filter((l) => {
    if (filters.type && l.type !== filters.type) return false;
    if (filters.gender && l.gender !== filters.gender && l.gender !== "unisex")
      return false;
    if (filters.area && l.area !== filters.area) return false;
    if (filters.maxPrice && l.price > filters.maxPrice) return false;
    if (filters.amenities?.length) {
      const has = filters.amenities.every((a) => l.amenities.includes(a));
      if (!has) return false;
    }
    if (q) {
      const haystack = `${l.name} ${l.area} ${l.address} ${l.description} ${l.near}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  switch (filters.sort) {
    case "price-asc":
      result = result.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result = result.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      result = result.sort((a, b) => b.rating - a.rating);
      break;
    default:
      result = result.sort(
        (a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating
      );
  }
  return result;
}

export function formatPrice(n: number): string {
  return `₹${n.toLocaleString("en-IN")}`;
}

export const TYPE_LABELS: Record<string, string> = {
  pg: "PG",
  hostel: "Hostel",
  rent: "Room for rent",
};

export const GENDER_LABELS: Record<string, string> = {
  boys: "Boys",
  girls: "Girls",
  unisex: "Co-ed",
};
