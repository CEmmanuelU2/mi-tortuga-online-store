'use client';

import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, UserCheck, UserX, AlertCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { UserProfile } from "@/lib/types";
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, doc, updateDoc } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

export function UsersTable() {
  const firestore = useFirestore();
  const { toast } = useToast();
  
  const usersCollection = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'users');
  }, [firestore]);

  const { data: initialUsers, isLoading, error } = useCollection<UserProfile>(usersCollection);
  const [users, setUsers] = React.useState<UserProfile[]>([]);

  React.useEffect(() => {
    if(initialUsers) {
        setUsers(initialUsers);
    }
  }, [initialUsers]);

  const handleRoleChange = async (user: UserProfile, newRole: 'admin' | 'user') => {
    if (!firestore) return;
    
    const originalRole = user.role;
    // Optimistic UI update
    setUsers(currentUsers => 
        currentUsers.map(u => u.uid === user.uid ? { ...u, role: newRole } : u)
    );

    try {
        const userRef = doc(firestore, 'users', user.uid);
        await updateDoc(userRef, { role: newRole });
        toast({
            title: "Rol Actualizado",
            description: `${user.displayName || user.email} ahora es ${newRole === 'admin' ? 'administrador' : 'usuario'}.`
        });
    } catch (e) {
        console.error("Error updating role:", e);
        // Revert UI change on error
        setUsers(currentUsers =>
            currentUsers.map(u => u.uid === user.uid ? { ...u, role: originalRole } : u)
        );
        toast({
            variant: "destructive",
            title: "Error",
            description: "No se pudo actualizar el rol del usuario."
        });
    }
  };


  if (isLoading) {
    return <div className="flex justify-center items-center h-40"><Loader2 className="animate-spin h-8 w-8" /> <span className="ml-2">Cargando usuarios...</span></div>
  }

  if (error) {
    return (
        <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error de Permisos</AlertTitle>
            <AlertDescription>
                No se pudieron cargar los usuarios. Tus reglas de seguridad de Firestore están bloqueando el acceso. Por favor, revisa las reglas e inténtalo de nuevo.
            </AlertDescription>
        </Alert>
    )
  }

  if (!users || users.length === 0) {
      return <div className="text-center py-10">No se encontraron usuarios.</div>
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Usuario</TableHead>
            <TableHead className="hidden md:table-cell">Correo Electrónico</TableHead>
            <TableHead>Rol</TableHead>
            <TableHead className="hidden md:table-cell">Registrado</TableHead>
            <TableHead>
                <span className="sr-only">Acciones</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.uid}>
              <TableCell className="font-medium">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={user.photoURL ?? undefined} alt={user.displayName ?? ''} />
                    <AvatarFallback>{user.displayName?.charAt(0) || user.email?.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="font-semibold">{user.displayName || "Sin nombre"}</span>
                </div>
              </TableCell>
              <TableCell className="hidden md:table-cell">{user.email}</TableCell>
              <TableCell>
                  <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                      {user.role === 'admin' ? 'Admin' : 'Usuario'}
                  </Badge>
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
              </TableCell>
              <TableCell>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost" disabled={user.email === 'mitortugaadmin@gmail.com'}>
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Cambiar Rol</DropdownMenuLabel>
                      <DropdownMenuItem onClick={() => handleRoleChange(user, 'admin')} disabled={user.role === 'admin'}>
                        <UserCheck className="mr-2 h-4 w-4" />
                        Hacer Admin
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleRoleChange(user, 'user')} disabled={user.role === 'user'}>
                        <UserX className="mr-2 h-4 w-4" />
                        Hacer Usuario
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
