// Dane strony - Atuty, Pokoje, Opinie, Atrakcje, FAQ

export const advantages = [
  {
    id: 'parking',
    title: 'Parking',
    description: 'Parking na posesji',
    icon: 'Car',
  },
  {
    id: 'location',
    title: 'Lokalizacja',
    description: 'Blisko Krupówek i centrum',
    icon: 'MapPin',
  },
  {
    id: 'peace',
    title: 'Spokój',
    description: 'Cicha okolica',
    icon: 'Leaf',
  },
  {
    id: 'hospitality',
    title: 'Gościnność',
    description: 'Rodzinna atmosfera',
    icon: 'Heart',
  },
];

export const rooms = [
  {
    id: 'pokoj-2-osobowy',
    name: 'Pokój 2-osobowy',
    description: 'Przytulny pokój idealny dla par, z wygodnym łóżkiem małżeńskim.',
    capacity: '2 osoby',
    amenities: ['Łazienka', 'TV', 'WiFi', 'Balkon', 'Czajnik'],
    image: '/images/rooms/pokoj-2-osobowy.jpg',
  },
  {
    id: 'pokoj-3-osobowy',
    name: 'Pokój 3-osobowy',
    description: 'Przestronny pokój z łóżkiem małżeńskim i dodatkowym łóżkiem pojedynczym.',
    capacity: '3 osoby',
    amenities: ['Łazienka', 'TV', 'WiFi', 'Lodówka', 'Czajnik'],
    image: '/images/rooms/pokoj-3-osobowy.jpg',
  },
  {
    id: 'pokoj-rodzinny',
    name: 'Pokój Rodzinny',
    description: 'Wygodny apartament typu studio z dwiema sypialniami dla całej rodziny.',
    capacity: '4 osoby',
    amenities: ['Łazienka', 'TV', 'WiFi', 'Balkon', 'Lodówka', 'Mikrofala'],
    image: '/images/rooms/pokoj-rodzinny.jpg',
  },
];

export const opinions = [
  {
    id: 1,
    author: 'Anna',
    quote: 'Bardzo miła właścicielka i świetna lokalizacja.',
    rating: 5,
  },
  {
    id: 2,
    author: 'Piotr',
    quote: 'Blisko Krupówek, a jednocześnie spokojnie.',
    rating: 5,
  },
  {
    id: 3,
    author: 'Katarzyna',
    quote: 'Parking na posesji i wygodny dojazd. Pokoje bardzo czyste i zadbane.',
    rating: 5,
  },
];

export const attractions = [
  {
    id: 'krupowki',
    title: 'Krupówki',
    description: 'Najsłynniejszy deptak w Polsce, pełen restauracji i regionalnych karczm.',
    link: '/blog/krupowki-co-zobaczyc',
    image: '/images/attractions/krupowki.jpg',
  },
  {
    id: 'gubalowka',
    title: 'Gubałówka',
    description: 'Piękna panorama Tatr i świetne miejsce na popołudniowy spacer.',
    link: '/blog/gubalowka-wjazd-i-atrakcje',
    image: '/images/attractions/gubalowka.jpg',
  },
  {
    id: 'kasprowy-wierch',
    title: 'Kasprowy Wierch',
    description: 'Kultowy szczyt, na który można wjechać nowoczesną kolejką linową.',
    link: '/blog/kolejka-na-kasprowy-wierch',
    image: '/images/attractions/kasprowy-wierch.jpg',
  },
  {
    id: 'dolina-koscieliska',
    title: 'Dolina Kościeliska',
    description: 'Jedna z najpiękniejszych dolin tatrzańskich, idealna dla rodzin.',
    link: '/blog/dolina-koscieliska-szlak',
    image: '/images/attractions/dolina-koscieliska.jpg',
  },
  {
    id: 'morskie-oko',
    title: 'Morskie Oko',
    description: 'Największe jezioro w Tatrach. Must-see każdego pobytu.',
    link: '/blog/morskie-oko-jak-dojechac',
    image: '/images/attractions/morskie-oko.jpg',
  },
  {
    id: 'termy-chocholowskie',
    title: 'Termy Chochołowskie',
    description: 'Relaks w gorących źródłach po całym dniu na szlaku.',
    link: '/blog/termy-chocholowskie-relaks',
    image: '/images/attractions/termy-chocholowskie.jpg',
  },
];

export const faqData = [
  {
    question: 'Czy jest parking?',
    answer: 'Tak, zapewniamy bezpłatny parking na posesji dla wszystkich naszych gości.',
  },
  {
    question: 'Jak daleko są Krupówki?',
    answer: 'Znajdujemy się w odległości zaledwie 15 minut spacerem od Krupówek, co pozwala cieszyć się bliskością centrum, a jednocześnie odpocząć od zgiełku.',
  },
  {
    question: 'Czy można przyjechać z dziećmi?',
    answer: 'Oczywiście! Jesteśmy obiektem przyjaznym rodzinom. Posiadamy przestronne pokoje rodzinne.',
  },
  {
    question: 'Jak wygląda zameldowanie?',
    answer: 'Doba hotelowa zaczyna się o 14:00, a kończy o 10:00. Możliwe jest ustalenie indywidualnych godzin przyjazdu po wcześniejszym kontakcie.',
  },
  {
    question: 'Czy obiekt znajduje się blisko dworca?',
    answer: 'Tak, odległość od dworca PKP/PKS to zaledwie 10 minut pieszo.',
  },
  {
    question: 'Czy pokoje mają aneks/kuchnię i co jest na wyposażeniu?',
    answer: 'Wybrane pokoje i apartamenty posiadają aneks lub dostęp do kuchni. Standardowo zapewniamy podstawowe naczynia, sztućce, czajnik oraz miejsce do przygotowania prostych posiłków. Szczegóły zależą od wybranego pokoju – daj znać przy rezerwacji.',
  },
  {
    question: 'Czy w obiekcie jest Wi‑Fi?',
    answer: 'Tak. W całym obiekcie działa bezpłatne Wi‑Fi, wygodne także do pracy zdalnej i wideorozmów.',
  },
  {
    question: 'Czy akceptujecie zwierzęta?',
    answer: 'Zależy nam na komforcie wszystkich gości, dlatego możliwość pobytu ze zwierzęciem ustalamy indywidualnie. Napisz lub zadzwoń przed rezerwacją – potwierdzimy warunki i dostępność.',
  },
  {
    question: 'Jakie są formy płatności i czy pobieracie zadatek?',
    answer: 'Zadatek/zaliczka może być wymagana w sezonie oraz przy dłuższych pobytach. Akceptujemy standardowe formy płatności – szczegóły potwierdzamy podczas kontaktu rezerwacyjnego.',
  },
  {
    question: 'Czy mogę przyjechać wcześniej lub wyjechać później?',
    answer: 'Jeśli logistyka obiektu na to pozwala, chętnie pomożemy. Wcześniejszy check‑in lub późniejszy check‑out potwierdzamy indywidualnie w dniu przyjazdu lub wcześniej.',
  },
];
