export interface Destination {
  id: string;
  name: string;
  continent: string;
  description: string;
  image: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  propertyCount: number;
  averagePrice: number;
  rating: number;
  topExperiences: string[];
  bestTimeToVisit: string;
}

export const destinations: Destination[] = [
  // Europe
  {
    id: 'paris-france',
    name: 'Paris, France',
    continent: 'Europe',
    description: 'The City of Light with iconic landmarks and world-class museums',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800',
    coordinates: { lat: 48.8566, lng: 2.3522 },
    propertyCount: 2847,
    averagePrice: 450,
    rating: 4.9,
    topExperiences: ['Eiffel Tower Tour', 'Louvre Museum', 'Seine River Cruise', 'Wine Tasting'],
    bestTimeToVisit: 'April-May, September-October'
  },
  {
    id: 'barcelona-spain',
    name: 'Barcelona, Spain',
    continent: 'Europe',
    description: 'Gothic Quarter charm with modern architecture and Mediterranean beaches',
    image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800',
    coordinates: { lat: 41.3851, lng: 2.1734 },
    propertyCount: 1956,
    averagePrice: 380,
    rating: 4.8,
    topExperiences: ['Sagrada Familia', 'Park Güell', 'Beach Days', 'Tapas Tours'],
    bestTimeToVisit: 'May-June, September-October'
  },
  {
    id: 'rome-italy',
    name: 'Rome, Italy',
    continent: 'Europe',
    description: 'Ancient history meets modern culture in the Eternal City',
    image: 'https://images.unsplash.com/photo-1552832230-ff0ee8e8f5e4?w=800',
    coordinates: { lat: 41.9028, lng: 12.4964 },
    propertyCount: 2104,
    averagePrice: 420,
    rating: 4.87,
    topExperiences: ['Colosseum', 'Vatican Tours', 'Roman Forum', 'Pasta Making'],
    bestTimeToVisit: 'April-May, October-November'
  },
  {
    id: 'amsterdam-netherlands',
    name: 'Amsterdam, Netherlands',
    continent: 'Europe',
    description: 'Canals, bicycles, and vibrant culture in Northern Europe',
    image: 'https://images.unsplash.com/photo-1578321283926-e5dc96291fb5?w=800',
    coordinates: { lat: 52.3676, lng: 4.9041 },
    propertyCount: 1543,
    averagePrice: 400,
    rating: 4.8,
    topExperiences: ['Canal Cruises', 'Anne Frank House', 'Cycling Tours', 'Museum Visits'],
    bestTimeToVisit: 'April-May, September-October'
  },
  {
    id: 'london-uk',
    name: 'London, United Kingdom',
    continent: 'Europe',
    description: 'Historic landmarks and cosmopolitan culture on the Thames',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800',
    coordinates: { lat: 51.5074, lng: -0.1278 },
    propertyCount: 3421,
    averagePrice: 520,
    rating: 4.9,
    topExperiences: ['Big Ben', 'Tower of London', 'West End Shows', 'Royal Palaces'],
    bestTimeToVisit: 'May-June, September-October'
  },

  // Asia
  {
    id: 'bangkok-thailand',
    name: 'Bangkok, Thailand',
    continent: 'Asia',
    description: 'Bustling metropolis with ancient temples and street food paradise',
    image: 'https://images.unsplash.com/photo-1508619519b0-b1f3d7895e63?w=800',
    coordinates: { lat: 13.7563, lng: 100.5018 },
    propertyCount: 2234,
    averagePrice: 280,
    rating: 4.7,
    topExperiences: ['Temple Tours', 'Floating Markets', 'Muay Thai', 'Street Food'],
    bestTimeToVisit: 'November-February'
  },
  {
    id: 'tokyo-japan',
    name: 'Tokyo, Japan',
    continent: 'Asia',
    description: 'Modern innovation meets traditional culture in Japan\'s capital',
    image: 'https://images.unsplash.com/photo-1540959375944-7049f642e9f1?w=800',
    coordinates: { lat: 35.6762, lng: 139.6503 },
    propertyCount: 2876,
    averagePrice: 550,
    rating: 4.92,
    topExperiences: ['Temple Visits', 'Robot Restaurant', 'Cherry Blossoms', 'Karaoke Nights'],
    bestTimeToVisit: 'March-May, September-November'
  },
  {
    id: 'bali-indonesia',
    name: 'Bali, Indonesia',
    continent: 'Asia',
    description: 'Tropical paradise with beaches, rice terraces, and spiritual culture',
    image: 'https://images.unsplash.com/photo-1522928949226-af26ccd55d0f?w=800',
    coordinates: { lat: -8.6705, lng: 115.2126 },
    propertyCount: 1834,
    averagePrice: 220,
    rating: 4.8,
    topExperiences: ['Temple Exploration', 'Surf Lessons', 'Yoga Retreats', 'Rice Terraces'],
    bestTimeToVisit: 'April-October'
  },
  {
    id: 'hong-kong',
    name: 'Hong Kong',
    continent: 'Asia',
    description: 'Vibrant harbor city blending Eastern and Western cultures',
    image: 'https://images.unsplash.com/photo-1537956181100-9953c1d30413?w=800',
    coordinates: { lat: 22.3193, lng: 114.1694 },
    propertyCount: 1623,
    averagePrice: 480,
    rating: 4.85,
    topExperiences: ['Victoria Peak', 'Harbour Cruises', 'Market Tours', 'Dim Sum Dining'],
    bestTimeToVisit: 'October-April'
  },
  {
    id: 'singapore',
    name: 'Singapore',
    continent: 'Asia',
    description: 'Modern city-state with futuristic architecture and diverse culture',
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=800',
    coordinates: { lat: 1.3521, lng: 103.8198 },
    propertyCount: 945,
    averagePrice: 420,
    rating: 4.88,
    topExperiences: ['Marina Bay Sands', 'Gardens by the Bay', 'Hawker Centers', 'Island Hopping'],
    bestTimeToVisit: 'February-April, July-September'
  },

  // Africa
  {
    id: 'cairo-egypt',
    name: 'Cairo, Egypt',
    continent: 'Africa',
    description: 'Ancient wonders and bustling markets on the Nile',
    image: 'https://images.unsplash.com/photo-1504681869696-d977e3a53edd?w=800',
    coordinates: { lat: 30.0444, lng: 31.2357 },
    propertyCount: 1456,
    averagePrice: 240,
    rating: 4.7,
    topExperiences: ['Pyramids of Giza', 'Egyptian Museum', 'Nile Cruises', 'Khan El-Khalili Bazaar'],
    bestTimeToVisit: 'November-March'
  },
  {
    id: 'marrakech-morocco',
    name: 'Marrakech, Morocco',
    continent: 'Africa',
    description: 'Exotic medinas, palaces, and Sahara Desert adventures',
    image: 'https://images.unsplash.com/photo-1597204609283-29c8ed09b29f?w=800',
    coordinates: { lat: 31.6295, lng: -8.0088 },
    propertyCount: 1234,
    averagePrice: 280,
    rating: 4.75,
    topExperiences: ['Medina Exploration', 'Desert Tours', 'Palace Visits', 'Hammam Experience'],
    bestTimeToVisit: 'October-April'
  },
  {
    id: 'cape-town-sa',
    name: 'Cape Town, South Africa',
    continent: 'Africa',
    description: 'Stunning beaches and Table Mountain with vibrant culture',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800',
    coordinates: { lat: -33.9249, lng: 18.4241 },
    propertyCount: 1678,
    averagePrice: 350,
    rating: 4.82,
    topExperiences: ['Table Mountain Hikes', 'Robben Island', 'Wine Tours', 'Beach Days'],
    bestTimeToVisit: 'September-May'
  },
  {
    id: 'nairobi-kenya',
    name: 'Nairobi, Kenya',
    continent: 'Africa',
    description: 'Gateway to African wildlife and modern urban culture',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800',
    coordinates: { lat: -1.2864, lng: 36.8172 },
    propertyCount: 834,
    averagePrice: 200,
    rating: 4.68,
    topExperiences: ['Safari Tours', 'Giraffe Centre', 'National Parks', 'Local Markets'],
    bestTimeToVisit: 'June-October'
  },
  {
    id: 'kigali-rwanda',
    name: 'Kigali, Rwanda',
    continent: 'Africa',
    description: 'The emerging tech hub with lush mountains and gorilla trekking',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800',
    coordinates: { lat: -1.9841, lng: 29.8739 },
    propertyCount: 456,
    averagePrice: 180,
    rating: 4.76,
    topExperiences: ['Gorilla Trekking', 'Genocide Memorial', 'Lake Kivu', 'Local Coffee'],
    bestTimeToVisit: 'June-September, December-February'
  },

  // Americas
  {
    id: 'new-york-usa',
    name: 'New York, USA',
    continent: 'Americas',
    description: 'The city that never sleeps with world-class attractions',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800',
    coordinates: { lat: 40.7128, lng: -74.0060 },
    propertyCount: 4523,
    averagePrice: 580,
    rating: 4.87,
    topExperiences: ['Broadway Shows', 'Central Park', 'Statue of Liberty', 'Museum Visits'],
    bestTimeToVisit: 'May-June, September-October'
  },
  {
    id: 'los-angeles-usa',
    name: 'Los Angeles, USA',
    continent: 'Americas',
    description: 'Sunshine, beaches, and entertainment capital of the world',
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800',
    coordinates: { lat: 34.0522, lng: -118.2437 },
    propertyCount: 2345,
    averagePrice: 480,
    rating: 4.81,
    topExperiences: ['Hollywood Tours', 'Beaches', 'Theme Parks', 'Hiking Trails'],
    bestTimeToVisit: 'April-May, October-November'
  },
  {
    id: 'mexico-city-mexico',
    name: 'Mexico City, Mexico',
    continent: 'Americas',
    description: 'Ancient Aztec history meets vibrant modern culture',
    image: 'https://images.unsplash.com/photo-1518706781288-c21fbe2910f0?w=800',
    coordinates: { lat: 19.4326, lng: -99.1332 },
    propertyCount: 1567,
    averagePrice: 250,
    rating: 4.73,
    topExperiences: ['Templo Mayor', 'Frida Kahlo Museum', 'Street Food', 'Ancient Ruins'],
    bestTimeToVisit: 'October-April'
  },
  {
    id: 'rio-de-janeiro-brazil',
    name: 'Rio de Janeiro, Brazil',
    continent: 'Americas',
    description: 'Beach paradise with Christ the Redeemer and carnival spirit',
    image: 'https://images.unsplash.com/photo-1483729558449-99daa800c9cb?w=800',
    coordinates: { lat: -22.9068, lng: -43.1729 },
    propertyCount: 1823,
    averagePrice: 320,
    rating: 4.79,
    topExperiences: ['Christ the Redeemer', 'Copacabana Beach', 'Carnival', 'Sugar Loaf Mountain'],
    bestTimeToVisit: 'December-March'
  },
  {
    id: 'toronto-canada',
    name: 'Toronto, Canada',
    continent: 'Americas',
    description: 'Multicultural metropolis with Niagara Falls nearby',
    image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800',
    coordinates: { lat: 43.6532, lng: -79.3832 },
    propertyCount: 1234,
    averagePrice: 400,
    rating: 4.8,
    topExperiences: ['CN Tower', 'Niagara Falls', 'Art Gallery', 'Street Food'],
    bestTimeToVisit: 'May-June, September-October'
  },

  // Oceania
  {
    id: 'sydney-australia',
    name: 'Sydney, Australia',
    continent: 'Oceania',
    description: 'Iconic Opera House and beautiful harbor with beach culture',
    image: 'https://images.unsplash.com/photo-1506973404872-a4a41e1d267e?w=800',
    coordinates: { lat: -33.8688, lng: 151.2093 },
    propertyCount: 1956,
    averagePrice: 420,
    rating: 4.88,
    topExperiences: ['Opera House Tours', 'Bondi Beach', 'Harbour Bridge', 'Blue Mountains'],
    bestTimeToVisit: 'September-November, March-May'
  },
  {
    id: 'auckland-new-zealand',
    name: 'Auckland, New Zealand',
    continent: 'Oceania',
    description: 'Gateway to adventure with stunning natural landscapes',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800',
    coordinates: { lat: -37.0882, lng: 174.7765 },
    propertyCount: 1123,
    averagePrice: 380,
    rating: 4.85,
    topExperiences: ['Sky Tower', 'Adventure Sports', 'Waitomo Caves', 'Wine Trails'],
    bestTimeToVisit: 'December-February'
  },
  {
    id: 'fiji-islands',
    name: 'Fiji Islands',
    continent: 'Oceania',
    description: 'Tropical paradise with crystal waters and island resorts',
    image: 'https://images.unsplash.com/photo-1506707925591-94962be87e00?w=800',
    coordinates: { lat: -17.7134, lng: 178.0650 },
    propertyCount: 678,
    averagePrice: 380,
    rating: 4.82,
    topExperiences: ['Snorkeling', 'Island Hopping', 'Coral Reefs', 'Beach Relaxation'],
    bestTimeToVisit: 'May-October'
  },
  {
    id: 'honolulu-hawaii',
    name: 'Honolulu, Hawaii, USA',
    continent: 'Oceania',
    description: 'Aloha spirit with pristine beaches and volcanoes',
    image: 'https://images.unsplash.com/photo-1542259009477-d625272157b7?w=800',
    coordinates: { lat: 21.3099, lng: -157.8581 },
    propertyCount: 1245,
    averagePrice: 490,
    rating: 4.89,
    topExperiences: ['Surfing', 'Volcano Tours', 'Snorkeling', 'Cultural Shows'],
    bestTimeToVisit: 'April-May, September-November'
  },
];

// Group destinations by continent
export const destinationsByContinent = destinations.reduce((acc, dest) => {
  if (!acc[dest.continent]) {
    acc[dest.continent] = [];
  }
  acc[dest.continent].push(dest);
  return acc;
}, {} as Record<string, Destination[]>);

export const continents = [
  { name: 'Europe', code: 'EU' },
  { name: 'Asia', code: 'AS' },
  { name: 'Africa', code: 'AF' },
  { name: 'Americas', code: 'AM' },
  { name: 'Oceania', code: 'OC' },
];

export const getDestinationsByContinent = (continent: string): Destination[] => {
  return destinations.filter(dest => dest.continent === continent);
};

export const getDestinationById = (id: string): Destination | undefined => {
  return destinations.find(dest => dest.id === id);
};
