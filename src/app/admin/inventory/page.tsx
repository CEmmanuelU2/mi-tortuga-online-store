
'use client';

import { useUser, useFirestore } from "@/firebase";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { InventoryTable } from "@/components/admin/inventory-table";
import { PlusCircle } from "lucide-react";
import { collection, doc, getDocs, writeBatch } from "firebase/firestore";
import { products as mockProducts } from "@/lib/data";
import { Loader2 } from "lucide-react";

const adminEmail = "mitortugaadmin@gmail.com";

export default function AdminInventoryPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();

  useEffect(() => {
    if (!isUserLoading && (!user || user.email !== adminEmail)) {
      router.push('/login?redirect=/admin/inventory');
    }
  }, [user, isUserLoading, router]);

  useEffect(() => {
    const seedDatabase = async () => {
        if (!firestore) return;

        const productsCollection = collection(firestore, 'products');
        const snapshot = await getDocs(productsCollection);
        
        if (snapshot.empty) {
            console.log('Seeding database with initial products...');
            const batch = writeBatch(firestore);
            mockProducts.forEach(product => {
                const productRef = doc(productsCollection, product.id);
                batch.set(productRef, product);
            });
            
            try {
              await batch.commit();
              console.log('Seeding process completed successfully.');
            } catch (error) {
              console.error("Error seeding database:", error);
            }
        }
    };

    if(firestore) {
      seedDatabase();
    }
  }, [firestore]);

  if (isUserLoading || !user) {
    return (
      <div className="container mx-auto px-4 py-8 md:py-12 text-center">
        <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
        <p>Cargando inventario...</p>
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
      <div className="flex items-center justify-between mb-8">
        <div>
            <h1 className="text-4xl font-headline font-bold">Gestión de Inventario</h1>
            <p className="text-muted-foreground mt-2">Añade, edita o elimina productos y controla el stock.</p>
        </div>
        <Button asChild>
          <Link href="/admin/inventory/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            Añadir Producto
          </Link>
        </Button>
      </div>
      
      <InventoryTable />
    </div>
  );
}
