'use client';

import { CartView } from "@/components/cart-view";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckoutForm } from "@/components/checkout-form";
import { useUser } from "@/firebase";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

export default function CheckoutPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    // If loading is finished and there's no user, redirect to login
    if (!isUserLoading && !user) {
      router.push('/login?redirect=/checkout');
    }
  }, [user, isUserLoading, router]);

  // Show a loading state while checking for user
  if (isUserLoading || !user) {
    return (
      <div className="container mx-auto px-4 py-8 md:py-12 text-center">
        <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
        <p>Cargando...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="grid lg:grid-cols-2 gap-12">
        <div>
            <h1 className="text-3xl font-headline font-bold mb-6">Pago Seguro</h1>
            <CheckoutForm />
        </div>
        <div className="order-first lg:order-last">
            <Card className="bg-muted/30">
                <CardHeader>
                    <CardTitle className="font-headline">Resumen del Pedido</CardTitle>
                    <CardDescription>Revisa los artículos en tu carrito.</CardDescription>
                </CardHeader>
                <CardContent>
                    <CartView />
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
