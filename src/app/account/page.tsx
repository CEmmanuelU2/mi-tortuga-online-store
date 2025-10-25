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
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";
import { useUser, useAuth } from "@/firebase";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const mockOrders = [
  {
    id: "ORD-001",
    date: "2023-10-26",
    status: "Entregado",
    total: 950.0,
  },
  {
    id: "ORD-002",
    date: "2023-11-15",
    status: "Enviado",
    total: 450.0,
  },
  {
    id: "ORD-003",
    date: "2023-11-20",
    status: "Procesando",
    total: 1650.00,
  },
];

const userAvatar = PlaceHolderImages.find(p => p.id === 'avatar1');

export default function AccountPage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();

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
                <Button variant="outline">Editar Perfil</Button>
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
                      <TableCell>{order.date}</TableCell>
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
                        <Button variant="ghost" size="sm" asChild>
                            <Link href="#">Rastrear</Link>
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
    </div>
  );
}
