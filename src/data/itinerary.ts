import { photosByDestination } from './photos';

export interface GpsPoint {
  lat: number;
  lng: number;
}

export type PlaceCategory =
  | 'software'
  | 'automation'
  | 'hospitality'
  | 'it-training'
  | 'virtual-tours'
  | 'theme-park'
  | 'product-development'
  | 'heritage'
  | 'basilica'
  | 'planetarium';

export interface Destination extends GpsPoint {
  id: DestinationId;
  name: string;
  description: string;
  address: string;
  category: PlaceCategory;
  visitOrder: number;
}

export type DestinationId =
  | 'mariosoft'
  | 'cubeworks'
  | 'bai-hotel'
  | 'rivan-it'
  | 'mata-technologies'
  | 'anjo-world'
  | 'sansan-global'
  | 'magellans-cross'
  | 'basilica-santo-nino'
  | 'pagasa-planetarium';

export interface TimelineEntry {
  step: string;
  event: string;
}

export interface Day {
  id: 'day-1' | 'day-2' | 'day-3';
  label: string;
  date: string;
  title: string;
  theme: string;
  summary: string;
  transportation: string;
  weather: string;
  timeline: TimelineEntry[];
  activities: string[];
  learningObjectives: string[];
  reflection: string;
  destinations: Destination[];
}

export interface GalleryImage {
  id: string;
  destinationId: DestinationId;
  caption: string;
  alt: string;
  src: string;
  thumbnailSrc: string;
  day: Day['id'];
  category: PlaceCategory;
}

export const days: Day[] = [
  {
    id: 'day-1',
    label: 'Day 1',
    date: 'November 25, 2026',
    title: 'Technology & hospitality',
    theme: 'Local software, engineering, and guest experience',
    summary:
      'Meet the teams building digital tools and connected systems, then see how Cebu welcomes visitors through its hospitality industry.',
    transportation: 'Three stops across Lapu-Lapu City, Cebu City, and Mandaue City. Follow the route map for current directions.',
    weather: 'Live forecast is not connected. Check local conditions before travelling.',
    timeline: [
      { step: '01', event: 'Mariosoft Solutions · Software for local businesses' },
      { step: '02', event: 'CubeWorks · Connected industrial systems' },
      { step: '03', event: 'Bai Hotel · Hospitality in Metro Cebu' },
    ],
    activities: [
      'Observe how software products support everyday business operations',
      'Explore the role of IoT and automation in industrial workflows',
      'Notice the guest services and systems behind a full-service hotel',
    ],
    learningObjectives: [
      'Connect classroom technology concepts with working local businesses',
      'Describe how connected devices can improve industrial processes',
      'Recognize the coordination required to deliver a guest experience',
    ],
    reflection: 'Which behind-the-scenes system changed the way you think about work in Cebu?',
    destinations: [
      {
        id: 'mariosoft',
        name: 'Mariosoft Solutions Inc.',
        description:
          'A Lapu-Lapu software company creating practical digital products and support for businesses.',
        address: 'Osmeña Street, Lapu-Lapu City',
        category: 'software',
        visitOrder: 1,
        lat: 10.302722606137142,
        lng: 123.95687546444725,
      },
      {
        id: 'cubeworks',
        name: 'CubeWorks Technologies Consulting and Solutions, Inc.',
        description:
          'A Cebu engineering and software provider working with industrial IoT, automation, and operational data.',
        address: 'Jasmin Street, Cebu City',
        category: 'automation',
        visitOrder: 2,
        lat: 10.312397751841532,
        lng: 123.89059160617323,
      },
      {
        id: 'bai-hotel',
        name: 'Bai Hotel',
        description:
          'A contemporary Mandaue hotel offering a view into the accommodation, dining, and service side of tourism.',
        address: 'Mandaue City, Cebu',
        category: 'hospitality',
        visitOrder: 3,
        lat: 10.3248286909472,
        lng: 123.93674893807594,
      },
    ],
  },
  {
    id: 'day-2',
    label: 'Day 2',
    date: 'November 26, 2026',
    title: 'Technology & adventure',
    theme: 'IT training, immersive mapping, and play',
    summary:
      'Move from hands-on IT training and virtual-place technology to a day of rides and discovery at Anjo World.',
    transportation: 'Three stops through Cebu City and Minglanilla. Open a stop in Google Maps for turn-by-turn directions.',
    weather: 'Live forecast is not connected. Check local conditions before travelling.',
    timeline: [
      { step: '01', event: 'RIVAN IT · Practical IT and networking training' },
      { step: '02', event: 'Mata Technologies · 360° tours and digital experiences' },
      { step: '03', event: 'Anjo World · Theme park and Snow World' },
    ],
    activities: [
      'Connect networking lessons with hands-on technical training',
      'Explore how 360° imagery can document and share places',
      'Compare the design of physical rides with immersive attractions',
    ],
    learningObjectives: [
      'Relate IT certifications and lab work to professional practice',
      'Explain how virtual tours help people explore a place remotely',
      'Observe how technology and storytelling shape visitor experiences',
    ],
    reflection: 'What did you learn about technology by seeing it used outside a classroom?',
    destinations: [
      {
        id: 'rivan-it',
        name: 'RIVAN IT',
        description:
          'A Cebu IT training provider with practical networking and cybersecurity learning pathways.',
        address: 'V. Rama Street, Cebu City',
        category: 'it-training',
        visitOrder: 1,
        lat: 10.313660518291652,
        lng: 123.8859624981669,
      },
      {
        id: 'mata-technologies',
        name: 'Mata Technologies, Inc.',
        description:
          'A digital experience studio creating 360° virtual tours and immersive maps of real places.',
        address: 'General Maxilom Avenue, Cebu City',
        category: 'virtual-tours',
        visitOrder: 2,
        lat: 10.310074842754203,
        lng: 123.90493996908666,
      },
      {
        id: 'anjo-world',
        name: 'Anjo World Theme Park with Snow World',
        description:
          'A family theme park with rides, live entertainment, and an indoor snow-themed attraction.',
        address: 'Upper Calajo-an, Minglanilla, Cebu',
        category: 'theme-park',
        visitOrder: 3,
        lat: 10.249197044436666,
        lng: 123.79983365360638,
      },
    ],
  },
  {
    id: 'day-3',
    label: 'Day 3',
    date: 'November 27, 2026',
    title: 'Enterprise, heritage & astronomy',
    theme: 'Cebu stories, shared history, and the night sky',
    summary:
      'Visit a product-development team, walk through Cebu’s heritage district, and finish by looking outward at the Visayas planetarium.',
    transportation: 'Four stops across Cebu City. Use the map to explore the order and location of each visit.',
    weather: 'Live forecast is not connected. Check local conditions before travelling.',
    timeline: [
      { step: '01', event: 'SanSan Global · Product development in Cebu' },
      { step: '02', event: 'Magellan’s Cross · A landmark in Cebu’s history' },
      { step: '03', event: 'Basilica Minore del Santo Niño · Heritage and faith' },
      { step: '04', event: 'PAGASA Visayas Planetarium · Astronomy and the skies' },
    ],
    activities: [
      'Learn how a local development team contributes to international products',
      'Consider how historic landmarks are preserved and interpreted',
      'Explore astronomy as a way to understand the wider universe',
    ],
    learningObjectives: [
      'Trace how local teams contribute to products used around the world',
      'Discuss how heritage sites carry different layers of meaning',
      'Connect observation of the sky with science and public learning',
    ],
    reflection: 'Which story from Cebu will you carry with you beyond the end of the tour?',
    destinations: [
      {
        id: 'sansan-global',
        name: 'SanSan Global Development Center, Inc.',
        description:
          'A Cebu product-development hub where local engineers contribute to software used by teams and customers worldwide.',
        address: 'Archbishop Reyes Avenue, Cebu City',
        category: 'product-development',
        visitOrder: 1,
        lat: 10.321824484010673,
        lng: 123.90419425576,
      },
      {
        id: 'magellans-cross',
        name: 'Magellan’s Cross',
        description:
          'A heritage landmark in central Cebu traditionally associated with the arrival of Christianity in the Philippines.',
        address: 'Cebu City',
        category: 'heritage',
        visitOrder: 2,
        lat: 10.293555468019303,
        lng: 123.90195242205117,
      },
      {
        id: 'basilica-santo-nino',
        name: 'Basilica Minore del Santo Niño de Cebu',
        description:
          'A major Cebu church and pilgrimage site with a long religious history and an important place in local heritage.',
        address: 'Cebu City',
        category: 'basilica',
        visitOrder: 3,
        lat: 10.294275648712095,
        lng: 123.90211484471844,
      },
      {
        id: 'pagasa-planetarium',
        name: 'PAGASA Visayas Planetarium',
        description:
          'A place for astronomy learning that connects observation of the sky with science education in the Visayas.',
        address: 'Cebu City',
        category: 'planetarium',
        visitOrder: 4,
        lat: 10.322178792516448,
        lng: 123.97963495332313,
      },
    ],
  },
];

export const educationalTourReflection =
  "Before the tour, I mostly knew these places from class, so seeing them in person made everything easier to picture. I learned a lot from watching people at work and hearing them talk about what they do every day. I was glad we got to join activities instead of only looking around, and I felt more comfortable asking questions as the tour went on. Being with my classmates also meant we had to listen to each other and work as a team. I hadn't really thought about how much communication goes on behind the scenes at each workplace. I came home with a better idea of these industries and more respect for the people who keep them going.";

export const routeStops: Destination[] = days.flatMap((day) => day.destinations);

export const galleryImages: GalleryImage[] = days.flatMap((day) =>
  day.destinations.flatMap((destination) =>
    photosByDestination[destination.id].map(({ src, thumbnailSrc }, index) => ({
      id: `${destination.id}-${String(index + 1).padStart(2, '0')}`,
      destinationId: destination.id,
      caption: destination.name,
      alt: `${destination.name}, photo ${index + 1} of ${photosByDestination[destination.id].length}`,
      src,
      thumbnailSrc,
      day: day.id,
      category: destination.category,
    })),
  ),
);
