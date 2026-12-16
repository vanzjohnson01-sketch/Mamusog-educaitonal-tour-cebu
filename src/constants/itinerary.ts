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

export type CategoryFilterGroup =
  | 'all'
  | 'technology'
  | 'hospitality-leisure'
  | 'heritage-science';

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

export interface Destination extends GpsPoint {
  id: DestinationId;
  dayId: DayId;
  name: string;
  shortName: string;
  description: string;
  address: string;
  city: string;
  category: PlaceCategory;
  categoryLabel: string;
  filterGroup: Exclude<CategoryFilterGroup, 'all'>;
  visitOrder: number;
  globalOrder: number;
  timeSlot: string;
  travelInfo: string;
  learningObjective: string;
  highlight: string;
}

export type DayId = 'day-1' | 'day-2' | 'day-3';

export interface TimelineEntry {
  step: string;
  time: string;
  event: string;
  detail: string;
}

export interface Day {
  id: DayId;
  dayNumber: number;
  label: string;
  date: string;
  title: string;
  theme: string;
  accentGradient: string;
  summary: string;
  transportation: string;
  weatherNote: string;
  timeline: TimelineEntry[];
  activities: string[];
  learningObjectives: string[];
  reflectionPrompt: string;
  reflectionNote: string;
  destinations: Destination[];
}

export interface GalleryImage {
  id: string;
  destinationId: DestinationId;
  caption: string;
  location: string;
  alt: string;
  src: string;
  thumbnailSrc: string;
  day: DayId;
  dayLabel: string;
  category: PlaceCategory;
  filterGroup: Exclude<CategoryFilterGroup, 'all'>;
}

export const days: Day[] = [
  {
    id: 'day-1',
    dayNumber: 1,
    label: 'Day 1',
    date: 'November 25, 2026',
    title: 'Technology & Hospitality',
    theme: 'Local software, industrial automation, and guest experience',
    accentGradient: 'from-[#2563EB] to-[#60A5FA]',
    summary:
      'Meet the teams building digital tools and connected industrial systems, then see how Cebu welcomes visitors through world-class hospitality.',
    transportation: 'Chartered tour bus across Lapu-Lapu City, Cebu City, and Mandaue City.',
    weatherNote: 'Tropical coastal breeze · Metro Cebu transit',
    timeline: [
      {
        step: '01',
        time: 'Morning',
        event: 'Mariosoft Solutions Inc.',
        detail: 'Business software engineering & client support walkthrough',
      },
      {
        step: '02',
        time: 'Midday',
        event: 'CubeWorks Technologies',
        detail: 'Industrial IoT, automation, and operational telemetry showcase',
      },
      {
        step: '03',
        time: 'Afternoon',
        event: 'Bai Hotel Cebu',
        detail: 'Hospitality operations, systems coordination, and guest service',
      },
    ],
    activities: [
      'Observed how custom software products support everyday local business operations',
      'Explored the role of IoT sensors and automation in industrial workflows',
      'Examined the behind-the-scenes service systems of a full-service Metro Cebu hotel',
    ],
    learningObjectives: [
      'Connect classroom software concepts with working local businesses',
      'Describe how connected devices and data improve industrial processes',
      'Recognize the cross-team coordination required to deliver seamless hospitality',
    ],
    reflectionPrompt: 'Which behind-the-scenes system changed the way you think about work in Cebu?',
    reflectionNote:
      'Seeing engineering teams and hospitality staff operate side by side showed how technology quietly powers everyday reliability.',
    destinations: [
      {
        id: 'mariosoft',
        dayId: 'day-1',
        name: 'Mariosoft Solutions Inc.',
        shortName: 'Mariosoft',
        description:
          'A Lapu-Lapu software company creating practical digital products, enterprise tools, and ongoing technical support for local businesses.',
        address: 'Osmeña Street, Lapu-Lapu City',
        city: 'Lapu-Lapu City',
        category: 'software',
        categoryLabel: 'Software Engineering',
        filterGroup: 'technology',
        visitOrder: 1,
        globalOrder: 1,
        timeSlot: 'Stop 01 · Morning',
        travelInfo: 'Opening stop in Lapu-Lapu City near Mactan Bridge',
        learningObjective: 'Connect classroom software engineering with real client delivery cycles.',
        highlight: 'Custom Business Software',
        lat: 10.302722606137142,
        lng: 123.95687546444725,
      },
      {
        id: 'cubeworks',
        dayId: 'day-1',
        name: 'CubeWorks Technologies Consulting and Solutions, Inc.',
        shortName: 'CubeWorks',
        description:
          'A Cebu engineering and software provider working with industrial IoT, process automation, and real-time operational data.',
        address: 'Jasmin Street, Cebu City',
        city: 'Cebu City',
        category: 'automation',
        categoryLabel: 'Industrial IoT',
        filterGroup: 'technology',
        visitOrder: 2,
        globalOrder: 2,
        timeSlot: 'Stop 02 · Midday',
        travelInfo: 'Cross-city transfer from Lapu-Lapu to central Cebu City',
        learningObjective: 'Understand how connected hardware and software optimize industrial workflows.',
        highlight: 'IoT & Automation',
        lat: 10.312397751841532,
        lng: 123.89059160617323,
      },
      {
        id: 'bai-hotel',
        dayId: 'day-1',
        name: 'Bai Hotel',
        shortName: 'Bai Hotel',
        description:
          'A contemporary Mandaue hotel offering an inside look into accommodation, dining, event logistics, and technology-backed guest service.',
        address: 'Mandaue City, Cebu',
        city: 'Mandaue City',
        category: 'hospitality',
        categoryLabel: 'Hospitality',
        filterGroup: 'hospitality-leisure',
        visitOrder: 3,
        globalOrder: 3,
        timeSlot: 'Stop 03 · Afternoon',
        travelInfo: 'Short bus ride north into Mandaue City’s waterfront district',
        learningObjective: 'Recognize the operational choreography behind modern hospitality.',
        highlight: 'Guest Experience Systems',
        lat: 10.3248286909472,
        lng: 123.93674893807594,
      },
    ],
  },
  {
    id: 'day-2',
    dayNumber: 2,
    label: 'Day 2',
    date: 'November 26, 2026',
    title: 'Technology & Adventure',
    theme: 'Hands-on IT labs, 360° virtual worlds, and theme park discovery',
    accentGradient: 'from-[#1D4ED8] to-[#60A5FA]',
    summary:
      'Transition from practical networking labs and immersive 360° mapping studios to an energizing afternoon of rides and Snow World at Anjo World.',
    transportation: 'Chartered tour bus through Cebu City southbound to Minglanilla.',
    weatherNote: 'Bright skies · Indoor labs & Snow World chill',
    timeline: [
      {
        step: '01',
        time: 'Morning',
        event: 'RIVAN IT Cebu',
        detail: 'Hands-on networking, cybersecurity labs, and certification paths',
      },
      {
        step: '02',
        time: 'Midday',
        event: 'Mata Technologies, Inc.',
        detail: '360° virtual tours, spatial capture, and interactive mapping',
      },
      {
        step: '03',
        time: 'Afternoon',
        event: 'Anjo World & Snow World',
        detail: 'Theme park attractions, engineering of play, and team bonding',
      },
    ],
    activities: [
      'Connected networking theory with hands-on technical lab demonstrations',
      'Explored how 360° imagery documents real places for remote exploration',
      'Compared physical ride engineering with immersive indoor attractions',
    ],
    learningObjectives: [
      'Relate IT certifications and lab work directly to professional readiness',
      'Explain how virtual tours transform tourism, real estate, and education',
      'Observe how technology and storytelling shape memorable visitor experiences',
    ],
    reflectionPrompt: 'What did you learn about technology by seeing it used outside a classroom?',
    reflectionNote:
      'Touching real enterprise networking racks and exploring 360° virtual environments turned abstract concepts into tangible career possibilities.',
    destinations: [
      {
        id: 'rivan-it',
        dayId: 'day-2',
        name: 'RIVAN IT',
        shortName: 'RIVAN IT',
        description:
          'A premier Cebu IT training provider equipping learners with practical networking, routing, switching, and cybersecurity pathways.',
        address: 'V. Rama Street, Cebu City',
        city: 'Cebu City',
        category: 'it-training',
        categoryLabel: 'IT Training & Labs',
        filterGroup: 'technology',
        visitOrder: 1,
        globalOrder: 4,
        timeSlot: 'Stop 01 · Morning',
        travelInfo: 'Central Cebu City tech training facility on V. Rama Street',
        learningObjective: 'Bridge IT certification pathways with live hands-on lab practice.',
        highlight: 'Networking & Cybersecurity',
        lat: 10.313660518291652,
        lng: 123.8859624981669,
      },
      {
        id: 'mata-technologies',
        dayId: 'day-2',
        name: 'Mata Technologies, Inc.',
        shortName: 'Mata Tech',
        description:
          'A digital experience studio crafting 360° virtual tours, spatial photography, and interactive maps of real-world destinations.',
        address: 'General Maxilom Avenue, Cebu City',
        city: 'Cebu City',
        category: 'virtual-tours',
        categoryLabel: 'Virtual Reality & Maps',
        filterGroup: 'technology',
        visitOrder: 2,
        globalOrder: 5,
        timeSlot: 'Stop 02 · Midday',
        travelInfo: 'Quick city transfer to General Maxilom Avenue',
        learningObjective: 'Learn how 360° capture makes physical spaces accessible anywhere.',
        highlight: '360° Immersive Tours',
        lat: 10.310074842754203,
        lng: 123.90493996908666,
      },
      {
        id: 'anjo-world',
        dayId: 'day-2',
        name: 'Anjo World Theme Park with Snow World',
        shortName: 'Anjo World',
        description:
          'A vibrant Cebu theme park featuring thrilling rides, themed zones, live entertainment, and a sub-zero indoor Snow World.',
        address: 'Upper Calajo-an, Minglanilla, Cebu',
        city: 'Minglanilla',
        category: 'theme-park',
        categoryLabel: 'Theme Park & Leisure',
        filterGroup: 'hospitality-leisure',
        visitOrder: 3,
        globalOrder: 6,
        timeSlot: 'Stop 03 · Afternoon',
        travelInfo: 'Scenic southbound drive along Cebu South Road to Minglanilla',
        learningObjective: 'Observe attraction design, crowd flow, and immersive guest storytelling.',
        highlight: 'Rides & Snow World',
        lat: 10.249197044436666,
        lng: 123.79983365360638,
      },
    ],
  },
  {
    id: 'day-3',
    dayNumber: 3,
    label: 'Day 3',
    date: 'November 27, 2026',
    title: 'Enterprise, Heritage & Astronomy',
    theme: 'Global product engineering, Cebu’s shared history, and the night sky',
    accentGradient: 'from-[#2563EB] via-[#3B82F6] to-[#60A5FA]',
    summary:
      'Step inside a global product-development hub, walk through Cebu’s historic cultural core, and conclude the tour gazing upward at the Visayas planetarium.',
    transportation: 'Four curated stops across Cebu City and Mactan.',
    weatherNote: 'Warm heritage walk · Clear skies at the planetarium',
    timeline: [
      {
        step: '01',
        time: 'Morning',
        event: 'SanSan Global Development Center',
        detail: 'Global SaaS product engineering & collaborative team culture',
      },
      {
        step: '02',
        time: 'Late Morning',
        event: 'Magellan’s Cross',
        detail: 'Centuries-old Cebu landmark & historical perspective',
      },
      {
        step: '03',
        time: 'Midday',
        event: 'Basilica Minore del Santo Niño',
        detail: 'Living heritage, architecture, and cultural preservation',
      },
      {
        step: '04',
        time: 'Afternoon',
        event: 'PAGASA Visayas Planetarium',
        detail: 'Astronomy dome session & public science education',
      },
    ],
    activities: [
      'Learned how local Cebu engineers collaborate on software used worldwide',
      'Reflected on how historic landmarks are preserved and interpreted across generations',
      'Explored observational astronomy and weather science at PAGASA Visayas',
    ],
    learningObjectives: [
      'Trace how local engineering hubs deliver products to international markets',
      'Discuss how heritage sites preserve layered cultural and historical meaning',
      'Connect sky observation with public science communication and education',
    ],
    reflectionPrompt: 'Which story from Cebu will you carry with you beyond the end of the tour?',
    reflectionNote:
      'Moving from global software teams to 16th-century stone walls and then to the stars reminded us how innovation always stands on human curiosity.',
    destinations: [
      {
        id: 'sansan-global',
        dayId: 'day-3',
        name: 'SanSan Global Development Center, Inc.',
        shortName: 'SanSan Global',
        description:
          'A Cebu product-development hub where local engineers architect and build software trusted by teams and customers worldwide.',
        address: 'Archbishop Reyes Avenue, Cebu City',
        city: 'Cebu City',
        category: 'product-development',
        categoryLabel: 'Global Engineering',
        filterGroup: 'technology',
        visitOrder: 1,
        globalOrder: 7,
        timeSlot: 'Stop 01 · Morning',
        travelInfo: 'Cebu Business Park corridor along Archbishop Reyes Avenue',
        learningObjective: 'Understand international product lifecycles and engineering culture.',
        highlight: 'Global Product Hub',
        lat: 10.321824484010673,
        lng: 123.90419425576,
      },
      {
        id: 'magellans-cross',
        dayId: 'day-3',
        name: 'Magellan’s Cross',
        shortName: 'Magellan’s Cross',
        description:
          'An iconic heritage pavilion in central Cebu traditionally associated with the arrival of Christianity in the Philippines in 1521.',
        address: 'P. Burgos Street, Cebu City',
        city: 'Cebu City',
        category: 'heritage',
        categoryLabel: 'Historical Landmark',
        filterGroup: 'heritage-science',
        visitOrder: 2,
        globalOrder: 8,
        timeSlot: 'Stop 02 · Late Morning',
        travelInfo: 'Downtown Cebu heritage district beside Plaza Sugbo',
        learningObjective: 'Examine how monuments preserve shared historical narratives.',
        highlight: '1521 Heritage Pavilion',
        lat: 10.293555468019303,
        lng: 123.90195242205117,
      },
      {
        id: 'basilica-santo-nino',
        dayId: 'day-3',
        name: 'Basilica Minore del Santo Niño de Cebu',
        shortName: 'Basilica del Santo Niño',
        description:
          'The oldest Roman Catholic church in the Philippines, a living pilgrimage site anchoring Cebu’s faith, art, and civic heritage.',
        address: 'Osmeña Boulevard, Cebu City',
        city: 'Cebu City',
        category: 'basilica',
        categoryLabel: 'Cultural Heritage',
        filterGroup: 'heritage-science',
        visitOrder: 3,
        globalOrder: 9,
        timeSlot: 'Stop 03 · Midday',
        travelInfo: 'Short walking transition from Magellan’s Cross pavilion',
        learningObjective: 'Appreciate living architectural heritage and community stewardship.',
        highlight: 'Historic Basilica',
        lat: 10.294275648712095,
        lng: 123.90211484471844,
      },
      {
        id: 'pagasa-planetarium',
        dayId: 'day-3',
        name: 'PAGASA Visayas Planetarium',
        shortName: 'PAGASA Planetarium',
        description:
          'A center for astronomy and atmospheric science learning that brings the cosmos closer to students across the Visayas.',
        address: 'Lapu-Lapu / Mactan, Cebu',
        city: 'Lapu-Lapu City',
        category: 'planetarium',
        categoryLabel: 'Astronomy & Science',
        filterGroup: 'heritage-science',
        visitOrder: 4,
        globalOrder: 10,
        timeSlot: 'Stop 04 · Afternoon',
        travelInfo: 'Final coastal crossing to the PAGASA Visayas station',
        learningObjective: 'Connect astronomy education with real-world atmospheric science.',
        highlight: 'Astronomy Dome',
        lat: 10.322178792516448,
        lng: 123.97963495332313,
      },
    ],
  },
];

export const educationalTourReflection =
  "Before the tour, I mostly knew these places from class, so seeing them in person made everything easier to picture. I learned a lot from watching people at work and hearing them talk about what they do every day. I was glad we got to join activities instead of only looking around, and I felt more comfortable asking questions as the tour went on. Being with my classmates also meant we had to listen to each other and work as a team. I hadn't really thought about how much communication goes on behind the scenes at each workplace. I came home with a better idea of these industries and more respect for the people who keep them going.";

export const journalHighlights = {
  memorableMoments: [
    {
      title: 'Hands-On Networking at RIVAN IT',
      detail: 'Stepping up to real routers and switches made classroom networking diagrams come alive.',
    },
    {
      title: 'Global Engineering at SanSan & CubeWorks',
      detail: 'Hearing engineers walk through real production workflows bridged theory and industry.',
    },
    {
      title: 'Sub-Zero Laughter at Snow World',
      detail: 'Sharing rides and snow slides with classmates turned a study tour into a lifelong memory.',
    },
    {
      title: 'Stargazing Under the PAGASA Dome',
      detail: 'Closing three packed days beneath a simulated night sky gave the whole journey perspective.',
    },
  ],
  achievements: [
    'Completed all 10 scheduled industry, heritage, and science stops across Metro Cebu',
    'Earned the Official Certificate of Completion for the 2026 Cebu Educational Tour',
    'Documented 29+ high-resolution photographs and 8 field video reels',
    'Engaged directly with software engineers, IoT architects, and IT trainers',
  ],
  lessonsLearned: [
    'Clear communication is just as critical as technical skill inside every modern workplace.',
    'Local Cebu teams build software and automation systems that compete on a global stage.',
    'Asking curious questions unlocks deeper insight than simply taking notes from the back row.',
    'Teamwork with classmates transforms travel logistics into shared discovery.',
  ],
};

export const routeStops: Destination[] = days.flatMap((day) => day.destinations);

export const galleryImages: GalleryImage[] = days.flatMap((day) =>
  day.destinations.flatMap((destination) =>
    photosByDestination[destination.id].map(({ src, thumbnailSrc }, index) => ({
      id: `${destination.id}-${String(index + 1).padStart(2, '0')}`,
      destinationId: destination.id,
      caption: destination.name,
      location: destination.city,
      alt: `${destination.name}, photo ${index + 1} of ${photosByDestination[destination.id].length}`,
      src,
      thumbnailSrc,
      day: day.id,
      dayLabel: day.label,
      category: destination.category,
      filterGroup: destination.filterGroup,
    })),
  ),
);
