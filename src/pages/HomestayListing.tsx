import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, X, ChevronDown, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { HomestayCard, HomestayCardSkeleton } from '@/components/HomestayCard';
import { SearchBar } from '@/components/SearchBar';
import { homestays, districts, amenities } from '@/data/homestays';
import { cn } from '@/lib/utils';

export default function HomestayListing() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Filter states
  const [region, setRegion] = useState<'all' | 'darjeeling' | 'sikkim'>('all');
  const [selectedDistricts, setSelectedDistricts] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [guestCount, setGuestCount] = useState<number>(0);
  const [sortBy, setSortBy] = useState<'relevance' | 'price-low' | 'price-high' | 'rating'>('relevance');

  // Initialize from URL params
  useEffect(() => {
    const location = searchParams.get('location');
    const guests = searchParams.get('guests');
    
    if (location) {
      if (location === 'darjeeling' || location === 'sikkim') {
        setRegion(location);
      } else {
        setSelectedDistricts([location]);
      }
    }
    if (guests) {
      setGuestCount(parseInt(guests, 10));
    }

    // Simulate loading
    setTimeout(() => setIsLoading(false), 500);
  }, [searchParams]);

  // Filter homestays
  const filteredHomestays = useMemo(() => {
    let filtered = [...homestays];

    // Region filter
    if (region !== 'all') {
      filtered = filtered.filter(h => h.location.region === region);
    }

    // District filter
    if (selectedDistricts.length > 0) {
      filtered = filtered.filter(h => 
        selectedDistricts.some(d => 
          h.location.district.toLowerCase() === d.toLowerCase() ||
          h.location.village.toLowerCase() === d.toLowerCase()
        )
      );
    }

    // Price filter
    filtered = filtered.filter(h => 
      h.pricing.basePrice >= priceRange[0] && h.pricing.basePrice <= priceRange[1]
    );

    // Amenities filter
    if (selectedAmenities.length > 0) {
      filtered = filtered.filter(h => 
        selectedAmenities.every(a => h.amenities.includes(a))
      );
    }

    // Guest count filter
    if (guestCount > 0) {
      filtered = filtered.filter(h => h.capacity.guests >= guestCount);
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.pricing.basePrice - b.pricing.basePrice);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.pricing.basePrice - a.pricing.basePrice);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // Relevance - keep original order
        break;
    }

    return filtered;
  }, [region, selectedDistricts, priceRange, selectedAmenities, guestCount, sortBy]);

  const toggleDistrict = (district: string) => {
    setSelectedDistricts(prev => 
      prev.includes(district) 
        ? prev.filter(d => d !== district)
        : [...prev, district]
    );
  };

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities(prev => 
      prev.includes(amenity) 
        ? prev.filter(a => a !== amenity)
        : [...prev, amenity]
    );
  };

  const clearFilters = () => {
    setRegion('all');
    setSelectedDistricts([]);
    setPriceRange([0, 10000]);
    setSelectedAmenities([]);
    setGuestCount(0);
    setSortBy('relevance');
  };

  const activeFiltersCount = [
    region !== 'all',
    selectedDistricts.length > 0,
    priceRange[0] > 0 || priceRange[1] < 10000,
    selectedAmenities.length > 0,
    guestCount > 0,
  ].filter(Boolean).length;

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
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            <span className="font-bold text-lg hidden sm:inline">Himalayan Homestays</span>
          </a>
          <div className="flex-1 max-w-xl">
            <SearchBar variant="page" initialRegion={region !== 'all' ? region : selectedDistricts[0] || ''} />
          </div>
          <Button
            variant="outline"
            size="sm"
            className="relative"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="h-4 w-4 mr-1" />
            Filters
            {activeFiltersCount > 0 && (
              <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 justify-center bg-primary text-primary-foreground">
                {activeFiltersCount}
              </Badge>
            )}
          </Button>
        </div>
      </header>

      {/* Filter Panel */}
      {showFilters && (
        <div className="bg-white border-b p-4">
          <div className="container mx-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Filters</h3>
              {activeFiltersCount > 0 && (
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  Clear all
                </Button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Region */}
              <div>
                <h4 className="text-sm font-medium mb-3">Region</h4>
                <div className="space-y-2">
                  {[
                    { value: 'all', label: 'All Regions' },
                    { value: 'darjeeling', label: 'Darjeeling' },
                    { value: 'sikkim', label: 'Sikkim' },
                  ].map(option => (
                    <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="region"
                        value={option.value}
                        checked={region === option.value}
                        onChange={() => setRegion(option.value as typeof region)}
                        className="text-primary focus:ring-primary"
                      />
                      <span className="text-sm">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Districts */}
              <div>
                <h4 className="text-sm font-medium mb-3">Location</h4>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {districts.filter(d => d.value !== 'all').map(district => (
                    <label key={district.value} className="flex items-center gap-2 cursor-pointer">
                      <Checkbox
                        checked={selectedDistricts.includes(district.value)}
                        onCheckedChange={() => toggleDistrict(district.value)}
                      />
                      <span className="text-sm">{district.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h4 className="text-sm font-medium mb-3">Price Range</h4>
                <div className="space-y-4">
                  <Slider
                    value={priceRange}
                    onValueChange={(value) => setPriceRange(value as [number, number])}
                    min={0}
                    max={10000}
                    step={500}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{formatPrice(priceRange[0])}</span>
                    <span>{formatPrice(priceRange[1])}</span>
                  </div>
                </div>
              </div>

              {/* Amenities */}
              <div>
                <h4 className="text-sm font-medium mb-3">Amenities</h4>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {amenities.map(amenity => (
                    <label key={amenity.value} className="flex items-center gap-2 cursor-pointer">
                      <Checkbox
                        checked={selectedAmenities.includes(amenity.value)}
                        onCheckedChange={() => toggleAmenity(amenity.value)}
                      />
                      <span className="text-sm">{amenity.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Results Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-1">
              {region === 'all' ? 'All Homestays' : region === 'darjeeling' ? 'Darjeeling Homestays' : 'Sikkim Homestays'}
            </h1>
            <p className="text-muted-foreground">
              {filteredHomestays.length} propert{filteredHomestays.length !== 1 ? 'ies' : 'y'} found
            </p>
          </div>

          {/* Sort Dropdown */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="appearance-none bg-white border rounded-lg px-4 py-2 pr-10 text-sm font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="relevance">Relevance</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          </div>
        </div>

        {/* Active Filters */}
        {activeFiltersCount > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {region !== 'all' && (
              <Badge variant="secondary" className="gap-1">
                {region === 'darjeeling' ? 'Darjeeling' : 'Sikkim'}
                <button onClick={() => setRegion('all')} className="ml-1 hover:text-destructive">
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            {selectedDistricts.map(d => (
              <Badge key={d} variant="secondary" className="gap-1">
                {d}
                <button onClick={() => toggleDistrict(d)} className="ml-1 hover:text-destructive">
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
            {(priceRange[0] > 0 || priceRange[1] < 10000) && (
              <Badge variant="secondary" className="gap-1">
                {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
                <button onClick={() => setPriceRange([0, 10000])} className="ml-1 hover:text-destructive">
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            {selectedAmenities.map(a => (
              <Badge key={a} variant="secondary" className="gap-1">
                {a.replace(/-/g, ' ')}
                <button onClick={() => toggleAmenity(a)} className="ml-1 hover:text-destructive">
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
            {guestCount > 0 && (
              <Badge variant="secondary" className="gap-1">
                {guestCount}+ guests
                <button onClick={() => setGuestCount(0)} className="ml-1 hover:text-destructive">
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
          </div>
        )}

        {/* Results Grid */}
        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <HomestayCardSkeleton key={i} />
            ))}
          </div>
        ) : filteredHomestays.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
              <MapPin className="h-12 w-12 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold mb-2">No homestays found</h2>
            <p className="text-muted-foreground mb-6">
              Try adjusting your filters or search criteria.
            </p>
            <Button onClick={clearFilters}>Clear Filters</Button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredHomestays.map(homestay => (
              <HomestayCard key={homestay.id} homestay={homestay} />
            ))}
          </div>
        )}
      </div>

      {/* Mobile Filter Button */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 md:hidden z-40">
        <Button
          size="lg"
          className="shadow-lg rounded-full px-6 bg-primary hover:bg-primary/90"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter className="h-5 w-5 mr-2" />
          Filters
          {activeFiltersCount > 0 && (
            <Badge className="ml-2 bg-white text-primary">
              {activeFiltersCount}
            </Badge>
          )}
        </Button>
      </div>
    </div>
  );
}
