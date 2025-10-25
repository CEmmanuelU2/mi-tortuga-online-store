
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
import { MoreHorizontal } from "lucide-react";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { useToast } from '@/hooks/use-toast';

interface InventoryTableProps {
  products: Product[];
}

export function InventoryTable({ products }: InventoryTableProps) {
    const { toast } = useToast();

    const handleEdit = (product: Product) => {
        toast({
            title: "Función no implementada",
            description: `La edición para "${product.name}" se implementará próximamente.`,
        });
    };

    const handleDelete = (product: Product) => {
        toast({
            title: "Función no implementada",
            variant: 'destructive',
            description: `La eliminación para "${product.name}" se implementará próximamente.`,
        });
    };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="hidden w-[100px] sm:table-cell">
              <span className="sr-only">Imagen</span>
            </TableHead>
            <TableHead>Nombre</TableHead>
            <TableHead className="hidden md:table-cell">Código</TableHead>
            <TableHead>Categoría</TableHead>
            <TableHead className="hidden md:table-cell">Stock</TableHead>
            <TableHead>Precio</TableHead>
            <TableHead>
              <span className="sr-only">Acciones</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell className="hidden sm:table-cell">
                <Image
                  alt={product.name}
                  className="aspect-square rounded-md object-cover"
                  height="64"
                  src={product.imageUrl}
                  width="64"
                  data-ai-hint={product.imageHint}
                />
              </TableCell>
              <TableCell className="font-medium">{product.name}</TableCell>
               <TableCell className="hidden md:table-cell font-mono text-xs">{product.productCode}</TableCell>
              <TableCell>
                <Badge variant="outline">{product.category}</Badge>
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
                    <DropdownMenuItem onClick={() => handleEdit(product)}>Editar</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleDelete(product)} className="text-destructive">Eliminar</DropdownMenuItem>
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
