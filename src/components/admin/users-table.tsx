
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
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Trash2, Ban, UserCheck } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import type { UserProfile } from "@/lib/types";
import { useToast } from '@/hooks/use-toast';
import { doc, setDoc, deleteDoc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';

interface UsersTableProps {
  users: UserProfile[];
}

type ActionType = 'block' | 'unblock' | 'delete';

interface UserAction {
  user: UserProfile;
  action: ActionType;
}

export function UsersTable({ users: initialUsers }: UsersTableProps) {
  const { toast } = useToast();
  const firestore = useFirestore();
  const [users, setUsers] = React.useState(initialUsers);
  const [actionToConfirm, setActionToConfirm] = React.useState<UserAction | null>(null);

  React.useEffect(() => {
    setUsers(initialUsers);
  }, [initialUsers]);

  const handleAction = async (user: UserProfile, action: ActionType) => {
    if (action === 'delete') {
      setActionToConfirm({ user, action });
      return;
    }

    if (!firestore) {
        toast({ variant: "destructive", title: "Error", description: "No se pudo conectar a la base de datos."});
        return;
    }

    const newStatus = action === 'block' ? 'blocked' : 'active';
    const userRef = doc(firestore, 'users', user.uid);
    try {
        // This is a simulation. In a real app, you'd have a Cloud Function
        // to disable the user in Firebase Auth. Here we only update Firestore.
        await setDoc(userRef, { status: newStatus }, { merge: true });
        setUsers(prevUsers => 
            prevUsers.map(u => u.uid === user.uid ? { ...u, status: newStatus } : u)
        );
        toast({
            title: `Usuario ${newStatus === 'blocked' ? 'Bloqueado' : 'Desbloqueado'}`,
            description: `El usuario "${user.displayName || user.email}" ha sido ${newStatus === 'blocked' ? 'bloqueado' : 'desbloqueado'} (simulación).`,
        });
    } catch (error) {
        console.error("Error updating user status:", error);
        toast({ variant: "destructive", title: "Error", description: "No se pudo actualizar el estado del usuario."});
    }
  };

  const handleConfirmAction = async () => {
    if (!actionToConfirm || !firestore) return;
    
    const { user, action } = actionToConfirm;

    if (action === 'delete') {
      const userRef = doc(firestore, 'users', user.uid);
      try {
        // This does not delete the user from Firebase Auth, only Firestore.
        await deleteDoc(userRef);
        setUsers(prevUsers => prevUsers.filter(u => u.uid !== user.uid));
        toast({
          title: "Perfil de Usuario Eliminado",
          description: `El perfil de "${user.displayName || user.email}" ha sido eliminado de la base de datos.`,
        });
      } catch (error) {
         console.error("Error deleting user profile:", error);
         toast({ variant: "destructive", title: "Error", description: "No se pudo eliminar el perfil del usuario."});
      }
    }
    
    setActionToConfirm(null);
  };
  
  const activeUsers = users.filter(u => u.status !== 'blocked');
  const blockedUsers = users.filter(u => u.status === 'blocked');

  const alertDialogContent = {
    title: '¿Estás absolutamente seguro?',
    description: `Esta acción no se puede deshacer. Esto eliminará permanentemente el perfil de "${actionToConfirm?.user.displayName || actionToConfirm?.user.email}" de la base de datos, pero no su cuenta de autenticación.`,
    actionText: 'Sí, eliminar permanentemente'
  }

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Usuario</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="hidden md:table-cell">Registrado desde</TableHead>
              <TableHead>
                <span className="sr-only">Acciones</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {activeUsers.map((user) => (
              <TableRow key={user.uid}>
                <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                         <Avatar className="h-9 w-9">
                            {user.photoURL && <AvatarImage src={user.photoURL} alt="Avatar" />}
                            <AvatarFallback>{(user.displayName || user.email || 'U').charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <div className="font-medium">{user.displayName}</div>
                            <div className="text-sm text-muted-foreground">{user.email}</div>
                        </div>
                    </div>
                </TableCell>
                 <TableCell>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">Activo</Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  {new Date(user.createdAt).toLocaleDateString('es-GT', { year: 'numeric', month: 'long', day: 'numeric' })}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                      <DropdownMenuItem onClick={() => handleAction(user, 'block')}>
                        <Ban className="mr-2 h-4 w-4" />
                        Bloquear Usuario
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}

            {blockedUsers.length > 0 && (
                <TableRow>
                    <TableCell colSpan={4} className="p-0">
                       <div className="flex items-center gap-4 p-4 bg-muted/50">
                        <Ban className="h-5 w-5 text-muted-foreground" />
                         <h3 className="font-semibold text-muted-foreground">Usuarios Bloqueados</h3>
                       </div>
                    </TableCell>
                </TableRow>
            )}

            {blockedUsers.map((user) => (
              <TableRow key={user.uid} className="bg-muted/30 hover:bg-muted/50">
                <TableCell className="font-medium text-muted-foreground">
                    <div className="flex items-center gap-3 opacity-60">
                         <Avatar className="h-9 w-9">
                            {user.photoURL && <AvatarImage src={user.photoURL} alt="Avatar" />}
                            <AvatarFallback>{(user.displayName || user.email || 'U').charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <div className="font-medium line-through">{user.displayName}</div>
                            <div className="text-sm text-muted-foreground line-through">{user.email}</div>
                        </div>
                    </div>
                </TableCell>
                 <TableCell>
                  <Badge variant="outline" className="text-destructive border-destructive">Bloqueado</Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell text-muted-foreground line-through">
                   {new Date(user.createdAt).toLocaleDateString('es-GT', { year: 'numeric', month: 'long', day: 'numeric' })}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                      <DropdownMenuItem onClick={() => handleAction(user, 'unblock')}>
                        <UserCheck className="mr-2 h-4 w-4" />
                        Desbloquear
                      </DropdownMenuItem>
                       <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => handleAction(user, 'delete')} className="text-destructive focus:text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Eliminar Perfil
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <AlertDialog open={!!actionToConfirm} onOpenChange={(open) => !open && setActionToConfirm(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{alertDialogContent.title}</AlertDialogTitle>
            <AlertDialogDescription>
              {alertDialogContent.description}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmAction} className={'bg-destructive hover:bg-destructive/90'}>
              {alertDialogContent.actionText}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
