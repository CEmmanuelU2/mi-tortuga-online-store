import { CartView } from "@/components/cart-view";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckoutForm } from "@/components/checkout-form";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Finalizar Compra - Mi Tortuga Online",
    description: "Completa tu compra de forma segura.",
};


export default function CheckoutPage() {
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

    