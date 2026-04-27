import { Link } from 'react-router-dom';
import { Mountain, Shield, Wallet, Heart, Star, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SearchBar } from '@/components/SearchBar';
import { HomestayCard } from '@/components/HomestayCard';
import { homestays } from '@/data/homestays';
import { useBookings } from '@/contexts/BookingContext';

export default function Index() {
  const { bookings } = useBookings();
  
  // Get featured homestays (top rated with good reviews)
  const featuredHomestays = homestays
    .filter(h => h.rating >= 4.7)
    .slice(0, 6);

  const darjeelingCount = homestays.filter(h => h.location.region === 'darjeeling').length;
  const sikkimCount = homestays.filter(h => h.location.region === 'sikkim').length;

  const testimonials = [
    {
      name: 'Priya Sharma',
      location: 'Mumbai',
      text: 'The Misty Pines Tea Estate was absolutely magical. Waking up to the smell of fresh tea and watching the sunrise over Kanchenjunga was a dream come true.',
      rating: 5,
      homestay: 'Misty Pines Tea Estate Homestay',
    },
    {
      name: 'Rahul Mehta',
      location: 'Bangalore',
      text: 'Our family stay at Pelling Forest Haven was incredible. The guided nature walks and bird watching were highlights. Kids loved every moment!',
      rating: 5,
      homestay: 'Pelling Forest Haven',
    },
    {
      name: 'Anita Desai',
      location: 'Delhi',
      text: 'The hosts at Gangtok Mountain View Villa made us feel like family. The local recommendations and warm hospitality exceeded all expectations.',
      rating: 5,
      homestay: 'Gangtok Mountain View Villa',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Mountain className="h-8 w-8 text-primary" />
            <span className="font-bold text-xl text-foreground" style={{ fontFamily: 'DM Serif Display, Georgia, serif' }}>
              Himalayan Homestays
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/homestays" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Explore Stays
            </Link>
            <Link to="/bookings" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              My Bookings
              {bookings.length > 0 && (
                <span className="ml-1.5 bg-primary text-primary-foreground text-xs px-1.5 py-0.5 rounded-full">
                  {bookings.length}
                </span>
              )}
            </Link>
          </nav>
          <Button asChild variant="ghost" size="sm" className="md:hidden">
            <Link to="/homestays">Explore</Link>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1920&q=80"
            alt="Himalayan mountains at sunrise"
            className="w-full h-full object-cover"
          />
          <div className="hero-gradient absolute inset-0" />
        </div>

        {/* Topographic Pattern Overlay */}
        <div className="absolute inset-0 topo-pattern opacity-30" />

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Find Your<br />
            <span className="text-amber-300">Mountain Home</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Discover authentic homestays in the misty hills of Darjeeling and Sikkim.
            Experience Himalayan hospitality like never before.
          </p>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto">
            <SearchBar variant="hero" />
          </div>

          {/* Quick Stats */}
          <div className="flex items-center justify-center gap-8 mt-12 text-white">
            <div className="text-center">
              <p className="text-3xl font-bold">{homestays.length}+</p>
              <p className="text-sm text-white/70">Unique Stays</p>
            </div>
            <div className="w-px h-12 bg-white/30" />
            <div className="text-center">
              <p className="text-3xl font-bold">{darjeelingCount + sikkimCount}</p>
              <p className="text-sm text-white/70">Destinations</p>
            </div>
            <div className="w-px h-12 bg-white/30" />
            <div className="text-center">
              <p className="text-3xl font-bold">4.8</p>
              <p className="text-sm text-white/70">Avg. Rating</p>
            </div>
          </div>
        </div>

        {/* Cloud Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0,64L48,69.3C96,75,192,85,288,90.7C384,96,480,96,576,85.3C672,75,768,53,864,48C960,43,1056,53,1152,58.7C1248,64,1344,64,1392,64L1440,64L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" fill="currentColor" className="text-background" />
          </svg>
        </div>
      </section>

      {/* Region Cards */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Choose Your Paradise</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From the tea gardens of Darjeeling to the snow-capped peaks of Sikkim,
              find your perfect Himalayan retreat.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Darjeeling */}
            <Link to="/homestays?location=darjeeling" className="group relative overflow-hidden rounded-2xl aspect-[4/3] card-lift">
              <img
                src="https://images.unsplash.com/photo-1585136917972-14244e6bb04b?w=800&q=80"
                alt="Darjeeling tea gardens"
                className="w-full h-full object-cover img-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-1">Darjeeling</h3>
                <p className="text-white/80 mb-2">The Queen of Hills</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm">{darjeelingCount} homestays</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>

            {/* Sikkim */}
            <Link to="/homestays?location=sikkim" className="group relative overflow-hidden rounded-2xl aspect-[4/3] card-lift">
              <img
                src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80"
                alt="Sikkim mountains"
                className="w-full h-full object-cover img-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-1">Sikkim</h3>
                <p className="text-white/80 mb-2">Land of Hidden Treasures</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm">{sikkimCount} homestays</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Homestays */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-primary font-medium mb-2">Handpicked for you</p>
              <h2 className="text-3xl md:text-4xl font-bold">Featured Homestays</h2>
            </div>
            <Button asChild variant="outline" className="hidden md:inline-flex">
              <Link to="/homestays">View All Stays</Link>
            </Button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredHomestays.map(homestay => (
              <HomestayCard key={homestay.id} homestay={homestay} featured />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Button asChild size="lg">
              <Link to="/homestays">View All Stays</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Book With Us</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Experience the warmth of Himalayan hospitality with guaranteed quality and peace of mind.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center p-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Authentic Stays</h3>
              <p className="text-muted-foreground">
                Every homestay is carefully selected to offer genuine local experiences
                and warm family hospitality.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Verified Hosts</h3>
              <p className="text-muted-foreground">
                All our hosts are verified locals who know their mountains intimately.
                Your safety is our priority.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Wallet className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Best Prices</h3>
              <p className="text-muted-foreground">
                No hidden fees. What you see is what you pay. Direct bookings mean
                better deals for you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Guests Say</h2>
            <p className="text-primary-foreground/80 text-lg">
              Real experiences from travelers who've found their mountain home.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-primary-foreground/90 mb-4 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-primary-foreground/70">
                    {testimonial.location} · {testimonial.homestay}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-primary/5 to-accent/10 rounded-3xl p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready for Your Mountain Adventure?</h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Start exploring authentic homestays in the Himalayas.
              Your perfect retreat awaits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <Link to="/homestays">Explore Homestays</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/bookings">View My Bookings</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-12 border-t">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Mountain className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg" style={{ fontFamily: 'DM Serif Display, Georgia, serif' }}>
                Himalayan Homestays
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 Himalayan Homestays. Bringing mountain magic to your doorstep.
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">About</a>
              <a href="#" className="hover:text-foreground transition-colors">Contact</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t text-center">
            <p className="text-xs text-muted-foreground">
              Vibed with <a href="https://shakespeare.diy" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">Shakespeare</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
