import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Homestay, Booking, Review, AdminStats } from '@/types/auth';
import { homestays as initialHomestays } from '@/data/homestays';

interface DataContextValue {
  homestays: Homestay[];
  addHomestay: (homestay: Omit<Homestay, 'id' | 'createdAt' | 'updatedAt' | 'reviews' | 'rating' | 'reviewCount'>) => Homestay;
  updateHomestay: (id: string, data: Partial<Homestay>) => void;
  deleteHomestay: (id: string) => void;
  getHomestay: (id: string) => Homestay | undefined;
  bookings: Booking[];
  addBooking: (booking: Omit<Booking, 'id' | 'createdAt'>) => Booking;
  updateBooking: (id: string, data: Partial<Booking>) => void;
  cancelBooking: (id: string) => void;
  getBookingsByUser: (userId: string) => Booking[];
  reviews: Review[];
  addReview: (review: Omit<Review, 'id' | 'createdAt'>) => Review;
  getReviewsByHomestay: (homestayId: string) => Review[];
  getStats: () => AdminStats;
}

const DataContext = createContext<DataContextValue | undefined>(undefined);
const STORAGE_KEY = 'himalayan-homestay:data';

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
}

function convertInitialHomestays(): Homestay[] {
  return initialHomestays.map(h => ({
    ...h,
    pricing: { ...h.pricing, tax: Math.round(h.pricing.basePrice * 0.12) },
    rules: { ...h.rules, cancellationPolicy: 'Free cancellation up to 7 days before check-in.' },
    reviews: [],
    ownerId: 'admin-001',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    status: 'active' as const,
  }));
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [homestays, setHomestays] = useState<Homestay[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const data = JSON.parse(stored);
        setHomestays(data.homestays || []);
        setBookings(data.bookings || []);
        setReviews(data.reviews || []);
      } else {
        setHomestays(convertInitialHomestays());
      }
    } catch { setHomestays(convertInitialHomestays()); }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) localStorage.setItem(STORAGE_KEY, JSON.stringify({ homestays, bookings, reviews }));
  }, [homestays, bookings, reviews, isLoaded]);

  const addHomestay = (data: Omit<Homestay, 'id' | 'createdAt' | 'updatedAt' | 'reviews' | 'rating' | 'reviewCount'>): Homestay => {
    const newH: Homestay = { ...data, id: generateId(), reviews: [], rating: 0, reviewCount: 0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    setHomestays(prev => [newH, ...prev]);
    return newH;
  };

  const updateHomestay = (id: string, data: Partial<Homestay>) => {
    setHomestays(prev => prev.map(h => h.id === id ? { ...h, ...data, updatedAt: new Date().toISOString() } : h));
  };

  const deleteHomestay = (id: string) => setHomestays(prev => prev.filter(h => h.id !== id));
  const getHomestay = (id: string) => homestays.find(h => h.id === id);

  const addBooking = (data: Omit<Booking, 'id' | 'createdAt'>): Booking => {
    const newB: Booking = { ...data, id: `BK-${Date.now()}`, createdAt: new Date().toISOString() };
    setBookings(prev => [newB, ...prev]);
    return newB;
  };

  const updateBooking = (id: string, data: Partial<Booking>) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, ...data } : b));
  };

  const cancelBooking = (id: string) => updateBooking(id, { status: 'cancelled' });
  const getBookingsByUser = (userId: string) => bookings.filter(b => b.userId === userId);

  const addReview = (data: Omit<Review, 'id' | 'createdAt'>): Review => {
    const newR: Review = { ...data, id: generateId(), createdAt: new Date().toISOString() };
    setReviews(prev => {
      const updated = [...prev, newR];
      const homestayReviews = updated.filter(r => r.homestayId === data.homestayId);
      const avgRating = homestayReviews.reduce((sum, r) => sum + r.rating, 0) / homestayReviews.length;
      updateHomestay(data.homestayId, { rating: Math.round(avgRating * 10) / 10, reviewCount: homestayReviews.length });
      return updated;
    });
    return newR;
  };

  const getReviewsByHomestay = (homestayId: string) => reviews.filter(r => r.homestayId === homestayId && r.status === 'approved');

  const getStats = (): AdminStats => {
    const completedBookings = bookings.filter(b => b.status === 'completed' || b.status === 'confirmed');
    return {
      totalBookings: bookings.length,
      totalRevenue: completedBookings.reduce((sum, b) => sum + (b.pricing?.grandTotal || 0), 0),
      totalUsers: new Set(bookings.map(b => b.userId)).size,
      totalHomestays: homestays.length,
      pendingBookings: bookings.filter(b => b.status === 'pending').length,
      pendingReviews: reviews.filter(r => r.status === 'pending').length,
    };
  };

  return (
    <DataContext.Provider value={{ homestays, addHomestay, updateHomestay, deleteHomestay, getHomestay, bookings, addBooking, updateBooking, cancelBooking, getBookingsByUser, reviews, addReview, getReviewsByHomestay, getStats }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within DataProvider');
  return context;
}
