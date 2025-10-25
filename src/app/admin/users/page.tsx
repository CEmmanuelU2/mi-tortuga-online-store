
'use client';

import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { collection } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";

const adminEmail = "mitortugaadmin@gmail.com";

type UserProfile = {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  role?: 'admin' | 'user';
}

export default function AdminUsersPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();
  const { toast } = useToast();

  const usersCollectionRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'users');
  }, [firestore]);

  const { data: usersData, isLoading: areUsersLoading } = useCollection<UserProfile>(usersCollectionRef);

  const [users, setUsers] = useState<UserProfile[]>([]);

  useEffect(() => {
    if(usersData) {
      // Add the current admin to the list if they aren't in the collection yet.
      const adminInList = usersData.some(u => u.email === adminEmail);
      let allUsers = [...usersData];

      if (user && !adminInList && user.email === adminEmail) {
        allUsers.push({
          uid: user.uid,
          displayName: user.displayName || 'Admin',
          email: user.email,
          photoURL: user.photoURL || '',
          role: 'admin',
        });
      }

      // We manually manage roles for now.
      const usersWithRoles = allUsers.map(u => ({
        ...u,
        role: u.email === adminEmail ? 'admin' : 'user'
      }));

      setUsers(usersWithRoles);
    }
  }, [usersData, user]);


  useEffect(() => {
    if (!isUserLoading && (!user || user.email !== adminEmail)) {
      router.push('/login?redirect=/admin/users');
    }
  }, [user, isUserLoading, router]);

  const handleRoleChange = (uid: string, newRole: string) => {
    // In a real app, you would call a serverless function here to set a custom claim.
    console.log(`Simulating role change for user ${uid} to ${newRole}`);
    
    setUsers(prevUsers => 
      prevUsers.map(u => u.uid === uid ? { ...u, role: newRole as 'admin' | 'user' } : u)
    );

    toast({
      title: "Rol Actualizado (Simulación)",
      description: `El rol del usuario ha sido cambiado a ${newRole}.`,
    });
  };

  const pageIsLoading = isUserLoading || areUsersLoading;

  if (!pageIsLoading && user?.email !== adminEmail) {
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
            {pageIsLoading ? (
              [...Array(3)].map((_, i) => (
                <TableRow key={i}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Skeleton className="h-10 w-10 rounded-full" />
                      <Skeleton className="h-4 w-24" />
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell"><Skeleton className="h-4 w-40" /></TableCell>
                  <TableCell><Skeleton className="h-6 w-20 rounded-full" /></TableCell>
                  <TableCell className="text-right"><Skeleton className="h-10 w-[140px] rounded-md ml-auto" /></TableCell>
                </TableRow>
              ))
            ) : (
              users.map((u) => (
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
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

