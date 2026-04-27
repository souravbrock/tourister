import type { Homestay } from '@/types/homestay';

export const homestays: Homestay[] = [
  {
    id: 'hs-001',
    name: 'Misty Pines Tea Estate Homestay',
    location: {
      region: 'darjeeling',
      district: 'Darjeeling',
      village: 'Rangtang',
      coordinates: { lat: 27.0365, lng: 88.2626 },
    },
    description: 'Wake up to the aroma of fresh tea at our family-run estate homestay. This charming 1930s bungalow offers panoramic views of the Kanchenjunga range and sits adjacent to our working tea plantation. Experience authentic Nepali hospitality with home-cooked meals featuring local delicacies.',
    highlights: [
      'Tea plantation tours included',
      'Kanchenjunga sunrise views',
      'Traditional Nepali cuisine',
      'Bonfire evenings',
    ],
    amenities: ['wifi', 'meals', 'parking', 'fireplace', 'mountain-view', 'tea-garden', 'bonfire', 'breakfast'],
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
      'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80',
    ],
    host: {
      name: 'Pemba Sherpa',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
      responseTime: 'within an hour',
    },
    pricing: {
      basePrice: 3500,
      currency: 'INR',
      cleaningFee: 500,
    },
    capacity: {
      guests: 6,
      bedrooms: 3,
      beds: 3,
      bathrooms: 2,
    },
    rules: {
      checkIn: '12:00 PM',
      checkOut: '11:00 AM',
      petsAllowed: false,
      smokingAllowed: false,
    },
    rating: 4.9,
    reviewCount: 127,
  },
  {
    id: 'hs-002',
    name: 'Tiger Hill Sunrise Cottage',
    location: {
      region: 'darjeeling',
      district: 'Darjeeling',
      village: 'Tiger Hill',
      coordinates: { lat: 27.0087, lng: 88.2758 },
    },
    description: 'Perched at 2,590 meters, this cozy cottage offers the best sunrise views over the Himalayas. Watch the first rays of sun paint Kanchenjunga gold from your bedroom window. The perfect retreat for nature photographers and peace seekers.',
    highlights: [
      'World-famous sunrise views',
      'Photography hotspot',
      'Clear mountain air',
      'Guided nature walks',
    ],
    amenities: ['wifi', 'parking', 'mountain-view', 'hiking-trails', 'camera-friendly', 'hot-water'],
    images: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      'https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=800&q=80',
    ],
    host: {
      name: 'Dorje Lama',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
      responseTime: 'within 2 hours',
    },
    pricing: {
      basePrice: 2800,
      currency: 'INR',
      cleaningFee: 300,
    },
    capacity: {
      guests: 4,
      bedrooms: 2,
      beds: 2,
      bathrooms: 1,
    },
    rules: {
      checkIn: '10:00 AM',
      checkOut: '10:00 AM',
      petsAllowed: false,
      smokingAllowed: false,
    },
    rating: 4.8,
    reviewCount: 89,
  },
  {
    id: 'hs-003',
    name: 'Heritage Railway View Homestay',
    location: {
      region: 'darjeeling',
      district: 'Darjeeling',
      village: 'Chinees GD',
      coordinates: { lat: 27.0497, lng: 88.2673 },
    },
    description: 'Experience colonial-era charm in this beautifully restored heritage home overlooking the famous Darjeeling Himalayan Railway. The antique-furnished rooms and vintage architecture transport you to another era, while modern amenities ensure comfortable stays.',
    highlights: [
      'Toy train views',
      'Heritage architecture',
      'Garden setting',
      'Colonial breakfast',
    ],
    amenities: ['wifi', 'parking', 'garden', 'heritage', 'breakfast', 'tv', 'hot-water'],
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=800&q=80',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
    ],
    host: {
      name: 'Mrs. Radhika Agarwal',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
      responseTime: 'within an hour',
    },
    pricing: {
      basePrice: 4200,
      currency: 'INR',
      cleaningFee: 600,
    },
    capacity: {
      guests: 8,
      bedrooms: 4,
      beds: 4,
      bathrooms: 3,
    },
    rules: {
      checkIn: '2:00 PM',
      checkOut: '11:00 AM',
      petsAllowed: true,
      smokingAllowed: false,
    },
    rating: 4.7,
    reviewCount: 156,
  },
  {
    id: 'hs-004',
    name: 'Mirik Lake Side Retreat',
    location: {
      region: 'darjeeling',
      district: 'Darjeeling',
      village: 'Mirik',
      coordinates: { lat: 26.8833, lng: 88.1833 },
    },
    description: 'A serene homestay overlooking the pristine Mirik Lake. Enjoy boating, orchid visits, and orange orchards. The perfect base for exploring this quieter hill station with its pleasant climate and stunning natural beauty.',
    highlights: [
      'Lake views',
      'Boating access',
      'Orange gardens',
      'Quiet location',
    ],
    amenities: ['wifi', 'parking', 'lake-view', 'boat-ride', 'garden', 'meals', 'breakfast'],
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80',
      'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&q=80',
      'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=800&q=80',
    ],
    host: {
      name: 'Bikash Gurung',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
      responseTime: 'within 3 hours',
    },
    pricing: {
      basePrice: 2500,
      currency: 'INR',
      cleaningFee: 250,
    },
    capacity: {
      guests: 4,
      bedrooms: 2,
      beds: 2,
      bathrooms: 1,
    },
    rules: {
      checkIn: '12:00 PM',
      checkOut: '11:00 AM',
      petsAllowed: true,
      smokingAllowed: false,
    },
    rating: 4.6,
    reviewCount: 73,
  },
  {
    id: 'hs-005',
    name: 'Gangtok Mountain View Villa',
    location: {
      region: 'sikkim',
      district: 'Gangtok',
      village: 'MG Marg',
      coordinates: { lat: 27.3389, lng: 88.6065 },
    },
    description: 'Modern comfort meets Himalayan charm in this contemporary villa with stunning views of Mount Siniolchu. Located in the heart of Gangtok, yet peaceful with a garden setting. Perfect for exploring the capital city and beyond.',
    highlights: [
      'City & mountain views',
      'Walk to MG Marg',
      'Modern amenities',
      'Day trips arranged',
    ],
    amenities: ['wifi', 'parking', 'mountain-view', 'garden', 'breakfast', 'ac', 'tv', 'hot-water'],
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=800&q=80',
      'https://images.unsplash.com/photo-1600573472556-e636c2acda88?w=800&q=80',
    ],
    host: {
      name: 'Sonam Wangchuk',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80',
      responseTime: 'within an hour',
    },
    pricing: {
      basePrice: 4800,
      currency: 'INR',
      cleaningFee: 500,
    },
    capacity: {
      guests: 6,
      bedrooms: 3,
      beds: 3,
      bathrooms: 2,
    },
    rules: {
      checkIn: '1:00 PM',
      checkOut: '11:00 AM',
      petsAllowed: false,
      smokingAllowed: false,
    },
    rating: 4.8,
    reviewCount: 112,
  },
  {
    id: 'hs-006',
    name: 'Pelling Forest Haven',
    location: {
      region: 'sikkim',
      district: 'Pelling',
      village: 'Pelling',
      coordinates: { lat: 27.2917, lng: 88.2167 },
    },
    description: 'Nestled in dense pine forests with views of the Khangchendzonga peaks, this eco-friendly homestay offers a truly immersive nature experience. The owner is a trained naturalist who leads forest walks and bird watching expeditions.',
    highlights: [
      'Khanchendzonga views',
      'Bird watching',
      'Forest walks',
      'Organic meals',
    ],
    amenities: ['wifi', 'parking', 'mountain-view', 'forest', 'bonfire', 'meals', 'nature-guide', 'organic'],
    images: [
      'https://images.unsplash.com/photo-1510797215324-95aa89f43c33?w=800&q=80',
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80',
    ],
    host: {
      name: 'Nawang Dorjee Bhutia',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80',
      responseTime: 'within 2 hours',
    },
    pricing: {
      basePrice: 3200,
      currency: 'INR',
      cleaningFee: 400,
    },
    capacity: {
      guests: 5,
      bedrooms: 2,
      beds: 3,
      bathrooms: 2,
    },
    rules: {
      checkIn: '11:00 AM',
      checkOut: '10:00 AM',
      petsAllowed: false,
      smokingAllowed: false,
    },
    rating: 4.9,
    reviewCount: 98,
  },
  {
    id: 'hs-007',
    name: 'Lachung Snow View Lodge',
    location: {
      region: 'sikkim',
      district: 'North Sikkim',
      village: 'Lachung',
      coordinates: { lat: 27.6517, lng: 88.7433 },
    },
    description: 'Experience the magic of North Sikkim at this traditional Lachung homestay. Surrounded by snow-capped peaks and apple orchards, with easy access to Yumthang Valley and Zero Point. Authentic Sikkimese hospitality with home-cooked local food.',
    highlights: [
      'Snow-capped peaks',
      'Apple orchards',
      'Zero Point trips',
      'Sikkimese cuisine',
    ],
    amenities: ['parking', 'mountain-view', 'meals', 'bonfire', 'hot-water', 'heating'],
    images: [
      'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800&q=80',
      'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?w=800&q=80',
      'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80',
      'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=800&q=80',
    ],
    host: {
      name: 'Tashi D. Bhutia',
      image: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=200&q=80',
      responseTime: 'within 4 hours',
    },
    pricing: {
      basePrice: 3800,
      currency: 'INR',
      cleaningFee: 300,
    },
    capacity: {
      guests: 4,
      bedrooms: 2,
      beds: 2,
      bathrooms: 1,
    },
    rules: {
      checkIn: '9:00 AM',
      checkOut: '9:00 AM',
      petsAllowed: false,
      smokingAllowed: false,
    },
    rating: 4.7,
    reviewCount: 64,
  },
  {
    id: 'hs-008',
    name: 'Yuksom Royal Homestay',
    location: {
      region: 'sikkim',
      district: 'West Sikkim',
      village: 'Yuksom',
      coordinates: { lat: 27.3667, lng: 88.2167 },
    },
    description: 'Stay in the historic town of Yuksom, the first capital of Sikkim. This homestay combines royal Sikkimese heritage with warm hospitality. Trekking base for Khangchendzonga expeditions with experienced local guides available.',
    highlights: [
      'Historic town',
      'Trekking base',
      'Royal heritage',
      'Local guides',
    ],
    amenities: ['wifi', 'parking', 'mountain-view', 'meals', 'trekking', 'local-guide'],
    images: [
      'https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=800&q=80',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80',
      'https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=800&q=80',
    ],
    host: {
      name: 'Karma Dorjee Lepcha',
      image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=200&q=80',
      responseTime: 'within 2 hours',
    },
    pricing: {
      basePrice: 2600,
      currency: 'INR',
      cleaningFee: 200,
    },
    capacity: {
      guests: 6,
      bedrooms: 3,
      beds: 4,
      bathrooms: 2,
    },
    rules: {
      checkIn: '10:00 AM',
      checkOut: '10:00 AM',
      petsAllowed: true,
      smokingAllowed: false,
    },
    rating: 4.8,
    reviewCount: 81,
  },
  {
    id: 'hs-009',
    name: 'Kalimpong Riverside Garden',
    location: {
      region: 'darjeeling',
      district: 'Kalimpong',
      village: 'Kalimpong',
      coordinates: { lat: 27.0667, lng: 88.4667 },
    },
    description: 'A charming garden homestay overlooking the Teesta River. Known for its nurseries and flower farms, Kalimpong offers a peaceful retreat. The hosts specialize in horticultural tours and can arrange visits to local nurseries.',
    highlights: [
      'River views',
      'Flower nurseries',
      'Horticulture tours',
      'Quiet retreat',
    ],
    amenities: ['wifi', 'parking', 'garden', 'river-view', 'breakfast', 'hot-water'],
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
    ],
    host: {
      name: 'Mrs. Anju Pradhan',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80',
      responseTime: 'within an hour',
    },
    pricing: {
      basePrice: 2200,
      currency: 'INR',
      cleaningFee: 200,
    },
    capacity: {
      guests: 4,
      bedrooms: 2,
      beds: 2,
      bathrooms: 1,
    },
    rules: {
      checkIn: '12:00 PM',
      checkOut: '11:00 AM',
      petsAllowed: true,
      smokingAllowed: true,
    },
    rating: 4.5,
    reviewCount: 92,
  },
  {
    id: 'hs-010',
    name: 'Ravangla Buddha View Homestay',
    location: {
      region: 'sikkim',
      district: 'South Sikkim',
      village: 'Ravangla',
      coordinates: { lat: 27.3097, lng: 88.3622 },
    },
    description: 'A spiritual retreat with views of the Buddha Statue and surrounding peaks. This peaceful village is known for its Buddhist monasteries and rhododendron gardens. Perfect for meditation and nature walks.',
    highlights: [
      'Buddha statue views',
      'Monastery visits',
      'Rhododendron gardens',
      'Spiritual retreats',
    ],
    amenities: ['wifi', 'parking', 'mountain-view', 'meditation', 'garden', 'breakfast'],
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80',
      'https://images.unsplash.com/photo-1499678329028-101435549a4e?w=800&q=80',
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80',
    ],
    host: {
      name: 'Lhab Tshering Bhutia',
      image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=200&q=80',
      responseTime: 'within 3 hours',
    },
    pricing: {
      basePrice: 2900,
      currency: 'INR',
      cleaningFee: 300,
    },
    capacity: {
      guests: 5,
      bedrooms: 2,
      beds: 3,
      bathrooms: 2,
    },
    rules: {
      checkIn: '11:00 AM',
      checkOut: '10:00 AM',
      petsAllowed: false,
      smokingAllowed: false,
    },
    rating: 4.8,
    reviewCount: 67,
  },
  {
    id: 'hs-011',
    name: 'Kurseong Hill Station Home',
    location: {
      region: 'darjeeling',
      district: 'Darjeeling',
      village: 'Kurseong',
      coordinates: { lat: 26.8833, lng: 88.2833 },
    },
    description: 'Escape the crowds in charming Kurseong, the land of the red pandas and toy trains. This cozy homestay offers easy access to attractions like Eagle\'s Crag and Dow Hill while maintaining a peaceful, local atmosphere.',
    highlights: [
      'Toy train access',
      'Local attractions',
      'Peaceful location',
      'Home-cooked meals',
    ],
    amenities: ['wifi', 'parking', 'garden', 'mountain-view', 'meals', 'breakfast', 'hot-water'],
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=800&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80',
      'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=800&q=80',
    ],
    host: {
      name: 'Rajesh Tamang',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
      responseTime: 'within 2 hours',
    },
    pricing: {
      basePrice: 2400,
      currency: 'INR',
      cleaningFee: 250,
    },
    capacity: {
      guests: 5,
      bedrooms: 2,
      beds: 3,
      bathrooms: 2,
    },
    rules: {
      checkIn: '12:00 PM',
      checkOut: '11:00 AM',
      petsAllowed: true,
      smokingAllowed: false,
    },
    rating: 4.6,
    reviewCount: 54,
  },
  {
    id: 'hs-012',
    name: 'Namchi Monastery View',
    location: {
      region: 'sikkim',
      district: 'South Sikkim',
      village: 'Namchi',
      coordinates: { lat: 27.1667, lng: 88.3667 },
    },
    description: 'Perched on a hill with panoramic views of the Siddeswari Dancer statue and the Himalayas. This modern homestay combines comfort with spiritual tourism, being close to significant Buddhist sites and the famous Char Dham.',
    highlights: [
      'Statue views',
      'Char Dham access',
      'Modern comfort',
      'Spiritual tourism',
    ],
    amenities: ['wifi', 'parking', 'mountain-view', 'garden', 'breakfast', 'ac', 'tv', 'hot-water'],
    images: [
      'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      'https://images.unsplash.com/photo-1600566752734-2a0cd66c42fe?w=800&q=80',
      'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80',
    ],
    host: {
      name: 'Pasang Lhamu Bhutia',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&q=80',
      responseTime: 'within an hour',
    },
    pricing: {
      basePrice: 3600,
      currency: 'INR',
      cleaningFee: 400,
    },
    capacity: {
      guests: 6,
      bedrooms: 3,
      beds: 3,
      bathrooms: 2,
    },
    rules: {
      checkIn: '1:00 PM',
      checkOut: '11:00 AM',
      petsAllowed: false,
      smokingAllowed: false,
    },
    rating: 4.7,
    reviewCount: 88,
  },
];

export const districts = [
  { value: 'all', label: 'All Locations', region: 'all' },
  { value: 'darjeeling', label: 'Darjeeling', region: 'darjeeling' },
  { value: 'sikkim', label: 'Sikkim', region: 'sikkim' },
  { value: 'Kalimpong', label: 'Kalimpong', region: 'darjeeling' },
  { value: 'Mirik', label: 'Mirik', region: 'darjeeling' },
  { value: 'Kurseong', label: 'Kurseong', region: 'darjeeling' },
  { value: 'Gangtok', label: 'Gangtok', region: 'sikkim' },
  { value: 'Pelling', label: 'Pelling', region: 'sikkim' },
  { value: 'Lachung', label: 'Lachung', region: 'sikkim' },
  { value: 'Yuksom', label: 'Yuksom', region: 'sikkim' },
  { value: 'Ravangla', label: 'Ravangla', region: 'sikkim' },
  { value: 'Namchi', label: 'Namchi', region: 'sikkim' },
];

export const amenities = [
  { value: 'wifi', label: 'WiFi', icon: 'Wifi' },
  { value: 'parking', label: 'Parking', icon: 'Car' },
  { value: 'meals', label: 'Meals Included', icon: 'Utensils' },
  { value: 'breakfast', label: 'Breakfast', icon: 'Coffee' },
  { value: 'fireplace', label: 'Fireplace', icon: 'Flame' },
  { value: 'mountain-view', label: 'Mountain View', icon: 'Mountain' },
  { value: 'garden', label: 'Garden', icon: 'Flower2' },
  { value: 'lake-view', label: 'Lake View', icon: 'Waves' },
  { value: 'bonfire', label: 'Bonfire', icon: 'Flame' },
  { value: 'ac', label: 'Air Conditioning', icon: 'Snowflake' },
  { value: 'tv', label: 'TV', icon: 'Tv' },
  { value: 'hot-water', label: 'Hot Water', icon: 'Droplets' },
  { value: 'pet-friendly', label: 'Pet Friendly', icon: 'PawPrint' },
];

// Generate some booked dates for availability demo
export const generateBookedDates = (homestayId: string): string[] => {
  const today = new Date();
  const bookedDates: string[] = [];
  
  // Generate random booked ranges
  for (let i = 0; i < 3; i++) {
    const startDate = new Date(today);
    startDate.setDate(today.getDate() + Math.floor(Math.random() * 30) + 5);
    
    const duration = Math.floor(Math.random() * 5) + 2;
    for (let j = 0; j < duration; j++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + j);
      bookedDates.push(date.toISOString().split('T')[0]);
    }
  }
  
  return bookedDates;
};

export const getHomestayById = (id: string): Homestay | undefined => {
  return homestays.find(h => h.id === id);
};

export const filterHomestays = (filters: {
  region?: 'all' | 'darjeeling' | 'sikkim';
  district?: string;
  priceMin?: number;
  priceMax?: number;
  amenities?: string[];
  guests?: number;
}): Homestay[] => {
  return homestays.filter(homestay => {
    if (filters.region && filters.region !== 'all' && homestay.location.region !== filters.region) {
      return false;
    }
    if (filters.district && filters.district !== 'all' && 
        homestay.location.district.toLowerCase() !== filters.district.toLowerCase()) {
      return false;
    }
    if (filters.priceMin && homestay.pricing.basePrice < filters.priceMin) {
      return false;
    }
    if (filters.priceMax && homestay.pricing.basePrice > filters.priceMax) {
      return false;
    }
    if (filters.guests && homestay.capacity.guests < filters.guests) {
      return false;
    }
    if (filters.amenities && filters.amenities.length > 0) {
      const hasAllAmenities = filters.amenities.every(a => homestay.amenities.includes(a));
      if (!hasAllAmenities) return false;
    }
    return true;
  });
};
