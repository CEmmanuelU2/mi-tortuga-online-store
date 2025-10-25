'use client';

import { useCart } from '@/lib/hooks';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './ui/sheet';
import { Button } from './ui/button';
import { ShoppingCart } from 'lucide-react';
import { CartView } from './cart-view';
import { useEffect, useState } from 'react';

export function CartSheet() {
  const { cart } = useCart();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  const itemCount = isClient ? cart.items.reduce((sum, item) => sum + item.quantity, 0) : 0;

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <ShoppingCart className="h-5 w-5" />
          {isClient && itemCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-white text-xs">
              {itemCount}
            </span>
          )}
          <span className="sr-only">Abrir carrito</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md flex flex-col">
        <SheetHeader>
          <SheetTitle className="font-headline">Tu Carrito ({itemCount})</SheetTitle>
        </SheetHeader>
        <CartView />
      </SheetContent>
    </Sheet>
  );
}

    