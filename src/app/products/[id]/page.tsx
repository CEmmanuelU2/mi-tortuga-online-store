
'use client';

import { notFound, useParams } from "next/navigation";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ProductReviews } from "@/components/product-reviews";
import { StarRating } from "@/components/star-rating";
import { ProductImages } from "@/components/product-images";
import { Separator } from "@/components/ui/separator";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { ProductRecommendations } from "@/components/product-recommendations";
import { useDoc, useFirestore, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import type { Product } from "@/lib/types";
import { Loader2 } from "lucide-react";


export default function ProductDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const firestore = useFirestore();

  const productRef = useMemoFirebase(() => {
    if (!firestore || !id) return null;
    return doc(firestore, 'products', id);
  }, [firestore, id]);

  const { data: product, isLoading } = useDoc<Product>(productRef);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 md:py-12 text-center">
        <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
        <p>Cargando producto...</p>
      </div>
    );
  }

  if (!product) {
    notFound();
  }

  const averageRating =
    product.reviews && product.reviews.length > 0
    ? product.reviews.reduce((acc, review) => acc + review.rating, 0) /
      product.reviews.length
    : 0;

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <ProductImages productName={product.name} images={product.images || []} />
        
        <div className="flex flex-col">
          <h1 className="text-3xl lg:text-4xl font-headline font-bold">{product.name}</h1>
          <div className="mt-2 flex items-center gap-2">
            <StarRating rating={averageRating} />
            <span className="text-muted-foreground text-sm">({product.reviews?.length || 0} reseñas)</span>
          </div>
          <p className="mt-4 text-lg text-muted-foreground">{product.description}</p>
          <p className="mt-4 text-3xl font-bold font-headline text-primary">Q{product.price.toFixed(2)}</p>
          
          <div className="mt-6">
             <AddToCartButton product={product} />
          </div>

          <Separator className="my-8" />

          <div className="space-y-4 text-sm text-muted-foreground">
            <div className="flex">
                <span className="w-32 font-semibold text-foreground">Categoría</span>
                <span>{product.category}</span>
            </div>
             <div className="flex">
                <span className="w-32 font-semibold text-foreground">Disponibles</span>
                <span className={product.stock > 0 ? 'text-green-600' : 'text-red-600'}>
                    {product.stock > 0 ? `${product.stock} disponibles` : "Agotado"}
                </span>
            </div>
            <div className="flex">
                <span className="w-32 font-semibold text-foreground">Código de Producto</span>
                <span>{product.productCode}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-16">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Acerca de este Producto</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground whitespace-pre-wrap">{product.longDescription}</p>
            </CardContent>
        </Card>
      </div>

      <div className="mt-16">
        <ProductReviews reviews={product.reviews || []} />
      </div>

      <div className="mt-16">
        <ProductRecommendations currentProductId={product.id} />
      </div>
    </div>
  );
}
