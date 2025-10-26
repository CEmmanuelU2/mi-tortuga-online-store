
'use client';

import { useEffect, useState } from 'react';
import { useCart } from '@/lib/hooks';
import { productRecommendations } from '@/ai/flows/product-recommendations';
import { ProductCard } from './product-card';
import type { Product } from '@/lib/types';
import { Skeleton } from './ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Lightbulb } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, getDocs, query, where, limit } from 'firebase/firestore';

async function getProductsByIds(firestore: any, ids: string[]): Promise<Product[]> {
    if (!firestore || ids.length === 0) return [];
    const productsRef = collection(firestore, 'products');
    const q = query(productsRef, where('id', 'in', ids));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => doc.data() as Product);
}


export function ProductRecommendations({ currentProductId }: { currentProductId: string }) {
  const { cart } = useCart();
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const firestore = useFirestore();

  useEffect(() => {
    const fetchRecommendations = async () => {
        if (!firestore) return;
        setIsLoading(true);
        setError(null);
        try {
            // Manage viewing history in localStorage
            const viewedProductsRaw = localStorage.getItem('viewingHistory');
            let viewedProducts: string[] = viewedProductsRaw ? JSON.parse(viewedProductsRaw) : [];
            if (!viewedProducts.includes(currentProductId)) {
            viewedProducts.push(currentProductId);
            }
            // Keep history to a reasonable size
            if (viewedProducts.length > 10) {
                viewedProducts = viewedProducts.slice(viewedProducts.length - 10);
            }
            localStorage.setItem('viewingHistory', JSON.stringify(viewedProducts));

            const cartProductIds = cart.items.map(item => item.product.id);

            const aiResponse = await productRecommendations({
            viewingHistory: viewedProducts,
            cartContents: cartProductIds,
            });
            
            const recommendedProductsData = (await getProductsByIds(firestore, aiResponse.recommendedProducts))
            .filter((p): p is Product => p !== undefined && p.id !== currentProductId)
            // Limit to 4 unique recommendations
            .slice(0, 4);

            setRecommendations(recommendedProductsData);
        } catch (e) {
            console.error("Failed to get AI recommendations:", e);
            setError("No se pudieron cargar las recomendaciones en este momento.");
        } finally {
            setIsLoading(false);
        }
    };

    fetchRecommendations();
  }, [currentProductId, cart.items, firestore]);

  if (isLoading) {
    return (
      <div>
        <h2 className="text-2xl md:text-3xl font-headline font-bold mb-6">También te podría interesar</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="space-y-2">
                <Skeleton className="h-56 w-full" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-5 w-1/2" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
     return (
        <Alert variant="default" className="bg-accent/10">
          <Lightbulb className="h-4 w-4" />
          <AlertTitle>No se pueden obtener recomendaciones</AlertTitle>
          <AlertDescription>
            {error}
          </AlertDescription>
        </Alert>
     );
  }
  
  if (recommendations.length === 0) {
    return null; // Don't show the section if there are no recommendations
  }

  return (
    <div>
        <h2 className="text-2xl md:text-3xl font-headline font-bold mb-6">También te podría interesar</h2>
        <Carousel
            opts={{
                align: "start",
            }}
            className="w-full"
        >
            <CarouselContent>
                {recommendations.map((product) => (
                    <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/4">
                        <div className="p-1">
                          <ProductCard product={product} />
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
        </Carousel>
    </div>
  );
}
