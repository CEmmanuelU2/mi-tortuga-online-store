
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
import { MoreHorizontal, Archive, ArchiveRestore, Trash2, AlertTriangle, Loader2, AlertCircle } from "lucide-react";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

type ActionType = 'archive' | 'delete' | 'restore';

interface ProductAction {
  product: Product;
  action: ActionType;
}

export function InventoryTable() {
  const { toast } = useToast();
  const firestore = useFirestore();
  const [actionToConfirm, setActionToConfirm] = React.useState<ProductAction | null>(null);

  const productsCollection = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'products');
  }, [firestore]);

  const { data: products, isLoading, error } = useCollection<Product>(productsCollection);

  const handleAction = async (product: Product, action: ActionType) => {
    if (!firestore) return;

    if (action === 'archive' || action === 'restore') {
        const newStatus = action === 'archive' ? 'archived' : 'active';
        const productRef = doc(firestore, "products", product.id);
        try {
            await updateDoc(productRef, { status: newStatus });
            toast({
                title: `Producto ${newStatus === 'archived' ? 'Archivado' : 'Restaurado'}`,
                description: `El producto "${product.name}" ha sido ${newStatus === 'archived' ? 'archivado' : 'restaurado'}.`,
            });
        } catch (e) {
             toast({ variant: 'destructive', title: 'Error', description: 'No se pudo actualizar el producto.'})
        }
    } else {
        setActionToConfirm({ product, action });
    }
  };

  const handleConfirmAction = async () => {
    if (!actionToConfirm || !firestore) return;
    
    const { product, action } = actionToConfirm;

    if (action === 'delete') {
      const productRef = doc(firestore, "products", product.id);
      try {
        await deleteDoc(productRef);
        toast({
            title: "Producto Eliminado",
            description: `El producto "${product.name}" ha sido eliminado permanentemente.`,
        });
      } catch(e) {
          toast({ variant: 'destructive', title: 'Error', description: 'No se pudo eliminar el producto.'})
      }
    }
    
    setActionToConfirm(null);
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-40"><Loader2 className="animate-spin h-8 w-8 mr-2" /> Cargando productos...</div>;
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error de Permisos</AlertTitle>
        <AlertDescription>
            No se pudieron cargar los productos. Revisa las reglas de seguridad de Firestore e inténtalo de nuevo.
        </AlertDescription>
      </Alert>
    );
  }
  
  const activeProducts = products?.filter(p => p.status === 'active') || [];
  const archivedProducts = products?.filter(p => p.status === 'archived') || [];

  const alertDialogContent = {
    title: actionToConfirm?.action === 'delete' ? '¿Estás absolutamente seguro?' : 'Confirmar Acción',
    description: actionToConfirm?.action === 'delete' 
      ? `Esta acción no se puede deshacer. Esto eliminará permanentemente el producto "${actionToConfirm.product.name}" de tus servidores.`
      : `¿Estás seguro de que quieres realizar esta acción en "${actionToConfirm?.product.name}"?`,
    actionText: actionToConfirm?.action === 'delete' ? 'Sí, eliminar permanentemente' : 'Confirmar'
  }

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="hidden w-[100px] sm:table-cell">
                <span className="sr-only">Imagen</span>
              </TableHead>
              <TableHead>Nombre</TableHead>
              <TableHead>Código</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="hidden md:table-cell">Stock</TableHead>
              <TableHead>Precio</TableHead>
              <TableHead>
                <span className="sr-only">Acciones</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {activeProducts.map((product) => (
              <TableRow key={product.id}>
                <TableCell className="hidden sm:table-cell">
                  {product.images && product.images.length > 0 ? (
                    <Image
                      alt={product.name}
                      className="aspect-square rounded-md object-cover"
                      height="64"
                      src={product.images[0].url}
                      width="64"
                      data-ai-hint={product.images[0].hint}
                    />
                  ) : (
                     <div className="aspect-square w-16 h-16 rounded-md bg-muted flex items-center justify-center text-xs text-muted-foreground">
                        Sin img.
                     </div>
                  )}
                </TableCell>
                <TableCell className="font-medium">{product.name}</TableCell>
                <TableCell className="text-muted-foreground">{product.productCode}</TableCell>
                 <TableCell>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">Activo</Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                    <div className="flex items-center gap-2">
                        {product.stock <= 4 && (
                            <AlertTriangle className="h-4 w-4 text-destructive" />
                        )}
                        <Badge variant={product.stock <= 4 ? "destructive" : "secondary"}>
                            {product.stock > 0 ? `${product.stock} disponibles` : "Agotado"}
                        </Badge>
                    </div>
                </TableCell>
                <TableCell>Q{product.price.toFixed(2)}</TableCell>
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
                      <DropdownMenuItem asChild>
                        <Link href={`/admin/inventory/edit/${product.id}`}>Editar</Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => handleAction(product, 'archive')}>
                        <Archive className="mr-2 h-4 w-4" />
                        Archivar
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}

            {archivedProducts.length > 0 && (
                <TableRow>
                    <TableCell colSpan={7} className="p-0">
                       <div className="flex items-center gap-4 p-4 bg-muted/50">
                        <Archive className="h-5 w-5 text-muted-foreground" />
                         <h3 className="font-semibold text-muted-foreground">Productos Archivados</h3>
                       </div>
                    </TableCell>
                </TableRow>
            )}

            {archivedProducts.map((product) => (
              <TableRow key={product.id} className="bg-muted/30 hover:bg-muted/50">
                <TableCell className="hidden sm:table-cell">
                  {product.images && product.images.length > 0 ? (
                    <Image
                      alt={product.name}
                      className="aspect-square rounded-md object-cover opacity-60"
                      height="64"
                      src={product.images[0].url}
                      width="64"
                      data-ai-hint={product.images[0].hint}
                    />
                  ) : (
                     <div className="aspect-square w-16 h-16 rounded-md bg-muted flex items-center justify-center text-xs text-muted-foreground">
                        Sin img.
                     </div>
                  )}
                </TableCell>
                <TableCell className="font-medium text-muted-foreground line-through">{product.name}</TableCell>
                <TableCell className="text-muted-foreground">{product.productCode}</TableCell>
                 <TableCell>
                  <Badge variant="outline">Archivado</Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell text-muted-foreground line-through">
                   {product.stock}
                </TableCell>
                <TableCell className="text-muted-foreground line-through">Q{product.price.toFixed(2)}</TableCell>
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
                      <DropdownMenuItem onClick={() => handleAction(product, 'restore')}>
                        <ArchiveRestore className="mr-2 h-4 w-4" />
                        Restaurar
                      </DropdownMenuItem>
                       <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => handleAction(product, 'delete')} className="text-destructive focus:text-destructive">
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
            <AlertDialogAction onClick={handleConfirmAction} className={actionToConfirm?.action === 'delete' ? 'bg-destructive hover:bg-destructive/90' : ''}>
              {alertDialogContent.actionText}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
