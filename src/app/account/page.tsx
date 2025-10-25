'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useUser, useAuth } from "@/firebase";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { OrderTrackingDialog } from "@/components/order-tracking-dialog";
import type { Order } from "@/lib/types";
import { EditProfileDialog } from "@/components/edit-profile-dialog";

const mockOrders: Order[] = [
  {
    id: "ORD-001",
    date: "2024-05-20",
    status: "Entregado",
    total: 950.0,
    trackingHistory: [
        { status: "Pedido Realizado", date: "2024-05-18", time: "08:15 am", description: "El pago fue aprobado y el pedido fue creado." },
        { status: "Pedido Empacado", date: "2024-05-18", time: "02:30 pm", description: "Tus artículos han sido empacados y están listos para ser enviados." },
        { status: "Enviado", date: "2024-05-19", time: "09:00 am", description: "El paquete fue recogido por Cargo Expreso." },
        { status: "En Centro de Distribución", date: "2024-05-19", time: "06:45 pm", description: "El paquete ha llegado al centro de distribución de Guatemala." },
        { status: "En Ruta de Entrega", date: "2024-05-20", time: "08:10 am", description: "El paquete está en camino a tu dirección." },
        { status: "Entregado", date: "2024-05-20", time: "11:48 am", description: "Paquete entregado exitosamente." },
    ]
  },
  {
    id: "ORD-002",
    date: "2024-06-10",
    status: "Enviado",
    total: 450.0,
     trackingHistory: [
        { status: "Pedido Realizado", date: "2024-06-09", time: "10:00 am", description: "El pago fue aprobado." },
        { status: "Pedido Empacado", date: "2024-06-09", time: "04:00 pm", description: "Listo para envío." },
        { status: "Enviado", date: "2024-06-10", time: "11:00 am", description: "Paquete en manos de Guatex." },
    ]
  },
  {
    id: "ORD-003",
    date: "2024-06-12",
    status: "Procesando",
    total: 1650.00,
    trackingHistory: [
        { status: "Pedido Realizado", date: "2024-06-12", time: "01:20 pm", description: "El pedido se pagó correctamente. Estamos preparando todo." },
    ]
  },
];


export default function AccountPage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const handleSignOut = async () => {
    if (auth) {
      await auth.signOut();
      router.push('/');
    }
  };
  
  if (isUserLoading || !user) {
    return (
      <div className="container mx-auto px-4 py-8 md:py-12 text-center">
        <p>Cargando perfil...</p>
      </div>
    );
  }


  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <Card>
            <CardHeader className="flex flex-col items-center text-center">
              <Avatar className="w-24 h-24 mb-4">
                {user.photoURL && <AvatarImage src={user.photoURL} alt="User Avatar" />}
                <AvatarFallback>{user.displayName?.charAt(0) || user.email?.charAt(0)}</AvatarFallback>
              </Avatar>
              <CardTitle className="font-headline">{user.displayName || "Usuario"}</CardTitle>
              <CardDescription>{user.email}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
                <Button variant="outline" onClick={() => setIsEditProfileOpen(true)}>Editar Perfil</Button>
                <Button variant="destructive" onClick={handleSignOut}>Cerrar Sesión</Button>
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Historial de Pedidos</CardTitle>
              <CardDescription>
                Revisa tus pedidos anteriores y su estado.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Pedido ID</TableHead>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>{new Date(order.date).toLocaleDateString('es-GT', { year: 'numeric', month: 'long', day: 'numeric' })}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            order.status === "Entregado"
                              ? "default"
                              : order.status === "Enviado"
                              ? "secondary"
                              : "outline"
                          }
                          className={order.status === 'Entregado' ? 'bg-green-100 text-green-800' : ''}
                        >
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        Q{order.total.toFixed(2)}
                      </TableCell>
                       <TableCell className="text-right">
                        <Button variant="ghost" size="sm" onClick={() => setSelectedOrder(order)}>
                            Rastrear
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
      <OrderTrackingDialog order={selectedOrder} isOpen={!!selectedOrder} onClose={() => setSelectedOrder(null)} />
      {user && <EditProfileDialog user={user} isOpen={isEditProfileOpen} onClose={() => setIsEditProfileOpen(false)} />}
    </div>
  );
}
