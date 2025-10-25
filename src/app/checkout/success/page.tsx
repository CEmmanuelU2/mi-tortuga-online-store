import { Button } from '@/components/ui/button'
import { CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "¡Pedido Confirmado! - Mi Tortuga Online",
    description: "Gracias por tu compra.",
};

export default function CheckoutSuccessPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24 text-center">
        <div className="max-w-2xl mx-auto">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
            <h1 className="mt-6 text-4xl font-headline font-bold">¡Gracias por tu Pedido!</h1>
            <p className="mt-4 text-lg text-muted-foreground">
                Tu pedido ha sido realizado con éxito. Hemos enviado un correo de confirmación con los detalles de tu orden a tu bandeja de entrada.
            </p>
            <div className="mt-8 flex justify-center gap-4">
                <Button asChild>
                    <Link href="/products">Seguir Comprando</Link>
                </Button>
                <Button variant="outline" asChild>
                    <Link href="/account">Ver Historial de Pedidos</Link>
                </Button>
            </div>
        </div>
    </div>
  )
}

    