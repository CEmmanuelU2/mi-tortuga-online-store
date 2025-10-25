
'use client';

import { useUser } from "@/firebase";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const adminEmail = "mitortugaadmin@gmail.com";

// Mock data - in a real app, this would come from a secure backend function
const mockUsers = [
  { uid: '1', displayName: 'Ana G.', email: 'ana.g@example.com', role: 'user', photoURL: 'https://images.unsplash.com/photo-1526510747491-58f928ec870f?w=100&h=100&fit=crop' },
  { uid: '2', displayName: 'Carlos V.', email: 'carlos.v@example.com', role: 'user', photoURL: 'https://images.unsplash.com/photo-1569292316763-0b667e9e960c?w=100&h=100&fit=crop' },
  { uid: '3', displayName: 'Admin Tortuga', email: 'mitortugaadmin@gmail.com', role: 'admin', photoURL: '' },
  { uid: '4', displayName: 'Sofia P.', email: 'sofia.p@example.com', role: 'user', photoURL: 'https://images.unsplash.com/photo-1712298682916-fa04c18156b6?w=100&h=100&fit=crop' },
];

export default function AdminUsersPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();
  const [users, setUsers] = useState(mockUsers);

  useEffect(() => {
    if (!isUserLoading && (!user || user.email !== adminEmail)) {
      router.push('/login?redirect=/admin/users');
    }
  }, [user, isUserLoading, router]);

  const handleRoleChange = (uid: string, newRole: string) => {
    // In a real app, you would call a serverless function here to set a custom claim.
    console.log(`Simulating role change for user ${uid} to ${newRole}`);
    
    setUsers(prevUsers => 
      prevUsers.map(u => u.uid === uid ? { ...u, role: newRole } : u)
    );

    toast({
      title: "Rol Actualizado (Simulación)",
      description: `El rol del usuario ha sido cambiado a ${newRole}.`,
    });
  };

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
      <div className="flex items-center justify-between mb-8">
        <div>
            <h1 className="text-4xl font-headline font-bold">Gestión de Usuarios</h1>
            <p className="text-muted-foreground mt-2">Asigna roles y gestiona los permisos de los usuarios.</p>
        </div>
      </div>
      
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Usuario</TableHead>
              <TableHead className="hidden md:table-cell">Email</TableHead>
              <TableHead>Rol Actual</TableHead>
              <TableHead className="text-right">Cambiar Rol</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((u) => (
              <TableRow key={u.uid}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={u.photoURL || undefined} alt={u.displayName} />
                      <AvatarFallback>{u.displayName?.charAt(0) || u.email.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{u.displayName}</span>
                  </div>
                </TableCell>
                <TableCell className="hidden md:table-cell">{u.email}</TableCell>
                <TableCell>
                  <Badge variant={u.role === 'admin' ? 'default' : 'secondary'}>
                    {u.role === 'admin' ? 'Administrador' : 'Usuario'}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Select
                    value={u.role}
                    onValueChange={(newRole) => handleRoleChange(u.uid, newRole)}
                    disabled={u.email === adminEmail}
                  >
                    <SelectTrigger className="w-full md:w-[140px] ml-auto">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="admin">Administrador</SelectItem>
                      <SelectItem value="user">Usuario</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

