
'use client';

import { useUser } from "@/firebase";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { products } from "@/lib/data";
import { InventoryTable } from "@/components/admin/inventory-table";
import { PlusCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";


const adminEmail = "mitortugaadmin@gmail.com";

export default function AdminInventoryPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (!isUserLoading && (!user || user.email !== adminEmail)) {
      router.push('/login?redirect=/admin/inventory');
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

  const handleAddProduct = () => {
    toast({
        title: "Función no implementada",
        description: "La capacidad de añadir productos se implementará próximamente.",
    })
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
            <h1 className="text-4xl font-headline font-bold">Gestión de Inventario</h1>
            <p className="text-muted-foreground mt-2">Añade, edita o elimina productos y controla el stock.</p>
        </div>
        <Button onClick={handleAddProduct}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Añadir Producto
        </Button>
      </div>
      
      <InventoryTable products={products} />
    </div>
  );
}
