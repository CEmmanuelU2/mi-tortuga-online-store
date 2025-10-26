
'use client';

import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { Order } from "@/lib/types";
import { DollarSign, Package, BarChart3, Loader2, AlertCircle } from "lucide-react";
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { collection } from "firebase/firestore";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const adminEmail = "mitortugaadmin@gmail.com";

const processSalesData = (orders: Order[]) => {
  const monthlySales: { [key: string]: number } = {};

  orders.forEach(order => {
    const month = format(parseISO(order.date), 'yyyy-MM');
    if (!monthlySales[month]) {
      monthlySales[month] = 0;
    }
    monthlySales[month] += order.total;
  });

  return Object.keys(monthlySales).map(month => ({
    name: format(parseISO(`${month}-01`), 'MMM yy', { locale: es }),
    Ventas: monthlySales[month],
  })).sort((a, b) => new Date(a.name).getTime() - new Date(b.name).getTime());
};

export default function AdminReportsPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();

  const ordersCollection = useMemoFirebase(() => {
    if (!firestore) return null;
    // This query is broad. For a real app, you might want to query a dedicated 'orders' collection
    // and use security rules to protect it. For now, we assume orders are accessible.
    // As per backend.json, orders are nested. This is a simplification for reporting.
    // Let's assume a top-level 'orders' collection for reporting purposes.
    return collection(firestore, 'orders');
  }, [firestore]);

  const { data: orders, isLoading: isLoadingOrders, error: ordersError } = useCollection<Order>(ordersCollection);

  useEffect(() => {
    if (!isUserLoading && (!user || user.email !== adminEmail)) {
      router.push('/login?redirect=/admin/reports');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || isLoadingOrders) {
    return (
      <div className="container mx-auto px-4 py-8 md:py-12 text-center">
        <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
        <p>Cargando reportes...</p>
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
  
  if (ordersError) {
     return (
       <div className="container mx-auto px-4 py-8 md:py-12">
         <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error al Cargar Reportes</AlertTitle>
            <AlertDescription>
                No se pudieron cargar los datos de los pedidos. Revisa las reglas de seguridad de Firestore.
            </AlertDescription>
         </Alert>
       </div>
     )
  }

  const safeOrders = orders || [];
  const salesData = processSalesData(safeOrders);
  const totalSales = safeOrders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = safeOrders.length;
  const averageOrderValue = totalOrders > 0 ? totalSales / totalOrders : 0;

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-headline font-bold">Reportes de Ventas</h1>
        <p className="text-muted-foreground mt-2">Visualiza las estadísticas de ventas y rendimiento de la tienda.</p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ventas Totales</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Q{totalSales.toFixed(2)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Pedidos</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalOrders}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Valor Promedio por Pedido</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Q{averageOrderValue.toFixed(2)}</div>
          </CardContent>
        </Card>
      </div>

       {safeOrders.length > 0 ? (
        <Card>
            <CardHeader>
            <CardTitle className="font-headline">Ventas Mensuales</CardTitle>
            </CardHeader>
            <CardContent>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis tickFormatter={(value) => `Q${value}`} />
                <Tooltip 
                    formatter={(value: number) => [`Q${value.toFixed(2)}`, 'Ventas']} 
                    labelClassName="font-bold"
                    wrapperClassName="rounded-md border bg-background p-2 shadow-sm"
                />
                <Legend />
                <Bar dataKey="Ventas" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
            </CardContent>
        </Card>
       ) : (
        <Card>
            <CardContent className="p-10 text-center">
                <BarChart3 className="h-12 w-12 mx-auto text-muted-foreground" />
                <h3 className="mt-4 text-xl font-semibold">Sin datos de ventas</h3>
                <p className="text-muted-foreground mt-1">Aún no se han registrado pedidos.</p>
            </CardContent>
        </Card>
       )}
    </div>
  );
}
