export interface Landmark {
  name: string;
  category: 'Heritage Site' | 'Landmark' | 'Natural Attraction';
  location: string;
  description: string;
  highlight: string;
  image: string;
  alt: string;
}

export const landmarks: Landmark[] = [
  {
    name: 'Carcar Rotunda',
    category: 'Landmark',
    location: 'Poblacion, Carcar City',
    description: 'The city center roundabout is a familiar meeting point linking market streets, heritage spaces, and the welcoming pulse of Carcar.',
    highlight: 'Best for: orientation and sunset views',
    image: '/images/carcar-historical-marker.jpg',
    alt: 'Carcar Church historical marker and surrounding heritage site',
  },
  {
    name: 'St. Catherine of Alexandria Church',
    category: 'Heritage Site',
    location: 'Church Street, Poblacion',
    description: 'An active place of worship whose stone and coral architecture reflects Carcar’s deep Catholic and community heritage.',
    highlight: 'Best for: architecture and local history',
    image: '/images/carcar-church.jpg',
    alt: 'Saint Catherine of Alexandria Church in Carcar, Cebu',
  },
  {
    name: 'Mercado Mansion',
    category: 'Heritage Site',
    location: 'Heritage District',
    description: 'A significant ancestral home that evokes the refined domestic architecture and family stories of old Carcar.',
    highlight: 'Best for: heritage architecture',
    image: '/images/heritage-house.jpg',
    alt: 'Historic house with traditional architectural character',
  },
  {
    name: 'Carcar Museum',
    category: 'Heritage Site',
    location: 'Poblacion, Carcar City',
    description: 'Artifacts and local stories bring the city’s crafts, religious traditions, and everyday past into clearer view.',
    highlight: 'Best for: local exhibits and context',
    image: '/images/museum.jpg',
    alt: 'Museum gallery with carefully arranged exhibits',
  },
  {
    name: 'Carcar Shoe Craft Workshops',
    category: 'Landmark',
    location: 'Poblacion workshop district',
    description: 'Meet the living tradition of Cebuano shoemaking through family-run workshops and locally made leather goods.',
    highlight: 'Best for: craft demonstrations',
    image: '/images/shoemaking.jpg',
    alt: 'Traditional shoemaker working with leather',
  },
  {
    name: 'Mantayupan Falls',
    category: 'Natural Attraction',
    location: 'Barili, South Cebu',
    description: 'A refreshing nearby escape framed by forest, cool water, and dramatic multi-level cascades beyond the city center.',
    highlight: 'Best for: nature and swimming',
    image: '/images/waterfall.jpg',
    alt: 'Waterfall surrounded by lush forest',
  },
];
