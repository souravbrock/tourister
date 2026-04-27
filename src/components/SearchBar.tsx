import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Users, MapPin, Search, Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { districts } from '@/data/homestays';
import type { GuestCount } from '@/types/homestay';

interface SearchBarProps {
  className?: string;
  variant?: 'hero' | 'page';
  initialRegion?: string;
}

export function SearchBar({ className, variant = 'hero', initialRegion }: SearchBarProps) {
  const navigate = useNavigate();
  const [location, setLocation] = useState(initialRegion || '');
  const [checkIn, setCheckIn] = useState<string>('');
  const [checkOut, setCheckOut] = useState<string>('');
  const [guests, setGuests] = useState<GuestCount>({ adults: 1, children: 0, infants: 0 });
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [isDateOpen, setIsDateOpen] = useState(false);
  const [isGuestOpen, setIsGuestOpen] = useState(false);

  const totalGuests = guests.adults + guests.children;

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (location) params.set('location', location);
    if (checkIn) params.set('checkIn', checkIn);
    if (checkOut) params.set('checkOut', checkOut);
    params.set('guests', totalGuests.toString());
    
    navigate(`/homestays?${params.toString()}`);
  };

  const updateGuestCount = (type: keyof GuestCount, delta: number) => {
    setGuests(prev => ({
      ...prev,
      [type]: Math.max(type === 'adults' ? 1 : 0, prev[type] + delta),
    }));
  };

  const formatDateDisplay = () => {
    if (!checkIn && !checkOut) return 'Select dates';
    if (checkIn && !checkOut) return `${formatDate(checkIn)} → Select check-out`;
    return `${formatDate(checkIn)} → ${formatDate(checkOut)}`;
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
  };

  const getMinDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  const isHero = variant === 'hero';

  return (
    <div className={cn(
      'flex flex-col gap-3',
      isHero ? 'md:flex-row md:items-end' : 'lg:flex-row lg:items-end',
      className
    )}>
      {/* Location */}
      <Popover open={isLocationOpen} onOpenChange={setIsLocationOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            className={cn(
              'flex flex-col items-start justify-start gap-1 h-auto py-3 px-4 bg-white/95 backdrop-blur-sm border-2 transition-all',
              isHero ? 'flex-1 min-w-[200px]' : 'w-full lg:w-56',
              location && 'border-primary'
            )}
          >
            <span className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              Location
            </span>
            <span className="text-sm font-medium truncate w-full text-left">
              {location ? districts.find(d => d.value === location)?.label : 'Where are you going?'}
            </span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-72 p-2" align="start">
          <div className="space-y-1">
            {districts.map(district => (
              <button
                key={district.value}
                onClick={() => {
                  setLocation(district.value);
                  setIsLocationOpen(false);
                }}
                className={cn(
                  'w-full text-left px-3 py-2 text-sm rounded-md transition-colors',
                  location === district.value
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-accent'
                )}
              >
                {district.label}
              </button>
            ))}
          </div>
        </PopoverContent>
      </Popover>

      {/* Dates */}
      <Popover open={isDateOpen} onOpenChange={setIsDateOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              'flex flex-col items-start justify-start gap-1 h-auto py-3 px-4 bg-white/95 backdrop-blur-sm border-2 transition-all',
              isHero ? 'flex-1 min-w-[200px]' : 'w-full lg:w-64',
              (checkIn || checkOut) && 'border-primary'
            )}
          >
            <span className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              When
            </span>
            <span className="text-sm font-medium">
              {formatDateDisplay()}
            </span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-4" align="start">
          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1.5">Check-in</label>
              <input
                type="date"
                min={getMinDate()}
                value={checkIn}
                onChange={e => setCheckIn(e.target.value)}
                className="w-full px-3 py-2 border rounded-md text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1.5">Check-out</label>
              <input
                type="date"
                min={checkIn || getMinDate()}
                value={checkOut}
                onChange={e => setCheckOut(e.target.value)}
                className="w-full px-3 py-2 border rounded-md text-sm"
              />
            </div>
            <Button 
              onClick={() => setIsDateOpen(false)} 
              className="w-full" 
              size="sm"
            >
              Apply
            </Button>
          </div>
        </PopoverContent>
      </Popover>

      {/* Guests */}
      <Popover open={isGuestOpen} onOpenChange={setIsGuestOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              'flex flex-col items-start justify-start gap-1 h-auto py-3 px-4 bg-white/95 backdrop-blur-sm border-2 transition-all',
              isHero ? 'flex-1 min-w-[180px]' : 'w-full lg:w-48',
              (totalGuests > 1) && 'border-primary'
            )}
          >
            <span className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" />
              Guests
            </span>
            <span className="text-sm font-medium">
              {totalGuests} guest{totalGuests !== 1 ? 's' : ''}
              {guests.children > 0 && `, ${guests.children} children`}
            </span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-72 p-4" align="start">
          <div className="space-y-4">
            {/* Adults */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Adults</p>
                <p className="text-xs text-muted-foreground">Ages 13+</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => updateGuestCount('adults', -1)}
                  disabled={guests.adults <= 1}
                  className="h-8 w-8 rounded-full border flex items-center justify-center disabled:opacity-30 hover:bg-accent transition-colors"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-6 text-center font-medium">{guests.adults}</span>
                <button
                  onClick={() => updateGuestCount('adults', 1)}
                  className="h-8 w-8 rounded-full border flex items-center justify-center hover:bg-accent transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Children */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Children</p>
                <p className="text-xs text-muted-foreground">Ages 2-12</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => updateGuestCount('children', -1)}
                  disabled={guests.children <= 0}
                  className="h-8 w-8 rounded-full border flex items-center justify-center disabled:opacity-30 hover:bg-accent transition-colors"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-6 text-center font-medium">{guests.children}</span>
                <button
                  onClick={() => updateGuestCount('children', 1)}
                  className="h-8 w-8 rounded-full border flex items-center justify-center hover:bg-accent transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Infants */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Infants</p>
                <p className="text-xs text-muted-foreground">Under 2</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => updateGuestCount('infants', -1)}
                  disabled={guests.infants <= 0}
                  className="h-8 w-8 rounded-full border flex items-center justify-center disabled:opacity-30 hover:bg-accent transition-colors"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-6 text-center font-medium">{guests.infants}</span>
                <button
                  onClick={() => updateGuestCount('infants', 1)}
                  className="h-8 w-8 rounded-full border flex items-center justify-center hover:bg-accent transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>

      {/* Search Button */}
      <Button 
        onClick={handleSearch}
        size={isHero ? 'lg' : 'default'}
        className={cn(
          'bg-primary hover:bg-primary/90 text-primary-foreground font-semibold transition-all',
          isHero ? 'px-8' : 'w-full lg:w-auto'
        )}
      >
        <Search className="h-4 w-4 mr-2" />
        Search
      </Button>
    </div>
  );
}
