import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Check, Calendar, MapPin, Users, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { getHomestayById } from '@/data/homestays';
import { useBookings } from '@/contexts/BookingContext';
import { cn } from '@/lib/utils';

export default function BookingConfirmation() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { createBooking, bookings } = useBookings();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingId, setBookingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialRequests: '',
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Get pending booking from sessionStorage
  const pendingBooking = typeof window !== 'undefined' 
    ? JSON.parse(sessionStorage.getItem('pendingBooking') || 'null')
    : null;

  const homestay = id ? getHomestayById(id) : undefined;
  const confirmedBooking = bookingId ? bookings.find(b => b.id === bookingId) : undefined;

  useEffect(() => {
    if (!pendingBooking || !homestay) {
      navigate('/homestays');
    }
  }, [pendingBooking, homestay, navigate]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[+]?[\d\s-]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Invalid phone number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm() || !pendingBooking || !homestay) return;

    setIsSubmitting(true);

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const booking = createBooking(
      pendingBooking.homestayId,
      pendingBooking.dates,
      pendingBooking.guests,
      {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        specialRequests: formData.specialRequests || undefined,
      }
    );

    if (booking) {
      setBookingId(booking.id);
      setIsSuccess(true);
      sessionStorage.removeItem('pendingBooking');
    }

    setIsSubmitting(false);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { 
      weekday: 'short',
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (isSuccess && confirmedBooking && homestay) {
    return (
      <div className="min-h-screen bg-background py-12">
        <div className="container mx-auto px-4 max-w-2xl">
          {/* Success Animation */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
              <Check className="h-10 w-10 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold mb-2" style={{ fontFamily: 'DM Serif Display, Georgia, serif' }}>
              Booking Confirmed!
            </h1>
            <p className="text-muted-foreground">
              Your mountain adventure awaits. Confirmation details have been sent to your email.
            </p>
          </div>

          {/* Booking Summary Card */}
          <Card className="mb-6">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Booking #{confirmedBooking.id}</CardTitle>
                <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                  Confirmed
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Property Image & Name */}
              <div className="flex gap-4">
                <img
                  src={homestay.images[0]}
                  alt={homestay.name}
                  className="w-24 h-24 rounded-lg object-cover"
                />
                <div>
                  <h3 className="font-semibold">{homestay.name}</h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {homestay.location.village}, {homestay.location.district}
                  </p>
                </div>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                <div>
                  <p className="text-sm text-muted-foreground">Check-in</p>
                  <p className="font-medium">{formatDate(confirmedBooking.dates.checkIn)}</p>
                  <p className="text-sm text-muted-foreground">After {homestay.rules.checkIn}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Check-out</p>
                  <p className="font-medium">{formatDate(confirmedBooking.dates.checkOut)}</p>
                  <p className="text-sm text-muted-foreground">Before {homestay.rules.checkOut}</p>
                </div>
              </div>

              {/* Guests */}
              <div className="pt-4 border-t">
                <p className="text-sm text-muted-foreground">Guests</p>
                <p className="font-medium flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  {confirmedBooking.guests.adults} adults
                  {confirmedBooking.guests.children > 0 && `, ${confirmedBooking.guests.children} children`}
                  {confirmedBooking.guests.infants > 0 && `, ${confirmedBooking.guests.infants} infants`}
                </p>
              </div>

              {/* Price */}
              <div className="pt-4 border-t space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {formatPrice(confirmedBooking.pricing.pricePerNight)} x {confirmedBooking.pricing.nights} nights
                  </span>
                  <span>{formatPrice(confirmedBooking.pricing.subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Cleaning fee</span>
                  <span>{formatPrice(confirmedBooking.pricing.cleaningFee)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t">
                  <span>Total</span>
                  <span className="text-primary">{formatPrice(confirmedBooking.pricing.total)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Guest Info */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-lg">Guest Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="font-medium">{confirmedBooking.guestInfo.name}</p>
                <p className="text-sm text-muted-foreground">{confirmedBooking.guestInfo.email}</p>
                <p className="text-sm text-muted-foreground">{confirmedBooking.guestInfo.phone}</p>
                {confirmedBooking.guestInfo.specialRequests && (
                  <div className="mt-3 pt-3 border-t">
                    <p className="text-sm text-muted-foreground">Special Requests:</p>
                    <p className="text-sm">{confirmedBooking.guestInfo.specialRequests}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild className="flex-1 bg-primary hover:bg-primary/90">
              <Link to="/bookings">View My Bookings</Link>
            </Button>
            <Button asChild variant="outline" className="flex-1">
              <Link to="/homestays">Explore More</Link>
            </Button>
          </div>

          {/* What's Next */}
          <Card className="mt-6 bg-muted/50">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-3">What's Next?</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5" />
                  Confirmation email sent to {confirmedBooking.guestInfo.email}
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5" />
                  Host {homestay.host.name} will contact you soon
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5" />
                  Save your booking ID for reference: {confirmedBooking.id}
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (!pendingBooking || !homestay) {
    return null;
  }

  const nights = Math.ceil(
    (new Date(pendingBooking.dates.checkOut).getTime() - new Date(pendingBooking.dates.checkIn).getTime()) 
    / (1000 * 60 * 60 * 24)
  );
  const subtotal = homestay.pricing.basePrice * nights;
  const total = subtotal + homestay.pricing.cleaningFee;

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ fontFamily: 'DM Serif Display, Georgia, serif' }}>
            Complete Your Booking
          </h1>
          <p className="text-muted-foreground">
            You're just a few steps away from your mountain retreat.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit}>
              <Card>
                <CardHeader>
                  <CardTitle>Guest Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={cn(errors.name && 'border-destructive')}
                    />
                    {errors.name && (
                      <p className="text-sm text-destructive">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={cn(errors.email && 'border-destructive')}
                    />
                    {errors.email && (
                      <p className="text-sm text-destructive">{errors.email}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={cn(errors.phone && 'border-destructive')}
                    />
                    {errors.phone && (
                      <p className="text-sm text-destructive">{errors.phone}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="requests">Special Requests (Optional)</Label>
                    <Textarea
                      id="requests"
                      placeholder="Any special requirements or preferences..."
                      value={formData.specialRequests}
                      onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Terms */}
              <Alert className="mt-6">
                <AlertDescription className="text-sm">
                  By clicking "Confirm Booking", you agree to our Terms of Service and 
                  acknowledge our Privacy Policy. Your booking is subject to the host's 
                  confirmation.
                </AlertDescription>
              </Alert>

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                className="w-full mt-6 bg-primary hover:bg-primary/90"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>Confirm Booking - {formatPrice(total)}</>
                )}
              </Button>
            </form>
          </div>

          {/* Booking Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg">Your Trip</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Property */}
                <div className="flex gap-3">
                  <img
                    src={homestay.images[0]}
                    alt={homestay.name}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div>
                    <h4 className="font-medium text-sm line-clamp-2">{homestay.name}</h4>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                      <MapPin className="h-3 w-3" />
                      {homestay.location.village}
                    </p>
                  </div>
                </div>

                {/* Dates */}
                <div className="pt-4 border-t space-y-3">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">
                        {formatDate(pendingBooking.dates.checkIn)}
                      </p>
                      <p className="text-xs text-muted-foreground">to</p>
                      <p className="text-sm font-medium">
                        {formatDate(pendingBooking.dates.checkOut)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">
                        {pendingBooking.guests.adults} adults
                        {pendingBooking.guests.children > 0 && `, ${pendingBooking.guests.children} children`}
                      </p>
                      <p className="text-xs text-muted-foreground">{nights} night{nights !== 1 ? 's' : ''}</p>
                    </div>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="pt-4 border-t space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {formatPrice(homestay.pricing.basePrice)} x {nights} night{nights !== 1 ? 's' : ''}
                    </span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Cleaning fee</span>
                    <span>{formatPrice(homestay.pricing.cleaningFee)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg pt-2 border-t">
                    <span>Total</span>
                    <span className="text-primary">{formatPrice(total)}</span>
                  </div>
                </div>

                {/* Host Info */}
                <div className="pt-4 border-t">
                  <div className="flex items-center gap-3">
                    <img
                      src={homestay.host.image}
                      alt={homestay.host.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-medium">Hosted by {homestay.host.name}</p>
                      <p className="text-xs text-muted-foreground">Responds {homestay.host.responseTime}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
