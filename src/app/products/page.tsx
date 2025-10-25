import { products } from "@/lib/data";
import { ProductFilters } from "@/components/product-filters";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Nuestros Productos - Mi Tortuga Online",
    description: "Explora nuestra colección de tortugas y suministros de alta calidad.",
};

export default function ProductsPage() {
    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-headline font-bold">Nuestra Colección</h1>
                <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
                    Explora nuestra selección curada de tortugas felices y suministros esenciales.
                </p>
            </div>
            <ProductFilters allProducts={products} />
        </div>
    );
}
