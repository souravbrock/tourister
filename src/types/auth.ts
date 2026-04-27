export type UserRole = 'admin' | 'user';
export type LoginMethod = 'google' | 'email' | 'nostr';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: UserRole;
  phone?: string;
  createdAt: string;
  loginMethod: LoginMethod;
  googleId?: string;
}

export interface Review {
  id: string;
  homestayId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  content: string;
  images: string[];
  videos: string[];
  createdAt: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface PaymentDetails {
  id: string;
  bookingId: string;
  amount: number;
  currency: 'INR';
  method: 'razorpay' | 'paytm' | 'card' | 'upi' | 'netbanking';
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'refunded';
  transactionId?: string;
  createdAt: string;
  completedAt?: string;
}

export interface Booking {
  id: string;
  homestayId: string;
  userId: string;
  guestInfo: { name: string; email: string; phone: string; specialRequests?: string };
  dates: { checkIn: string; checkOut: string };
  guests: { adults: number; children: number; infants: number };
  pricing: { nights: number; pricePerNight: number; subtotal: number; cleaningFee: number; tax: number; grandTotal: number };
  payment?: PaymentDetails;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface Homestay {
  id: string;
  name: string;
  location: { region: 'darjeeling' | 'sikkim'; district: string; village: string; coordinates: { lat: number; lng: number } };
  description: string;
  highlights: string[];
  amenities: string[];
  images: string[];
  host: { name: string; image: string; responseTime: string };
  pricing: { basePrice: number; currency: 'INR'; cleaningFee: number; tax: number };
  capacity: { guests: number; bedrooms: number; beds: number; bathrooms: number };
  rules: { checkIn: string; checkOut: string; petsAllowed: boolean; smokingAllowed: boolean; cancellationPolicy: string };
  rating: number;
  reviewCount: number;
  reviews: Review[];
  ownerId: string;
  createdAt: string;
  updatedAt: string;
  status: 'active' | 'inactive' | 'pending';
}

export interface AdminStats {
  totalBookings: number;
  totalRevenue: number;
  totalUsers: number;
  totalHomestays: number;
  pendingBookings: number;
  pendingReviews: number;
}
