import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, Star, MapPin, Users, Wifi, Car, Coffee, Flame, Mountain, 
  Flower2, Waves, Coffee as CoffeeIcon, Tv, Droplets, PawPrint, 
  Clock, Shield, Calendar, ChevronLeft, ChevronRight, X, Home, 
  Utensils, Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookingCard } from '@/components/BookingCard';
import { getHomestayById } from '@/data/homestays';
import { useBookings } from '@/contexts/BookingContext';
import { cn } from '@/lib/utils';

const amenityIcons: Record<string, React.ReactNode> = {
  'wifi': <Wifi className="h-5 w-5" />,
  'parking': <Car className="h-5 w-5" />,
  'meals': <Utensils className="h-5 w-5" />,
  'breakfast': <Coffee className="h-5 w-5" />,
  'fireplace': <Flame className="h-5 w-5" />,
  'mountain-view': <Mountain className="h-5 w-5" />,
  'garden': <Flower2 className="h-5 w-5" />,
  'lake-view': <Waves className="h-5 w-5" />,
  'bonfire': <Flame className="h-5 w-5" />,
  'ac': <CoffeeIcon className="h-5 w-5" />,
  'tv': <Tv className="h-5 w-5" />,
  'hot-water': <Droplets className="h-5 w-5" />,
  'pet-friendly': <PawPrint className="h-5 w-5" />,
};

export default function HomestayDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getBookedDates } = useBookings();
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showLightbox, setShowLightbox] = useState(false);

  const homestay = id ? getHomestayById(id) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!homestay) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Home className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Homestay Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The homestay you're looking for doesn't exist or has been removed.
          </p>
          <Button asChild>
            <Link to="/homestays">Browse Homestays</Link>
          </Button>
        </div>
      </div>
    );
  }

  const bookedDates = getBookedDates(homestay.id);

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === homestay.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? homestay.images.length - 1 : prev - 1
    );
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/homestays">
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back
            </Link>
          </Button>
          <span className="font-bold text-lg hidden sm:inline" style={{ fontFamily: 'DM Serif Display, Georgia, serif' }}>
            Himalayan Homestays
          </span>
          <Button variant="outline" size="sm" asChild>
            <Link to="/bookings">My Bookings</Link>
          </Button>
        </div>
      </header>

      {/* Image Gallery */}
      <div className="relative">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-1 h-[300px] md:h-[500px]">
          {/* Main Image */}
          <div 
            className="md:col-span-2 md:row-span-2 cursor-pointer overflow-hidden"
            onClick={() => setShowLightbox(true)}
          >
            <img
              src={homestay.images[0]}
              alt={homestay.name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          
          {/* Side Images */}
          {homestay.images.slice(1, 5).map((image, index) => (
            <div 
              key={index}
              className="hidden md:block cursor-pointer overflow-hidden"
              onClick={() => {
                setCurrentImageIndex(index + 1);
                setShowLightbox(true);
              }}
            >
              <img
                src={image}
                alt={`${homestay.name} ${index + 2}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>

        {/* Mobile Navigation */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 md:hidden">
          <Button
            variant="secondary"
            size="icon"
            className="h-8 w-8 rounded-full bg-white/80 backdrop-blur-sm"
            onClick={prevImage}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm font-medium bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full">
            {currentImageIndex + 1} / {homestay.images.length}
          </span>
          <Button
            variant="secondary"
            size="icon"
            className="h-8 w-8 rounded-full bg-white/80 backdrop-blur-sm"
            onClick={nextImage}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Image Counter */}
        <Badge className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-foreground">
          +{homestay.images.length} photos
        </Badge>
      </div>

      {/* Lightbox */}
      {showLightbox && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-white hover:bg-white/20"
            onClick={() => setShowLightbox(false)}
          >
            <X className="h-6 w-6" />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
            onClick={prevImage}
          >
            <ChevronLeft className="h-8 w-8" />
          </Button>
          
          <img
            src={homestay.images[currentImageIndex]}
            alt={`${homestay.name} ${currentImageIndex + 1}`}
            className="max-w-[90vw] max-h-[90vh] object-contain"
          />
          
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
            onClick={nextImage}
          >
            <ChevronRight className="h-8 w-8" />
          </Button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {homestay.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={cn(
                  'w-2 h-2 rounded-full transition-colors',
                  index === currentImageIndex ? 'bg-white' : 'bg-white/40'
                )}
              />
            ))}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header Info */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary">
                  {homestay.location.region === 'darjeeling' ? 'Darjeeling' : 'Sikkim'}
                </Badge>
                {homestay.rating >= 4.8 && (
                  <Badge className="bg-amber-100 text-amber-800">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400 mr-1" />
                    Top Rated
                  </Badge>
                )}
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold mb-3" style={{ fontFamily: 'DM Serif Display, Georgia, serif' }}>
                {homestay.name}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span>{homestay.location.village}, {homestay.location.district}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="font-medium text-foreground">{homestay.rating}</span>
                  <span>({homestay.reviewCount} reviews)</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>Up to {homestay.capacity.guests} guests</span>
                </div>
              </div>
            </div>

            {/* Host Info */}
            <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-xl">
              <img
                src={homestay.host.image}
                alt={homestay.host.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="flex-1">
                <p className="font-semibold">Hosted by {homestay.host.name}</p>
                <p className="text-sm text-muted-foreground">
                  Responds {homestay.host.responseTime}
                </p>
              </div>
              <Badge variant="outline" className="hidden sm:inline-flex items-center gap-1">
                <Shield className="h-3 w-3" />
                Verified Host
              </Badge>
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-muted/30 rounded-xl">
                <p className="text-2xl font-bold">{homestay.capacity.bedrooms}</p>
                <p className="text-sm text-muted-foreground">Bedrooms</p>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-xl">
                <p className="text-2xl font-bold">{homestay.capacity.beds}</p>
                <p className="text-sm text-muted-foreground">Beds</p>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-xl">
                <p className="text-2xl font-bold">{homestay.capacity.bathrooms}</p>
                <p className="text-sm text-muted-foreground">Bathrooms</p>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-xl">
                <p className="text-2xl font-bold">{homestay.capacity.guests}</p>
                <p className="text-sm text-muted-foreground">Guests</p>
              </div>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="about" className="w-full">
              <TabsList className="w-full justify-start">
                <TabsTrigger value="about">About</TabsTrigger>
                <TabsTrigger value="amenities">Amenities</TabsTrigger>
                <TabsTrigger value="rules">House Rules</TabsTrigger>
              </TabsList>
              
              <TabsContent value="about" className="mt-6 space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-3">About this place</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {homestay.description}
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">What this place offers</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {homestay.highlights.map((highlight, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Check className="h-5 w-5 text-primary flex-shrink-0" />
                        <span className="text-sm">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="amenities" className="mt-6">
                <h3 className="text-xl font-semibold mb-4">Amenities</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {homestay.amenities.map((amenity) => (
                    <div key={amenity} className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                      <div className="text-primary">
                        {amenityIcons[amenity] || <Check className="h-5 w-5" />}
                      </div>
                      <span className="text-sm font-medium capitalize">
                        {amenity.replace(/-/g, ' ')}
                      </span>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="rules" className="mt-6 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-4 bg-muted/30 rounded-lg">
                    <Clock className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Check-in</p>
                      <p className="font-medium">{homestay.rules.checkIn}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-muted/30 rounded-lg">
                    <Clock className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Check-out</p>
                      <p className="font-medium">{homestay.rules.checkOut}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    {homestay.rules.petsAllowed ? (
                      <>
                        <PawPrint className="h-5 w-5 text-green-600" />
                        <span>Pets allowed</span>
                      </>
                    ) : (
                      <>
                        <PawPrint className="h-5 w-5 text-muted-foreground" />
                        <span className="text-muted-foreground">No pets</span>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    {homestay.rules.smokingAllowed ? (
                      <>
                        <Flame className="h-5 w-5 text-green-600" />
                        <span>Smoking allowed</span>
                      </>
                    ) : (
                      <>
                        <Flame className="h-5 w-5 text-muted-foreground" />
                        <span className="text-muted-foreground">No smoking</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <h4 className="font-semibold mb-2">Cancellation Policy</h4>
                  <p className="text-sm text-muted-foreground">
                    Free cancellation up to 7 days before check-in. After that, cancel before check-in 
                    and get a 50% refund, minus the service fee.
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <BookingCard homestay={homestay} />
          </div>
        </div>

        {/* Availability Info */}
        {bookedDates.length > 0 && (
          <Card className="mt-8">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="h-6 w-6 text-primary" />
                <h3 className="text-lg font-semibold">Availability</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                This property has {bookedDates.length} days booked in the upcoming period.
                Use the calendar on the booking card to see available dates.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
