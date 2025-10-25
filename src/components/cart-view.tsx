
'use client';

import { useCart } from '@/lib/hooks';
import { Button } from './ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import { CartItemControls } from './cart-item-controls';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export function CartView() {
  const { cart } = useCart();
  const [isClient, setIsClient] = useState(false);
  const pathname = usePathname();
  
  useEffect(() => {
    setIsClient(true);
  }, []);

  const subtotal = cart.items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const isCheckoutPage = pathname === '/checkout';
  
  if (!isClient) {
    return (
       <div className="flex flex-col h-full">
         <div className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Cargando carrito...</p>
        </div>
      </div>
    )
  }

  if (cart.items.length === 0) {
    return (
      <div className="flex flex-col h-full">
         <div className="flex-1 flex flex-col items-center justify-center text-center">
            <h3 className="font-semibold text-lg">Tu carrito está vacío</h3>
            <p className="text-muted-foreground text-sm mt-1">Añade algunos productos para empezar.</p>
            <Button asChild className="mt-4">
                <Link href="/products">Ver Productos</Link>
            </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <ScrollArea className="flex-1 -mx-6">
        <div className="px-6 flex flex-col gap-4">
        {cart.items.map((item) => (
          <div key={item.product.id} className="flex gap-4">
            <div className="relative h-20 w-20 rounded-md overflow-hidden bg-muted">
              {item.product.images && item.product.images.length > 0 && (
                <Image
                  src={item.product.images[0].url}
                  alt={item.product.name || 'Imagen del producto'}
                  fill
                  sizes="80px"
                  className="object-cover"
                  data-ai-hint={item.product.images[0].hint}
                />
              )}
            </div>
            <div className="flex-1 flex flex-col">
              <div>
                <Link href={`/products/${item.product.id}`} className="font-medium hover:underline leading-tight">
                    {item.product.name}
                </Link>
                <p className="text-sm text-muted-foreground">Q{item.product.price.toFixed(2)}</p>
              </div>
              <div className="mt-auto">
                 <CartItemControls item={item} />
              </div>
            </div>
             <div className="text-right">
                <p className="font-semibold">Q{(item.product.price * item.quantity).toFixed(2)}</p>
             </div>
          </div>
        ))}
        </div>
      </ScrollArea>
      <div className="mt-auto pt-4 border-t">
        <div className="flex justify-between font-semibold">
          <span>Subtotal</span>
          <span>Q{subtotal.toFixed(2)}</span>
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          Impuestos y envío calculados al finalizar la compra.
        </p>
        {!isCheckoutPage && (
            <Button asChild className="w-full mt-4 bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/checkout">Proceder al Pago</Link>
            </Button>
        )}
      </div>
    </div>
  );
}
