'use client';

import { useCart } from '@/lib/hooks';
import type { CartItem } from '@/lib/types';
import { Button } from './ui/button';
import { Minus, Plus, Trash2 } from 'lucide-react';

export function CartItemControls({ item }: { item: CartItem }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center border rounded-md">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
          disabled={item.quantity <= 1}
        >
          <Minus className="h-4 w-4" />
        </Button>
        <span className="w-8 text-center text-sm">{item.quantity}</span>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
          disabled={item.quantity >= item.product.stock}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
       <Button
        variant="ghost"
        size="icon"
        className="text-muted-foreground hover:text-destructive h-8 w-8"
        onClick={() => removeFromCart(item.product.id)}
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}
