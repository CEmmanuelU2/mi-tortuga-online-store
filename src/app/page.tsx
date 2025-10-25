import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { Award, ShieldCheck, Truck } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const heroImage = PlaceHolderImages.find(p => p.id === 'hero');

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex flex-col">
      <section className="relative w-full h-[60vh] md:h-[80vh] bg-muted/20">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover object-center"
            priority
          />
        )}
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative container mx-auto h-full flex flex-col items-center justify-center text-center text-white p-4">
          <h1 className="text-4xl md:text-6xl font-headline font-bold !leading-tight tracking-tight drop-shadow-lg">
            Find Your Forever Shellmate
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/90 drop-shadow-md">
            Discover our exclusive collection of ethically-sourced turtle companions and premium care products.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/products">Shop All Products</Link>
          </Button>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-center">Featured Products</h2>
          <p className="mt-4 max-w-2xl mx-auto text-center text-muted-foreground">
            Hand-picked selections that our turtles (and their owners) absolutely love.
          </p>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>
      
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center">
              <div className="bg-primary/10 p-4 rounded-full">
                <ShieldCheck className="w-10 h-10 text-primary" />
              </div>
              <h3 className="mt-4 text-xl font-headline font-semibold">Ethical Sourcing</h3>
              <p className="mt-2 text-muted-foreground">
                All our turtles are sourced from reputable, conservation-focused breeders.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-primary/10 p-4 rounded-full">
                <Award className="w-10 h-10 text-primary" />
              </div>
              <h3 className="mt-4 text-xl font-headline font-semibold">Premium Quality</h3>
              <p className="mt-2 text-muted-foreground">
                We provide only the best food, habitats, and accessories for your companion.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-primary/10 p-4 rounded-full">
                <Truck className="w-10 h-10 text-primary" />
              </div>
              <h3 className="mt-4 text-xl font-headline font-semibold">Safe & Fast Shipping</h3>
              <p className="mt-2 text-muted-foreground">
                Specialized, climate-controlled shipping to ensure your new friend arrives safely.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
