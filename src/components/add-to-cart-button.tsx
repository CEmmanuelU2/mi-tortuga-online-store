"use client";

import { useState } from 'react';
import { useCart } from '@/lib/hooks';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Input } from './ui/input';
import { Minus, Plus } from 'lucide-react';

export function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast({
      title: "Añadido al carrito",
      description: `${quantity} x ${product.name} ha sido añadido a tu carrito.`,
    });
  };

  const handleQuantityChange = (amount: number) => {
    setQuantity((prev) => {
        const newQuantity = prev + amount;
        if (newQuantity < 1) return 1;
        if (newQuantity > product.stock) return product.stock;
        return newQuantity;
    });
  };

  return (
    <div className="flex items-center gap-4">
        <div className="flex items-center border rounded-md">
            <Button variant="ghost" size="icon" className="h-11 rounded-r-none" onClick={() => handleQuantityChange(-1)} disabled={quantity <= 1}>
                <Minus className="h-4 w-4" />
            </Button>
            <Input 
                type="number"
                value={quantity}
                onChange={(e) => {
                    const value = parseInt(e.target.value);
                    if (value > 0 && value <= product.stock) {
                        setQuantity(value)
                    } else if (e.target.value === '') {
                        setQuantity(1)
                    }
                }}
                className="w-16 h-11 text-center border-x-1 border-y-0 rounded-none focus-visible:ring-0"
                min="1"
                max={product.stock}
            />
            <Button variant="ghost" size="icon" className="h-11 rounded-l-none" onClick={() => handleQuantityChange(1)} disabled={quantity >= product.stock}>
                <Plus className="h-4 w-4" />
            </Button>
        </div>
        <Button onClick={handleAddToCart} disabled={product.stock === 0} className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90">
            {product.stock > 0 ? 'Añadir al Carrito' : 'Agotado'}
        </Button>
    </div>
  );
}

    