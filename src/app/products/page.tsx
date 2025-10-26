
'use client';

import { ProductFilters } from "@/components/product-filters";
import { Metadata } from "next";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, where } from "firebase/firestore";
import type { Product } from "@/lib/types";
import { Loader2 } from "lucide-react";

// export const metadata: Metadata = {
//     title: "Nuestros Productos - Mi Tortuga Online",
//     description: "Explora nuestra colección de tortugas y suministros de alta calidad.",
// };

export default function ProductsPage() {
    const firestore = useFirestore();

    const productsQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'products'), where('status', '==', 'active'));
    }, [firestore]);

    const { data: products, isLoading } = useCollection<Product>(productsQuery);

    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-headline font-bold">Nuestra Colección</h1>
                <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
                    Explora nuestra selección curada de tortugas felices y suministros esenciales.
                </p>
            </div>
            {isLoading ? (
                 <div className="flex justify-center items-center h-40">
                    <Loader2 className="animate-spin h-8 w-8" />
                    <span className="ml-2">Cargando productos...</span>
                </div>
            ) : (
                <ProductFilters allProducts={products || []} />
            )}
        </div>
    );
}
