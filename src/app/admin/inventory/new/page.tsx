
'use client';

import { ProductForm } from "@/components/admin/product-form";
import { useUser } from "@/firebase";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

const adminEmail = "mitortugaadmin@gmail.com";

export default function NewProductPage() {
    const { user, isUserLoading } = useUser();
    const router = useRouter();

    useEffect(() => {
        if (!isUserLoading && (!user || user.email !== adminEmail)) {
        router.push('/login?redirect=/admin/inventory/new');
        }
    }, [user, isUserLoading, router]);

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

    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
             <div className="mb-8">
                <h1 className="text-4xl font-headline font-bold">Añadir Nuevo Producto</h1>
                <p className="text-muted-foreground mt-2">Completa el formulario para añadir un nuevo artículo a tu tienda.</p>
            </div>
            <ProductForm />
        </div>
    )
}
