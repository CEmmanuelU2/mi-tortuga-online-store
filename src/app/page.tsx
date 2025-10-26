
'use client';

import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { ProductCard } from "@/components/product-card";
import { Award, ShieldCheck, Truck } from "lucide-react";
import placeholderData from "@/lib/placeholder-images.json";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import type { CarouselApi } from "@/components/ui/carousel";
import React from "react";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, where, limit } from "firebase/firestore";
import type { Product } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

const heroImages = [
  placeholderData.placeholderImages.find(p => p.id === 'hero'),
  placeholderData.placeholderImages.find(p => p.id === 'turtle2'),
  placeholderData.placeholderImages.find(p => p.id === 'turtle5'),
  placeholderData.placeholderImages.find(p => p.id === 'turtle12'),
  placeholderData.placeholderImages.find(p => p.id === 'turtle1'),
].filter(Boolean);


export default function Home() {
  const [api, setApi] = React.useState<CarouselApi>()
  const firestore = useFirestore();

  const featuredProductsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(
      collection(firestore, 'products'), 
      where('status', '==', 'active'), 
      limit(4)
    );
  }, [firestore]);

  const { data: featuredProducts, isLoading } = useCollection<Product>(featuredProductsQuery);
 
  React.useEffect(() => {
    if (!api) {
      return
    }
 
    api.on("select", () => {
      // Do something on select.
    })
  }, [api])


  return (
    <div className="flex flex-col">
      <section className="relative w-full h-[60vh] md:h-[80vh] bg-muted/20">
        <Carousel 
          className="absolute inset-0 w-full h-full"
           opts={{
            loop: true,
          }}
          setApi={setApi}
        >
          <CarouselContent>
            {heroImages.map((img, index) => (
              img && (
                <CarouselItem key={index}>
                  <Image
                    src={img.imageUrl}
                    alt={img.description || 'Imagen de tortuga'}
                    data-ai-hint={img.imageHint}
                    fill
                    className="object-cover object-center"
                    priority={index === 0}
                  />
                </CarouselItem>
              )
            ))}
          </CarouselContent>
        </Carousel>
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative container mx-auto h-full flex flex-col items-center justify-center text-center text-white p-4">
          <h1 className="text-4xl md:text-6xl font-headline font-bold !leading-tight tracking-tight drop-shadow-lg">
            Encuentra tu Compañera con Caparazón
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/90 drop-shadow-md">
            Descubre nuestra colección exclusiva de tortugas de origen ético y productos de primera calidad para su cuidado.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/products">Comprar Productos</Link>
          </Button>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-center">Productos Destacados</h2>
          <p className="mt-4 max-w-2xl mx-auto text-center text-muted-foreground">
            Selecciones especiales que nuestras tortugas (y sus dueños) adoran.
          </p>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {isLoading && [...Array(4)].map((_, i) => (
              <div key={i} className="space-y-2">
                  <Skeleton className="aspect-square w-full" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-5 w-1/2" />
              </div>
            ))}
            {featuredProducts && featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/products">Ver Todos los Productos</Link>
            </Button>
          </div>
        </div>
      </section>
      
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center">
              <div className="bg-primary/10 p-4 rounded-full">
                <ShieldCheck className="w-10 h-10 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="mt-4 text-xl font-headline font-semibold">Origen Ético</h3>
              <p className="mt-2 text-muted-foreground">
                Todas nuestras tortugas provienen de criadores de renombre centrados en la conservación.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-primary/10 p-4 rounded-full">
                <Award className="w-10 h-10 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="mt-4 text-xl font-headline font-semibold">Calidad Premium</h3>
              <p className="mt-2 text-muted-foreground">
                Ofrecemos solo los mejores alimentos, hábitats y accesorios para tu compañera.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-primary/10 p-4 rounded-full">
                <Truck className="w-10 h-10 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="mt-4 text-xl font-headline font-semibold">Envío Rápido y Seguro</h3>
              <p className="mt-2 text-muted-foreground">
                Envío especializado y climatizado para garantizar que tu nueva amiga llegue segura.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
