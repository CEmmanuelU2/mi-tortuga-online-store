import { CartView } from "@/components/cart-view";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Carrito de Compras - Mi Tortuga Online",
    description: "Revisa tus artículos y procede al pago.",
};

export default function CartPage() {
    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            <h1 className="text-4xl font-headline font-bold text-center mb-8">Tu Carrito de Compras</h1>
            <CartView />
        </div>
    )
}

    