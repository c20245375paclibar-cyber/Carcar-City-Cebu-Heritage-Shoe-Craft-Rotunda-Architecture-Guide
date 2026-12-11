export interface Festival {
  name: string;
  month: string;
  dateLabel: string;
  location: string;
  description: string;
  highlights: string[];
  image: string;
  alt: string;
  secondaryImage: string;
  secondaryAlt: string;
}

export const festivals: Festival[] = [
  {
    name: 'Kabkaban Festival',
    month: 'November',
    dateLabel: 'Nov · 24',
    location: 'Carcar City streets & public plaza',
    description: 'Carcar’s signature celebration honors the hardy kabkab, a local fern, through vibrant street dancing, ornate costumes, and community pride.',
    highlights: ['Street dance parade', 'Costume displays', 'Community performances'],
    image: '/images/kabkaban-festival-reference.png',
    alt: 'Kabkaban Festival crowd and live outdoor celebration',
    secondaryImage: '/images/kabkaban-festival-reference.png',
    secondaryAlt: 'Festival stage and community crowd',
  },
  {
    name: 'City Charter Day',
    month: 'July',
    dateLabel: 'Jul · 1',
    location: 'Civic center & City Hall',
    description: 'This civic commemoration brings residents together for ceremonies, cultural presentations, local exhibitions, and shared city milestones.',
    highlights: ['Awards and civic ceremonies', 'Cultural exhibits', 'Community concerts'],
    image: '/images/city-charter-reference.png',
    alt: 'City Charter Day community celebration',
    secondaryImage: '/images/city-charter-reference.png',
    secondaryAlt: 'Community gathered for a civic celebration',
  },
  {
    name: 'Holy Week Processions',
    month: 'March–April',
    dateLabel: 'Semana Santa',
    location: 'St. Catherine of Alexandria Church',
    description: 'Faith and heritage come together in solemn processions, devotional music, and long-standing rites observed across Carcar.',
    highlights: ['Religious processions', 'Church music', 'Quiet devotional displays'],
    image: '/images/carcar-church.jpg',
    alt: 'Saint Catherine of Alexandria Church during a community observance',
    secondaryImage: '/images/carcar-historical-marker.jpg',
    secondaryAlt: 'Historic marker at the Carcar church heritage site',
  },
  {
    name: 'Christmas Lantern & Food Fair',
    month: 'December',
    dateLabel: 'Dec · 8–25',
    location: 'Poblacion public spaces',
    description: 'December evenings bring lanterns, seasonal music, local food stalls, and warm family gatherings into the heritage district.',
    highlights: ['Lantern displays', 'Local delicacies', 'Evening neighborhood performances'],
    image: '/images/lantern-festival.jpg',
    alt: 'Warm glowing lanterns illuminating a festive setting',
    secondaryImage: '/images/festival-crowd.jpg',
    secondaryAlt: 'Seasonal gathering with festive community activity',
  },
];
