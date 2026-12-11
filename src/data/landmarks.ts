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
    image: 'https://images.unsplash.com/photo-1496580178317-6b1212a7d8f8?auto=format&fit=crop&w=1400&q=80',
    alt: 'A dramatic roadside landmark at dusk',
  },
  {
    name: 'St. Catherine of Alexandria Church',
    category: 'Heritage Site',
    location: 'Church Street, Poblacion',
    description: 'An active place of worship whose stone and coral architecture reflects Carcar’s deep Catholic and community heritage.',
    highlight: 'Best for: architecture and local history',
    image: 'https://images.unsplash.com/photo-1548625149-d6e17b7cdff6?auto=format&fit=crop&w=1400&q=80',
    alt: 'Historic stone church facade and bell tower',
  },
  {
    name: 'Mercado Mansion',
    category: 'Heritage Site',
    location: 'Heritage District',
    description: 'A significant ancestral home that evokes the refined domestic architecture and family stories of old Carcar.',
    highlight: 'Best for: heritage architecture',
    image: 'https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&w=1400&q=80',
    alt: 'Well-preserved heritage house surrounded by greenery',
  },
  {
    name: 'Carcar Museum',
    category: 'Heritage Site',
    location: 'Poblacion, Carcar City',
    description: 'Artifacts and local stories bring the city’s crafts, religious traditions, and everyday past into clearer view.',
    highlight: 'Best for: local exhibits and context',
    image: 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=1400&q=80',
    alt: 'Museum gallery with exhibits and warm lighting',
  },
  {
    name: 'Carcar Shoe Craft Workshops',
    category: 'Landmark',
    location: 'Poblacion workshop district',
    description: 'Meet the living tradition of Cebuano shoemaking through family-run workshops and locally made leather goods.',
    highlight: 'Best for: craft demonstrations',
    image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1400&q=80',
    alt: 'Artisan making leather shoes by hand',
  },
  {
    name: 'Mantayupan Falls',
    category: 'Natural Attraction',
    location: 'Barili, South Cebu',
    description: 'A refreshing nearby escape framed by forest, cool water, and dramatic multi-level cascades beyond the city center.',
    highlight: 'Best for: nature and swimming',
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1400&q=80',
    alt: 'Tall waterfall flowing through a lush forest',
  },
];
