
'use client';

import { useUser } from "@/firebase";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { Order } from "@/lib/types";
import { DollarSign, Package, BarChart3, Loader2 } from "lucide-react";
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';

const adminEmail = "mitortugaadmin@gmail.com";

const mockOrders: Order[] = [
  { id: "ORD-001", date: "2024-05-20", status: "Entregado", total: 950.0, trackingHistory: [] },
  { id: "ORD-002", date: "2024-06-10", status: "Enviado", total: 450.0, trackingHistory: [] },
  { id: "ORD-003", date: "2024-06-12", status: "Procesando", total: 1650.00, trackingHistory: [] },
  { id: "ORD-004", date: "2024-04-05", status: "Entregado", total: 800.00, trackingHistory: [] },
  { id: "ORD-005", date: "2024-05-15", status: "Entregado", total: 300.00, trackingHistory: [] },
  { id: "ORD-006", date: "2024-06-01", status: "Enviado", total: 1200.00, trackingHistory: [] },
];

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
  })).sort((a, b) => a.name.localeCompare(b.name));
};

export default function AdminReportsPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && (!user || user.email !== adminEmail)) {
      router.push('/login?redirect=/admin/reports');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
      <div className="container mx-auto px-4 py-8 md:py-12 text-center">
        <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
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

  const salesData = processSalesData(mockOrders);
  const totalSales = mockOrders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = mockOrders.length;
  const averageOrderValue = totalSales / totalOrders;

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
    </div>
  );
}
