
'use client';

import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { UsersTable } from "@/components/admin/users-table";
import type { UserProfile } from "@/lib/types";
import { collection } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";

const adminEmail = "mitortugaadmin@gmail.com";

export default function AdminUsersPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();

  const isAdmin = user?.email === adminEmail;

  const usersCollectionRef = useMemoFirebase(() => {
    if (firestore && isAdmin) {
      return collection(firestore, 'users');
    }
    return null;
  }, [firestore, isAdmin]);
  
  const { data: users, isLoading: areUsersLoading, error } = useCollection<UserProfile>(usersCollectionRef);

  useEffect(() => {
    if (!isUserLoading && !isAdmin) {
      router.push('/login?redirect=/admin/users');
    }
  }, [user, isUserLoading, router, isAdmin]);

  const renderContent = () => {
    if (isUserLoading || (isAdmin && areUsersLoading)) {
      return <Skeleton className="h-64 w-full" />;
    }

    if (!isAdmin) {
       return (
        <div className="text-center">
            <h1 className="text-3xl font-bold">Acceso Denegado</h1>
            <p className="text-muted-foreground mt-2">No tienes permiso para ver esta página.</p>
            <Button asChild className="mt-6">
            <Link href="/">Volver al Inicio</Link>
            </Button>
        </div>
      );
    }

    if (error) {
        return (
            <div className="text-center text-red-500">
                <p>Error al cargar usuarios: {error.message}</p>
                <p className="text-sm text-muted-foreground">Asegúrate de que las reglas de seguridad de Firestore permitan al administrador leer la colección de usuarios.</p>
            </div>
        )
    }

    return <UsersTable users={users || []} />;
  }


  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
            <h1 className="text-4xl font-headline font-bold">Gestión de Usuarios</h1>
            <p className="text-muted-foreground mt-2">Visualiza, archiva o elimina usuarios de tu aplicación.</p>
        </div>
      </div>
      
      {renderContent()}
    </div>
  );
}
