import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  size?: 'sm' | 'default';
  className?: string;
}

export function StarRating({ rating, maxRating = 5, size = 'default', className }: StarRatingProps) {
  // Ensure rating is a valid number, default to 0 if not.
  const validRating = typeof rating === 'number' && !isNaN(rating) ? rating : 0;

  const fullStars = Math.floor(validRating);
  const halfStar = validRating % 1 >= 0.5;
  const emptyStars = maxRating - fullStars - (halfStar ? 1 : 0);

  const starSize = size === 'sm' ? 'h-3 w-3' : 'h-4 w-4';

  return (
    <div className={cn('flex items-center gap-0.5 text-amber-500', className)}>
      {[...Array(fullStars > 0 ? fullStars : 0)].map((_, i) => (
        <Star key={`full-${i}`} className={cn(starSize, 'fill-current')} />
      ))}
      {halfStar && (
         <div className="relative">
            <Star key="half" className={cn(starSize, 'text-muted-foreground/50 fill-current')} />
            <div className="absolute top-0 left-0 h-full w-1/2 overflow-hidden">
                <Star className={cn(starSize, 'fill-current')} />
            </div>
        </div>
      )}
      {[...Array(emptyStars > 0 ? emptyStars : 0)].map((_, i) => (
        <Star key={`empty-${i}`} className={cn(starSize, 'text-muted-foreground/50 fill-current')} />
      ))}
    </div>
  );
}
