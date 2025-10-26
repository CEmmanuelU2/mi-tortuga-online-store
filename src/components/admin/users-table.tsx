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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { UserProfile } from "@/lib/types";
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, doc, updateDoc } from 'firebase/firestore';
import { Loader2, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Switch } from '../ui/switch';
import { Label } from '../ui/label';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '../ui/badge';
import type { User as AuthUser } from 'firebase/auth';

export function UsersTable() {
  const firestore = useFirestore();
  const { toast } = useToast();

  const usersCollection = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'users');
  }, [firestore]);

  const { data: users, isLoading, error } = useCollection<UserProfile>(usersCollection);

  const handleRoleChange = async (user: UserProfile, newRole: 'admin' | 'user') => {
    if (!firestore) return;
    const userRef = doc(firestore, 'users', user.uid);
    try {
      await updateDoc(userRef, { role: newRole });
      
      toast({
        title: "Rol Actualizado",
        description: `El rol de ${user.displayName || user.email} ha sido cambiado a ${newRole}.`,
      });
    } catch (e) {
      console.error("Error updating role:", e);
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo actualizar el rol del usuario.",
      });
    }
  };


  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <Loader2 className="animate-spin h-8 w-8" />
        <span className="ml-2">Cargando usuarios...</span>
      </div>
    );
  }

  if (error) {
    return (
        <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error de Permisos</AlertTitle>
            <AlertDescription>
                No se pudieron cargar los usuarios. Por favor, revisa las reglas de seguridad de Firestore e inténtalo de nuevo. El administrador debe tener permiso para listar la colección 'users'.
            </AlertDescription>
        </Alert>
    );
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
            <TableHead className="hidden sm:table-cell">Rol</TableHead>
            <TableHead>Administrador</TableHead>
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
              <TableCell className="hidden sm:table-cell">
                <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                  {user.role === 'admin' ? 'Admin' : 'Usuario'}
                </Badge>
              </TableCell>
              <TableCell>
                 <div className="flex items-center space-x-2">
                    <Switch
                        id={`role-switch-${user.uid}`}
                        checked={user.role === 'admin'}
                        onCheckedChange={(isChecked) => handleRoleChange(user, isChecked ? 'admin' : 'user')}
                        disabled={user.email === 'mitortugaadmin@gmail.com'}
                    />
                    <Label htmlFor={`role-switch-${user.uid}`} className="sr-only">
                        Cambiar rol de {user.displayName}
                    </Label>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
