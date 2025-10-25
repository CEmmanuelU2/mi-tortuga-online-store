import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { StarRating } from "./star-rating";
import type { Product } from "@/lib/types";

interface ProductReviewsProps {
  reviews: Product["reviews"];
}

export function ProductReviews({ reviews }: ProductReviewsProps) {
  if (reviews.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Reseñas de Clientes</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Aún no hay reseñas. ¡Sé el primero en compartir tu opinión!</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Reseñas de Clientes</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {reviews.map((review) => (
          <div key={review.id} className="flex gap-4">
            <Avatar>
              <AvatarImage src={review.avatarUrl} alt={review.user} />
              <AvatarFallback>{review.user.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="font-semibold">{review.user}</p>
                <StarRating rating={review.rating} />
              </div>
              <p className="text-muted-foreground mt-1">{review.comment}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
