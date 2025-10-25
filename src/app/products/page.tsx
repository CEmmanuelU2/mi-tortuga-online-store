import { products } from "@/lib/data";
import { ProductFilters } from "@/components/product-filters";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Our Products - Mi Tortuga Online",
    description: "Browse our collection of turtles and high-quality pet supplies.",
};

export default function ProductsPage() {
    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-headline font-bold">Our Collection</h1>
                <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
                    Explore our curated selection of happy turtles and essential supplies.
                </p>
            </div>
            <ProductFilters allProducts={products} />
        </div>
    );
}
