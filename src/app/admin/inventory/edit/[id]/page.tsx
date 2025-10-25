
'use client';

import { ProductForm } from "@/components/admin/product-form";
import { useUser } from "@/firebase";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/data";
import { notFound } from "next/navigation";

const adminEmail = "mitortugaadmin@gmail.com";

export default function EditProductPage({ params }: { params: { id: string }}) {
    const { user, isUserLoading } = useUser();
    const router = useRouter();

    const product = products.find(p => p.id === params.id);

    useEffect(() => {
        if (!isUserLoading && (!user || user.email !== adminEmail)) {
            router.push(`/login?redirect=/admin/inventory/edit/${params.id}`);
        }
    }, [user, isUserLoading, router, params.id]);

    if (isUserLoading || !user) {
        return (
        <div className="container mx-auto px-4 py-8 md:py-12 text-center">
            <p>Cargando...</p>
        </div>
        );
    }

    if (user.email !== adminEmail) {
        return (
        <div className="container mx-auto px-4 py-8 md:py-12 text-center">
            <h1 className="text-3xl font-bold">Acceso Denegado</h1>
            <p className="text-muted-foreground mt-2">No tienes permiso para ver esta página.</p>
            <Button asChild className="mt-6">
            <Link href="/">Volver al Inicio</Link>
            </Button>
        </div>
        );
    }

    if (!product) {
        notFound();
    }

    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
             <div className="mb-8">
                <h1 className="text-4xl font-headline font-bold">Editar Producto</h1>
                <p className="text-muted-foreground mt-2">Modifica los detalles del producto "{product.name}".</p>
            </div>
            <ProductForm initialData={product} />
        </div>
    )
}
