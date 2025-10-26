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
import { MoreHorizontal, ShieldOff, UserCheck, UserX, Trash2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { UserProfile } from "@/lib/types";
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';

type ActionType = 'block' | 'unblock' | 'delete';

interface UserAction {
  user: UserProfile;
  action: ActionType;
}

export function UsersTable() {
  const { toast } = useToast();
  const firestore = useFirestore();
  
  const usersCollection = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'users');
  }, [firestore]);

  const { data: users, isLoading, error } = useCollection<UserProfile>(usersCollection);

  const [actionToConfirm, setActionToConfirm] = React.useState<UserAction | null>(null);

  const handleAction = (user: UserProfile, action: ActionType) => {
    // For now, we only allow confirming deletion.
    // Block/Unblock would require a backend function to be secure.
    setActionToConfirm({ user, action });
  };

  const handleConfirmAction = async () => {
    if (!actionToConfirm || !firestore) return;

    const { user, action } = actionToConfirm;
    const userDocRef = doc(firestore, "users", user.uid);

    if (action === 'block' || action === 'unblock') {
      const newStatus = action === 'block' ? 'blocked' : 'active';
      try {
        await updateDoc(userDocRef, { status: newStatus });
        toast({
          title: `Usuario ${newStatus === 'blocked' ? 'Bloqueado' : 'Desbloqueado'}`,
          description: `El usuario "${user.displayName || user.email}" ha sido ${newStatus === 'blocked' ? 'bloqueado' : 'desbloqueado'}.`,
        });
      } catch (e: any) {
         toast({ variant: 'destructive', title: 'Error', description: e.message });
      }
    } else if (action === 'delete') {
      try {
        await deleteDoc(userDocRef);
        toast({
          title: "Usuario Eliminado",
          description: `El usuario "${user.displayName || user.email}" ha sido eliminado permanentemente.`,
        });
      } catch (e: any) {
        toast({ variant: 'destructive', title: 'Error', description: e.message });
      }
    }

    setActionToConfirm(null);
  };
  
  if (isLoading) {
    return <div className="flex justify-center items-center h-40"><Loader2 className="animate-spin h-8 w-8" /></div>
  }

  if (error) {
    return <div className="text-destructive-foreground bg-destructive p-4 rounded-md">Error al cargar usuarios: {error.message}</div>
  }

  const activeUsers = users?.filter(u => u.status === 'active') || [];
  const blockedUsers = users?.filter(u => u.status === 'blocked') || [];

  const alertDialogContent = {
    title: actionToConfirm?.action === 'delete' 
      ? '¿Estás absolutamente seguro?' 
      : `Confirmar ${actionToConfirm?.action === 'block' ? 'Bloqueo' : 'Desbloqueo'}`,
    description: actionToConfirm?.action === 'delete' 
      ? `Esta acción no se puede deshacer. Esto eliminará permanentemente al usuario "${actionToConfirm.user.displayName}" de Firestore.`
      : `¿Estás seguro de que quieres ${actionToConfirm?.action === 'block' ? 'bloquear' : 'desbloquear'} a "${actionToConfirm?.user.displayName}"? Esto afectará su capacidad para iniciar sesión.`,
    actionText: actionToConfirm?.action === 'delete' 
      ? 'Sí, eliminar permanentemente' 
      : (actionToConfirm?.action === 'block' ? 'Sí, bloquear' : 'Sí, desbloquear'),
  }

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Usuario</TableHead>
              <TableHead className="hidden md:table-cell">Correo Electrónico</TableHead>
              <TableHead>Estado</TableHead>
               <TableHead className="hidden md:table-cell">Registrado</TableHead>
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
                    <Avatar>
                      <AvatarImage src={user.photoURL ?? undefined} alt={user.displayName ?? ''} />
                      <AvatarFallback>{user.displayName?.charAt(0) || user.email?.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="font-semibold">{user.displayName || "Sin nombre"}</span>
                  </div>
                </TableCell>
                <TableCell className="hidden md:table-cell">{user.email}</TableCell>
                <TableCell>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">Activo</Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Menú de acciones</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                      <DropdownMenuItem onClick={() => handleAction(user, 'block')}>
                        <ShieldOff className="mr-2 h-4 w-4" />
                        Bloquear
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}

            {blockedUsers.length > 0 && (
              <TableRow>
                <TableCell colSpan={5} className="p-0">
                  <div className="flex items-center gap-4 p-4 bg-muted/50">
                    <UserX className="h-5 w-5 text-muted-foreground" />
                    <h3 className="font-semibold text-muted-foreground">Usuarios Bloqueados</h3>
                  </div>
                </TableCell>
              </TableRow>
            )}

            {blockedUsers.map((user) => (
              <TableRow key={user.uid} className="bg-muted/30 hover:bg-muted/50">
                <TableCell className="font-medium text-muted-foreground line-through">
                  <div className="flex items-center gap-3 opacity-70">
                    <Avatar>
                      <AvatarImage src={user.photoURL ?? undefined} alt={user.displayName ?? ''} />
                      <AvatarFallback>{user.displayName?.charAt(0) || user.email?.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="font-semibold">{user.displayName || "Sin nombre"}</span>
                  </div>
                </TableCell>
                <TableCell className="hidden md:table-cell text-muted-foreground line-through">{user.email}</TableCell>
                <TableCell>
                  <Badge variant="outline">Bloqueado</Badge>
                </TableCell>
                 <TableCell className="hidden md:table-cell text-muted-foreground line-through">
                  {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Menú de acciones</span>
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
                        Eliminar Permanentemente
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
            <AlertDialogAction 
              onClick={handleConfirmAction} 
              className={cn(actionToConfirm?.action === 'delete' && 'bg-destructive hover:bg-destructive/90', actionToConfirm?.action === 'block' && 'bg-destructive hover:bg-destructive/90')}
            >
              {alertDialogContent.actionText}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
