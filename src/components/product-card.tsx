
import type { Product } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { StarRating } from "./star-rating";

export function ProductCard({ product }: { product: Product }) {
  const averageRating = product.reviews && product.reviews.length > 0
    ? product.reviews.reduce((acc, review) => acc + review.rating, 0) / product.reviews.length
    : 0;
    
  const primaryImage = product.images?.[0];

  return (
    <Card className="flex flex-col overflow-hidden h-full transition-shadow duration-300 hover:shadow-lg">
      <CardHeader className="p-0">
        <Link href={`/products/${product.id}`} className="block">
          <div className="relative aspect-square w-full bg-muted overflow-hidden">
            {primaryImage ? (
                <Image
                    src={primaryImage.url}
                    alt={product.name || 'Imagen del producto'}
                    data-ai-hint={primaryImage.hint}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 hover:scale-105"
                />
            ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm">
                    Sin imagen
                </div>
            )}
          </div>
        </Link>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-lg font-headline leading-tight mb-1">
          <Link href={`/products/${product.id}`} className="hover:text-primary">
            {product.name}
          </Link>
        </CardTitle>
        <div className="flex items-center gap-2">
            <StarRating rating={averageRating} size="sm" />
            <span className="text-xs text-muted-foreground">({product.reviews?.length || 0})</span>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <p className="text-lg font-semibold text-primary">Q{product.price.toFixed(2)}</p>
        <AddToCartButtonSimple product={product} />
      </CardFooter>
    </Card>
  );
}

function AddToCartButtonSimple({ product }: { product: Product }) {
    // This is a simplified button for the card. For more complex logic with quantity,
    // we use a separate client component. Here we just link to the product page.
    return (
        <Button asChild size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href={`/products/${product.id}`}>
                Ver
            </Link>
        </Button>
    )
}
