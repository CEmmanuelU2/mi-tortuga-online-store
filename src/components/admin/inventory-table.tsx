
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
import { MoreHorizontal, Archive, ArchiveRestore, Trash2 } from "lucide-react";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Separator } from '../ui/separator';

interface InventoryTableProps {
  products: Product[];
}

type ActionType = 'archive' | 'delete' | 'restore';

interface ProductAction {
  product: Product;
  action: ActionType;
}

export function InventoryTable({ products: initialProducts }: InventoryTableProps) {
  const { toast } = useToast();
  const [products, setProducts] = React.useState(initialProducts);
  const [actionToConfirm, setActionToConfirm] = React.useState<ProductAction | null>(null);

  const handleAction = (product: Product, action: ActionType) => {
    // For soft actions, we can just update the state directly.
    if (action === 'archive' || action === 'restore') {
        const newStatus = action === 'archive' ? 'archived' : 'active';
        setProducts(prevProducts => 
            prevProducts.map(p => p.id === product.id ? { ...p, status: newStatus } : p)
        );
        toast({
            title: `Producto ${newStatus === 'archived' ? 'Archivado' : 'Restaurado'}`,
            description: `El producto "${product.name}" ha sido ${newStatus === 'archived' ? 'archivado' : 'restaurado'}.`,
        });
    } else {
        // For hard delete, we need confirmation.
        setActionToConfirm({ product, action });
    }
  };

  const handleConfirmAction = () => {
    if (!actionToConfirm) return;
    
    const { product, action } = actionToConfirm;

    if (action === 'delete') {
      setProducts(prevProducts => prevProducts.filter(p => p.id !== product.id));
      toast({
        title: "Producto Eliminado Permanentemente",
        description: `El producto "${product.name}" ha sido eliminado de la base de datos.`,
      });
    }
    
    setActionToConfirm(null);
  };
  
  const activeProducts = products.filter(p => p.status === 'active');
  const archivedProducts = products.filter(p => p.status === 'archived');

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
                 <TableCell>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">Activo</Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  {product.stock > 0 ? (
                      <Badge variant={product.stock < 5 ? "destructive" : "secondary"}>
                          {product.stock} disponibles
                      </Badge>
                  ) : (
                      <Badge variant="destructive">Agotado</Badge>
                  )}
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
                    <TableCell colSpan={6} className="p-0">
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
