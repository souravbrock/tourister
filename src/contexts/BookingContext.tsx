import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { Booking, BookingDates, GuestCount, GuestInfo, BookingPricing } from '@/types/homestay';
import { getHomestayById } from '@/data/homestays';

interface BookingState {
  bookings: Booking[];
  loading: boolean;
  error: string | null;
}

type BookingAction =
  | { type: 'SET_BOOKINGS'; payload: Booking[] }
  | { type: 'ADD_BOOKING'; payload: Booking }
  | { type: 'UPDATE_BOOKING'; payload: Booking }
  | { type: 'CANCEL_BOOKING'; payload: string }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null };

interface BookingContextValue extends BookingState {
  createBooking: (
    homestayId: string,
    dates: BookingDates,
    guests: GuestCount,
    guestInfo: GuestInfo
  ) => Booking | null;
  cancelBooking: (bookingId: string) => void;
  getBookingsByHomestay: (homestayId: string) => Booking[];
  getUpcomingBookings: () => Booking[];
  getPastBookings: () => Booking[];
  isDateBooked: (homestayId: string, date: string) => boolean;
  getBookedDates: (homestayId: string) => string[];
}

const BookingContext = createContext<BookingContextValue | undefined>(undefined);

const STORAGE_KEY = 'himalayan-homestay:bookings';

function generateBookingId(): string {
  return `BK-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
}

function calculatePricing(homestayId: string, dates: BookingDates): BookingPricing | null {
  const homestay = getHomestayById(homestayId);
  if (!homestay) return null;

  const checkIn = new Date(dates.checkIn);
  const checkOut = new Date(dates.checkOut);
  const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));

  const subtotal = homestay.pricing.basePrice * nights;
  const total = subtotal + homestay.pricing.cleaningFee;

  return {
    nights,
    pricePerNight: homestay.pricing.basePrice,
    subtotal,
    cleaningFee: homestay.pricing.cleaningFee,
    total,
  };
}

function bookingReducer(state: BookingState, action: BookingAction): BookingState {
  switch (action.type) {
    case 'SET_BOOKINGS':
      return { ...state, bookings: action.payload, loading: false };
    case 'ADD_BOOKING':
      return { ...state, bookings: [...state.bookings, action.payload] };
    case 'UPDATE_BOOKING':
      return {
        ...state,
        bookings: state.bookings.map(b =>
          b.id === action.payload.id ? action.payload : b
        ),
      };
    case 'CANCEL_BOOKING':
      return {
        ...state,
        bookings: state.bookings.map(b =>
          b.id === action.payload ? { ...b, status: 'cancelled' as const } : b
        ),
      };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    default:
      return state;
  }
}

function loadBookingsFromStorage(): Booking[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Failed to load bookings from storage:', error);
  }
  return [];
}

function saveBookingsToStorage(bookings: Booking[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch (error) {
    console.error('Failed to save bookings to storage:', error);
  }
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(bookingReducer, {
    bookings: [],
    loading: true,
    error: null,
  });

  // Load bookings from localStorage on mount
  useEffect(() => {
    const bookings = loadBookingsFromStorage();
    dispatch({ type: 'SET_BOOKINGS', payload: bookings });
  }, []);

  // Save bookings to localStorage whenever they change
  useEffect(() => {
    if (!state.loading) {
      saveBookingsToStorage(state.bookings);
    }
  }, [state.bookings, state.loading]);

  const createBooking = (
    homestayId: string,
    dates: BookingDates,
    guests: GuestCount,
    guestInfo: GuestInfo
  ): Booking | null => {
    const pricing = calculatePricing(homestayId, dates);
    if (!pricing) return null;

    const booking: Booking = {
      id: generateBookingId(),
      homestayId,
      guestInfo,
      dates,
      guests,
      pricing,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    dispatch({ type: 'ADD_BOOKING', payload: booking });
    return booking;
  };

  const cancelBooking = (bookingId: string) => {
    dispatch({ type: 'CANCEL_BOOKING', payload: bookingId });
  };

  const getBookingsByHomestay = (homestayId: string): Booking[] => {
    return state.bookings.filter(
      b => b.homestayId === homestayId && b.status !== 'cancelled'
    );
  };

  const getUpcomingBookings = (): Booking[] => {
    const today = new Date().toISOString().split('T')[0];
    return state.bookings
      .filter(b => b.dates.checkOut >= today && b.status !== 'cancelled')
      .sort((a, b) => new Date(a.dates.checkIn).getTime() - new Date(b.dates.checkIn).getTime());
  };

  const getPastBookings = (): Booking[] => {
    const today = new Date().toISOString().split('T')[0];
    return state.bookings
      .filter(b => b.dates.checkOut < today || b.status === 'completed')
      .sort((a, b) => new Date(b.dates.checkIn).getTime() - new Date(a.dates.checkIn).getTime());
  };

  const isDateBooked = (homestayId: string, date: string): boolean => {
    const bookings = getBookingsByHomestay(homestayId);
    return bookings.some(booking => {
      const checkIn = new Date(booking.dates.checkIn);
      const checkOut = new Date(booking.dates.checkOut);
      const current = new Date(date);
      return current >= checkIn && current < checkOut;
    });
  };

  const getBookedDates = (homestayId: string): string[] => {
    const bookings = getBookingsByHomestay(homestayId);
    const dates: string[] = [];
    
    bookings.forEach(booking => {
      const checkIn = new Date(booking.dates.checkIn);
      const checkOut = new Date(booking.dates.checkOut);
      const current = new Date(checkIn);
      
      while (current < checkOut) {
        dates.push(current.toISOString().split('T')[0]);
        current.setDate(current.getDate() + 1);
      }
    });
    
    return dates;
  };

  return (
    <BookingContext.Provider
      value={{
        ...state,
        createBooking,
        cancelBooking,
        getBookingsByHomestay,
        getUpcomingBookings,
        getPastBookings,
        isDateBooked,
        getBookedDates,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBookings() {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBookings must be used within a BookingProvider');
  }
  return context;
}
