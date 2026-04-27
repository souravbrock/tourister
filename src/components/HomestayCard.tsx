import { Link } from 'react-router-dom';
import { Star, MapPin, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { Homestay } from '@/types/homestay';

interface HomestayCardProps {
  homestay: Homestay;
  className?: string;
  featured?: boolean;
}

export function HomestayCard({ homestay, className, featured }: HomestayCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Link to={`/homestay/${homestay.id}`} className="block group">
      <article
        className={cn(
          'bg-white rounded-xl overflow-hidden shadow-sm card-lift',
          featured ? 'h-full' : 'h-full',
          className
        )}
      >
        {/* Image */}
        <div className="relative overflow-hidden aspect-[4/3]">
          <img
            src={homestay.images[0]}
            alt={homestay.name}
            className="w-full h-full object-cover img-zoom"
            loading="lazy"
          />
          
          {/* Rating Badge */}
          {homestay.rating >= 4.8 && (
            <Badge className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-foreground shadow-sm gap-1">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              <span className="font-semibold">{homestay.rating}</span>
            </Badge>
          )}

          {/* Region Badge */}
          <Badge 
            variant="secondary" 
            className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm text-white border-0"
          >
            {homestay.location.region === 'darjeeling' ? 'Darjeeling' : 'Sikkim'}
          </Badge>

          {/* Quick View Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
            <span className="bg-white text-foreground font-medium px-4 py-2 rounded-full text-sm transform translate-y-2 group-hover:translate-y-0 transition-transform">
              View Details
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Location */}
          <div className="flex items-center gap-1 text-muted-foreground text-xs mb-1.5">
            <MapPin className="h-3 w-3" />
            <span>{homestay.location.village}, {homestay.location.district}</span>
          </div>

          {/* Name */}
          <h3 className={cn(
            'font-semibold text-foreground leading-tight mb-2 line-clamp-2',
            featured ? 'text-lg' : 'text-base'
          )}>
            {homestay.name}
          </h3>

          {/* Host */}
          <div className="flex items-center gap-2 mb-3">
            <img
              src={homestay.host.image}
              alt={homestay.host.name}
              className="w-6 h-6 rounded-full object-cover"
            />
            <span className="text-xs text-muted-foreground">Hosted by {homestay.host.name}</span>
          </div>

          {/* Capacity */}
          <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
            <Users className="h-4 w-4" />
            <span>Up to {homestay.capacity.guests} guests · {homestay.capacity.bedrooms} bed{homestay.capacity.bedrooms !== 1 ? 'rooms' : 'room'}</span>
          </div>

          {/* Amenities Preview */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {homestay.amenities.slice(0, 3).map(amenity => (
              <Badge key={amenity} variant="outline" className="text-xs font-normal">
                {amenity.replace(/-/g, ' ')}
              </Badge>
            ))}
            {homestay.amenities.length > 3 && (
              <Badge variant="outline" className="text-xs font-normal">
                +{homestay.amenities.length - 3} more
              </Badge>
            )}
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-1 pt-2 border-t">
            <span className="text-lg font-bold text-primary price-display">
              {formatPrice(homestay.pricing.basePrice)}
            </span>
            <span className="text-sm text-muted-foreground">/ night</span>
          </div>
        </div>
      </article>
    </Link>
  );
}

export function HomestayCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn('bg-white rounded-xl overflow-hidden shadow-sm', className)}>
      <div className="aspect-[4/3] skeleton-shimmer" />
      <div className="p-4 space-y-3">
        <div className="h-3 w-24 skeleton-shimmer rounded" />
        <div className="h-5 w-full skeleton-shimmer rounded" />
        <div className="h-3 w-32 skeleton-shimmer rounded" />
        <div className="h-3 w-40 skeleton-shimmer rounded" />
        <div className="h-8 w-20 skeleton-shimmer rounded" />
      </div>
    </div>
  );
}
