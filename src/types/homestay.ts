export interface Location {
  region: 'darjeeling' | 'sikkim';
  district: string;
  village: string;
  coordinates: { lat: number; lng: number };
}

export interface Host {
  name: string;
  image: string;
  responseTime: string;
}

export interface Pricing {
  basePrice: number;
  currency: 'INR';
  cleaningFee: number;
}

export interface Capacity {
  guests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
}

export interface Rules {
  checkIn: string;
  checkOut: string;
  petsAllowed: boolean;
  smokingAllowed: boolean;
}

export interface Homestay {
  id: string;
  name: string;
  location: Location;
  description: string;
  highlights: string[];
  amenities: string[];
  images: string[];
  host: Host;
  pricing: Pricing;
  capacity: Capacity;
  rules: Rules;
  rating: number;
  reviewCount: number;
}

export interface GuestInfo {
  name: string;
  email: string;
  phone: string;
  specialRequests?: string;
}

export interface BookingDates {
  checkIn: string;
  checkOut: string;
}

export interface GuestCount {
  adults: number;
  children: number;
  infants: number;
}

export interface BookingPricing {
  nights: number;
  pricePerNight: number;
  subtotal: number;
  cleaningFee: number;
  total: number;
}

export type BookingStatus = 'confirmed' | 'cancelled' | 'completed';

export interface Booking {
  id: string;
  homestayId: string;
  guestInfo: GuestInfo;
  dates: BookingDates;
  guests: GuestCount;
  pricing: BookingPricing;
  status: BookingStatus;
  createdAt: string;
}

export interface SearchFilters {
  region: 'all' | 'darjeeling' | 'sikkim';
  district: string;
  checkIn: string | null;
  checkOut: string | null;
  guests: GuestCount;
  priceMin: number;
  priceMax: number;
  amenities: string[];
}
