import { products } from "@/lib/data";
import { notFound } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ProductReviews } from "@/components/product-reviews";
import { StarRating } from "@/components/star-rating";
import { ProductImages } from "@/components/product-images";
import { Separator } from "@/components/ui/separator";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { ProductRecommendations } from "@/components/product-recommendations";
import type { Metadata, ResolvingMetadata } from 'next'
 
type Props = {
  params: { id: string }
}
 
export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const product = products.find((p) => p.id === params.id);
 
  if (!product) {
    return {
        title: "Producto No Encontrado",
        description: "El producto solicitado no pudo ser encontrado.",
    }
  }
 
  return {
    title: `${product.name} - Mi Tortuga Online`,
    description: product.description,
  }
}

export default function ProductDetailPage({
  params,
}: {
  params: { id:string };
}) {
  const product = products.find((p) => p.id === params.id);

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
