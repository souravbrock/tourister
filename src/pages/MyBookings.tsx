import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users, X, AlertCircle, Home, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { getHomestayById } from '@/data/homestays';
import { useBookings } from '@/contexts/BookingContext';
import { useToast } from '@/hooks/useToast';

export default function MyBookings() {
  const { getUpcomingBookings, getPastBookings, cancelBooking } = useBookings();
  const { toast } = useToast();
  const [cancelDialogBookingId, setCancelDialogBookingId] = useState<string | null>(null);
  const [isCancelling, setIsCancelling] = useState(false);

  const upcomingBookings = getUpcomingBookings();
  const pastBookings = getPastBookings();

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
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <Badge className="bg-green-100 text-green-800">Confirmed</Badge>;
      case 'cancelled':
        return <Badge variant="destructive">Cancelled</Badge>;
      case 'completed':
        return <Badge variant="secondary">Completed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const handleCancelBooking = async () => {
    if (!cancelDialogBookingId) return;
    
    setIsCancelling(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    cancelBooking(cancelDialogBookingId);
    setCancelDialogBookingId(null);
    setIsCancelling(false);
    
    toast({
      title: 'Booking Cancelled',
      description: 'Your booking has been cancelled successfully.',
    });
  };

  const BookingCard = ({ bookingId }: { bookingId: string }) => {
    const booking = [...upcomingBookings, ...pastBookings, ...getUpcomingBookings(), ...getPastBookings()].find(b => b.id === bookingId);
    if (!booking) return null;
    
    const homestay = getHomestayById(booking.homestayId);
    if (!homestay) return null;

    const isUpcoming = new Date(booking.dates.checkIn) >= new Date();
    const canCancel = isUpcoming && booking.status === 'confirmed';

    return (
      <Card className="overflow-hidden">
        <div className="flex flex-col md:flex-row">
          {/* Image */}
          <div className="md:w-64 h-48 md:h-auto flex-shrink-0">
            <img
              src={homestay.images[0]}
              alt={homestay.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="flex-1 p-6">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  {getStatusBadge(booking.status)}
                  <span className="text-xs text-muted-foreground">#{booking.id}</span>
                </div>
                <h3 className="text-lg font-semibold mb-1">{homestay.name}</h3>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {homestay.location.village}, {homestay.location.district}
                </p>
              </div>
              
              <div className="text-right">
                <p className="text-lg font-bold text-primary">
                  {formatPrice(booking.pricing.total)}
                </p>
                <p className="text-xs text-muted-foreground">
                  {booking.pricing.nights} night{booking.pricing.nights !== 1 ? 's' : ''}
                </p>
              </div>
            </div>

            {/* Details */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Check-in</p>
                  <p className="text-sm font-medium">{formatDate(booking.dates.checkIn)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Check-out</p>
                  <p className="text-sm font-medium">{formatDate(booking.dates.checkOut)}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-4">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">
                {booking.guests.adults} adults
                {booking.guests.children > 0 && `, ${booking.guests.children} children`}
              </span>
            </div>

            {/* Guest Info */}
            <div className="text-sm mb-4 pb-4 border-b">
              <p className="font-medium">{booking.guestInfo.name}</p>
              <p className="text-muted-foreground">{booking.guestInfo.email}</p>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <Button asChild variant="outline" size="sm">
                <Link to={`/homestay/${homestay.id}`}>
                  View Property
                </Link>
              </Button>
              
              {canCancel && (
                <Dialog open={cancelDialogBookingId === booking.id} onOpenChange={(open) => setCancelDialogBookingId(open ? booking.id : null)}>
                  <DialogTrigger asChild>
                    <Button variant="destructive" size="sm">
                      Cancel Booking
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Cancel Booking</DialogTitle>
                      <DialogDescription>
                        Are you sure you want to cancel this booking? This action cannot be undone.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="py-4">
                      <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                        <img
                          src={homestay.images[0]}
                          alt={homestay.name}
                          className="w-16 h-16 rounded object-cover"
                        />
                        <div>
                          <p className="font-medium">{homestay.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {formatDate(booking.dates.checkIn)} - {formatDate(booking.dates.checkOut)}
                          </p>
                        </div>
                      </div>
                      <Alert className="mt-4">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Cancellation Policy</AlertTitle>
                        <AlertDescription>
                          Free cancellation up to 7 days before check-in. 
                          After that, you may receive a partial refund minus service fees.
                        </AlertDescription>
                      </Alert>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setCancelDialogBookingId(null)}>
                        Keep Booking
                      </Button>
                      <Button variant="destructive" onClick={handleCancelBooking} disabled={isCancelling}>
                        {isCancelling ? 'Cancelling...' : 'Yes, Cancel'}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              )}
            </div>
          </div>
        </div>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Home className="h-5 w-5 text-primary" />
            <span className="font-bold text-lg hidden sm:inline">Himalayan Homestays</span>
          </Link>
          <Button asChild>
            <Link to="/homestays">Book a Stay</Link>
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ fontFamily: 'DM Serif Display, Georgia, serif' }}>
            My Bookings
          </h1>
          <p className="text-muted-foreground">
            Manage your homestay reservations
          </p>
        </div>

        {/* Bookings Tabs */}
        <Tabs defaultValue="upcoming" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="upcoming" className="gap-2">
              Upcoming
              {upcomingBookings.length > 0 && (
                <Badge variant="secondary" className="ml-1">
                  {upcomingBookings.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="past" className="gap-2">
              Past
              {pastBookings.length > 0 && (
                <Badge variant="secondary" className="ml-1">
                  {pastBookings.length}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming">
            {upcomingBookings.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                  <Calendar className="h-12 w-12 text-muted-foreground" />
                </div>
                <h2 className="text-xl font-semibold mb-2">No upcoming trips</h2>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  You don't have any upcoming bookings. Start planning your mountain getaway!
                </p>
                <Button asChild size="lg">
                  <Link to="/homestays">
                    Explore Homestays
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                {upcomingBookings.map(booking => (
                  <BookingCard key={booking.id} bookingId={booking.id} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="past">
            {pastBookings.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                  <Calendar className="h-12 w-12 text-muted-foreground" />
                </div>
                <h2 className="text-xl font-semibold mb-2">No past trips yet</h2>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Once you complete a stay, it will appear here. Start exploring to create your first memory!
                </p>
                <Button asChild size="lg">
                  <Link to="/homestays">
                    Explore Homestays
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                {pastBookings.map(booking => (
                  <BookingCard key={booking.id} bookingId={booking.id} />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
