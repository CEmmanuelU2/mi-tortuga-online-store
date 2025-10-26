'use client';

import { useUser } from "@/firebase";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FilePlus, Users, Bell, BarChart3 } from "lucide-react";

const adminEmail = "mitortugaadmin@gmail.com";

export default function AdminPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && (!user || user.email !== adminEmail)) {
      router.push('/login?redirect=/admin');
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
        )
    }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="mb-8">
            <h1 className="text-4xl font-headline font-bold">Panel de Administración</h1>
            <p className="text-muted-foreground mt-2">Bienvenido, {user.displayName || user.email}. Gestiona tu tienda desde aquí.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <FilePlus className="text-primary" />
                        <span>Gestión de Inventario</span>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground mb-4">Añade, edita o elimina productos y controla el stock.</p>
                    <Button asChild variant="outline">
                        <Link href="/admin/inventory">Gestionar Productos</Link>
                    </Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Users className="text-primary" />
                        <span>Gestión de Usuarios</span>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground mb-4">Gestiona los roles y permisos de los usuarios y administradores.</p>
                     <Button asChild variant="outline">
                        <Link href="/admin/users">Gestionar Usuarios</Link>
                    </Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Bell className="text-primary" />
                        <span>Notificaciones</span>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground mb-4">Revisa las alertas de stock bajo y otras notificaciones del sistema.</p>
                     <Button asChild variant="outline">
                        <Link href="/admin/notifications">Ver Notificaciones</Link>
                    </Button>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <BarChart3 className="text-primary" />
                        <span>Reportes de Ventas</span>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground mb-4">Visualiza las estadísticas de ventas y rendimiento.</p>
                     <Button asChild variant="outline">
                        <Link href="/admin/reports">Ver Reportes</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
