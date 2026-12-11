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
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=80',
    alt: 'Colorful outdoor cultural festival under festive lights',
    secondaryImage: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=900&q=80',
    secondaryAlt: 'Crowd celebrating at a lively street event',
  },
  {
    name: 'City Charter Day',
    month: 'July',
    dateLabel: 'Jul · 1',
    location: 'Civic center & City Hall',
    description: 'This civic commemoration brings residents together for ceremonies, cultural presentations, local exhibitions, and shared city milestones.',
    highlights: ['Awards and civic ceremonies', 'Cultural exhibits', 'Community concerts'],
    image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1400&q=80',
    alt: 'Large community crowd gathered for a public celebration',
    secondaryImage: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80',
    secondaryAlt: 'Live stage performance at a public festival',
  },
  {
    name: 'Holy Week Processions',
    month: 'March–April',
    dateLabel: 'Semana Santa',
    location: 'St. Catherine of Alexandria Church',
    description: 'Faith and heritage come together in solemn processions, devotional music, and long-standing rites observed across Carcar.',
    highlights: ['Religious processions', 'Church music', 'Quiet devotional displays'],
    image: 'https://images.unsplash.com/photo-1548625149-d6e17b7cdff6?auto=format&fit=crop&w=1400&q=80',
    alt: 'Historic church during a community religious gathering',
    secondaryImage: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=900&q=80',
    secondaryAlt: 'People gathered together in respectful celebration',
  },
  {
    name: 'Christmas Lantern & Food Fair',
    month: 'December',
    dateLabel: 'Dec · 8–25',
    location: 'Poblacion public spaces',
    description: 'December evenings bring lanterns, seasonal music, local food stalls, and warm family gatherings into the heritage district.',
    highlights: ['Lantern displays', 'Local delicacies', 'Evening neighborhood performances'],
    image: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=1400&q=80',
    alt: 'Warm glowing lanterns illuminating a festive street',
    secondaryImage: 'https://images.unsplash.com/photo-1498579397066-22750a3cb424?auto=format&fit=crop&w=900&q=80',
    secondaryAlt: 'Festive market tables and holiday lights',
  },
];
