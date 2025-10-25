import { CartView } from "@/components/cart-view";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Shopping Cart - Mi Tortuga Online",
    description: "Review your items and proceed to checkout.",
};

export default function CartPage() {
    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            <h1 className="text-4xl font-headline font-bold text-center mb-8">Your Shopping Cart</h1>
            <CartView />
        </div>
    )
}
