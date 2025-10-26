

'use client';

import { useUser, useFirestore, setDocumentNonBlocking } from "@/firebase";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { InventoryTable } from "@/components/admin/inventory-table";
import { PlusCircle } from "lucide-react";
import { collection, doc, getDocs } from "firebase/firestore";
import { products as mockProducts } from "@/lib/data";

const adminEmail = "mitortugaadmin@gmail.com";

export default function AdminInventoryPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();
  const [isSeeding, setIsSeeding] = useState(false);

  useEffect(() => {
    const seedDatabase = async () => {
        if (!firestore) return;
        setIsSeeding(true);
        const productsCollection = collection(firestore, 'products');
        const snapshot = await getDocs(productsCollection);
        if (snapshot.empty) {
            console.log('Seeding database with initial products...');
            const seedPromises = mockProducts.map(product => {
                const productRef = doc(productsCollection, product.id);
                // Use a non-blocking set to avoid waiting for each doc
                setDocumentNonBlocking(productRef, product, { merge: true });
            });
            // We don't need to await all promises here, as the useCollection hook will update the UI
            console.log('Seeding process initiated.');
        } else {
             console.log('Database already contains products.');
        }
        setIsSeeding(false);
    };

    seedDatabase();
  }, [firestore]);


  useEffect(() => {
    if (!isUserLoading && (!user || user.email !== adminEmail)) {
      router.push('/login?redirect=/admin/inventory');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user || isSeeding) {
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
