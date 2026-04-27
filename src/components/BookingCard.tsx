import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Users, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AvailabilityCalendar } from './AvailabilityCalendar';
import { cn } from '@/lib/utils';
import type { Homestay, GuestCount } from '@/types/homestay';

interface BookingCardProps {
  homestay: Homestay;
  className?: string;
}

export function BookingCard({ homestay, className }: BookingCardProps) {
  const navigate = useNavigate();
  const [checkIn, setCheckIn] = useState<string>('');
  const [checkOut, setCheckOut] = useState<string>('');
  const [guests, setGuests] = useState<GuestCount>({ adults: 1, children: 0, infants: 0 });
  const [showCalendar, setShowCalendar] = useState(false);
  const [showGuests, setShowGuests] = useState(false);

  const totalGuests = guests.adults + guests.children;

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  };

  const nights = calculateNights();
  const subtotal = homestay.pricing.basePrice * nights;
  const cleaningFee = homestay.pricing.cleaningFee;
  const total = subtotal + cleaningFee;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleBooking = () => {
    if (!checkIn || !checkOut) {
      setShowCalendar(true);
      return;
    }

    // Store booking details in sessionStorage for the confirmation page
    sessionStorage.setItem('pendingBooking', JSON.stringify({
      homestayId: homestay.id,
      dates: { checkIn, checkOut },
      guests,
    }));

    navigate(`/homestay/${homestay.id}/book`);
  };

  const canBook = checkIn && checkOut && nights > 0 && totalGuests <= homestay.capacity.guests;

  return (
    <div className={cn('bg-white rounded-xl border shadow-lg sticky top-6', className)}>
      <div className="p-6">
        {/* Price Header */}
        <div className="flex items-baseline gap-2 mb-6">
          <span className="text-2xl font-bold text-primary price-display">
            {formatPrice(homestay.pricing.basePrice)}
          </span>
          <span className="text-muted-foreground">/ night</span>
        </div>

        {/* Date Selection */}
        <div className="border rounded-lg overflow-hidden mb-4">
          <button
            onClick={() => {
              setShowCalendar(!showCalendar);
              setShowGuests(false);
            }}
            className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
          >
            <div className="text-left">
              <p className="text-xs font-medium text-muted-foreground mb-0.5">Check-in</p>
              <p className="text-sm font-medium">
                {checkIn ? formatDate(checkIn) : 'Add date'}
              </p>
            </div>
            <Calendar className="h-5 w-5 text-muted-foreground" />
          </button>
          <div className="border-t" />
          <button
            onClick={() => {
              setShowCalendar(!showCalendar);
              setShowGuests(false);
            }}
            className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
          >
            <div className="text-left">
              <p className="text-xs font-medium text-muted-foreground mb-0.5">Check-out</p>
              <p className="text-sm font-medium">
                {checkOut ? formatDate(checkOut) : 'Add date'}
              </p>
            </div>
            <Calendar className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>

        {/* Calendar Dropdown */}
        {showCalendar && (
          <div className="mb-4">
            <AvailabilityCalendar
              homestayId={homestay.id}
              selectedCheckIn={checkIn}
              selectedCheckOut={checkOut}
              onSelectCheckIn={setCheckIn}
              onSelectCheckOut={setCheckOut}
            />
          </div>
        )}

        {/* Guest Selection */}
        <div className="border rounded-lg overflow-hidden mb-6">
          <button
            onClick={() => {
              setShowGuests(!showGuests);
              setShowCalendar(false);
            }}
            className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
          >
            <div className="text-left">
              <p className="text-xs font-medium text-muted-foreground mb-0.5">Guests</p>
              <p className="text-sm font-medium">
                {totalGuests} guest{totalGuests !== 1 ? 's' : ''}
                {guests.children > 0 && `, ${guests.children} children`}
              </p>
            </div>
            <Users className="h-5 w-5 text-muted-foreground" />
          </button>

          {showGuests && (
            <div className="p-4 border-t space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Adults</p>
                  <p className="text-xs text-muted-foreground">Ages 13+</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setGuests(prev => ({ ...prev, adults: Math.max(1, prev.adults - 1) }))}
                    disabled={guests.adults <= 1}
                    className="h-8 w-8 rounded-full border flex items-center justify-center disabled:opacity-30 hover:bg-accent transition-colors"
                  >
                    -
                  </button>
                  <span className="w-6 text-center font-medium">{guests.adults}</span>
                  <button
                    onClick={() => setGuests(prev => ({ ...prev, adults: Math.min(homestay.capacity.guests, prev.adults + 1) }))}
                    disabled={totalGuests >= homestay.capacity.guests}
                    className="h-8 w-8 rounded-full border flex items-center justify-center disabled:opacity-30 hover:bg-accent transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Children</p>
                  <p className="text-xs text-muted-foreground">Ages 2-12</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setGuests(prev => ({ ...prev, children: Math.max(0, prev.children - 1) }))}
                    disabled={guests.children <= 0}
                    className="h-8 w-8 rounded-full border flex items-center justify-center disabled:opacity-30 hover:bg-accent transition-colors"
                  >
                    -
                  </button>
                  <span className="w-6 text-center font-medium">{guests.children}</span>
                  <button
                    onClick={() => setGuests(prev => ({ 
                      ...prev, 
                      children: Math.min(homestay.capacity.guests - prev.adults, prev.children + 1) 
                    }))}
                    disabled={totalGuests >= homestay.capacity.guests}
                    className="h-8 w-8 rounded-full border flex items-center justify-center disabled:opacity-30 hover:bg-accent transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {totalGuests > homestay.capacity.guests && (
                <p className="text-sm text-destructive">
                  Maximum {homestay.capacity.guests} guests allowed
                </p>
              )}
            </div>
          )}
        </div>

        {/* Book Button */}
        <Button
          onClick={handleBooking}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-lg"
          disabled={!canBook}
        >
          {!checkIn || !checkOut ? 'Select dates to book' : `Reserve`}
          {canBook && <ChevronRight className="h-5 w-5 ml-1" />}
        </Button>

        {/* Pricing Breakdown */}
        {nights > 0 && (
          <div className="mt-4 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground underline">
                {formatPrice(homestay.pricing.basePrice)} x {nights} night{nights !== 1 ? 's' : ''}
              </span>
              <span className="font-medium">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground underline">Cleaning fee</span>
              <span className="font-medium">{formatPrice(cleaningFee)}</span>
            </div>
            <div className="border-t pt-3 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span className="text-primary price-display">{formatPrice(total)}</span>
            </div>
          </div>
        )}

        {/* No charges yet */}
        <p className="text-xs text-center text-muted-foreground mt-4">
          You won't be charged yet
        </p>
      </div>
    </div>
  );
}
