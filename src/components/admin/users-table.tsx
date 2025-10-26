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
import { MoreHorizontal, ShieldOff } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { UserProfile } from "@/lib/types";
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, doc, updateDoc } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function UsersTable() {
  const firestore = useFirestore();
  const { toast } = useToast();
  
  const usersCollection = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'users');
  }, [firestore]);

  const { data: users, isLoading, error } = useCollection<UserProfile>(usersCollection);

  const handleToggleBlock = async (user: UserProfile) => {
    if (!firestore) return;
    const userRef = doc(firestore, "users", user.uid);
    const newStatus = user.status === 'active' ? 'blocked' : 'active';
    
    // This is a simulation. In a real app, this would be a server-side action.
    await updateDoc(userRef, { status: newStatus });

    toast({
      title: `Usuario ${newStatus === 'blocked' ? 'Bloqueado' : 'Desbloqueado'}`,
      description: `${user.displayName || user.email} ha sido ${newStatus === 'blocked' ? 'bloqueado' : 'desbloqueado'}.`,
    });
  };

  if (isLoading) {
    return <div className="flex justify-center items-center h-40"><Loader2 className="animate-spin h-8 w-8" /></div>
  }

  if (error) {
    return <div className="text-destructive-foreground bg-destructive p-4 rounded-md">Error al cargar usuarios: {error.message}</div>
  }

  return (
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
          {(users || []).map((user) => (
            <TableRow key={user.uid} className={user.status === 'blocked' ? 'bg-muted/50' : ''}>
              <TableCell className="font-medium">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={user.photoURL ?? undefined} alt={user.displayName ?? ''} />
                    <AvatarFallback>{user.displayName?.charAt(0) || user.email?.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className={`font-semibold ${user.status === 'blocked' ? 'text-muted-foreground' : ''}`}>{user.displayName || "Sin nombre"}</span>
                </div>
              </TableCell>
              <TableCell className={`hidden md:table-cell ${user.status === 'blocked' ? 'text-muted-foreground' : ''}`}>{user.email}</TableCell>
              <TableCell>
                {user.status === 'blocked' ? (
                  <Badge variant="destructive">Bloqueado</Badge>
                ) : (
                  <Badge variant="secondary" className="bg-green-100 text-green-800">Activo</Badge>
                )}
              </TableCell>
              <TableCell className={`hidden md:table-cell ${user.status === 'blocked' ? 'text-muted-foreground' : ''}`}>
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
                    <DropdownMenuItem onClick={() => handleToggleBlock(user)}>
                      <ShieldOff className="mr-2 h-4 w-4" />
                      {user.status === 'blocked' ? 'Desbloquear' : 'Bloquear'}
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