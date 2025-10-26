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
import { Loader2, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Switch } from '../ui/switch';
import { Label } from '../ui/label';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '../ui/badge';
import { mockUsers } from '@/lib/mock-data';

export function UsersTable() {
  const { toast } = useToast();
  const [users, setUsers] = React.useState<UserProfile[]>(mockUsers);
  const [isLoading, setIsLoading] = React.useState(true);

  // Simulate loading
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setUsers(mockUsers);
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);
  
  const handleRoleChange = async (userToUpdate: UserProfile, newRole: 'admin' | 'user') => {
    // Simulate updating the role in the local state
    setUsers(currentUsers =>
      currentUsers.map(user =>
        user.uid === userToUpdate.uid ? { ...user, role: newRole } : user
      )
    );
    
    toast({
      title: "Rol Actualizado (Simulación)",
      description: `El rol de ${userToUpdate.displayName || userToUpdate.email} ha sido cambiado a ${newRole}.`,
    });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <Loader2 className="animate-spin h-8 w-8" />
        <span className="ml-2">Cargando usuarios...</span>
      </div>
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
