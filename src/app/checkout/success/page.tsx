import { Button } from '@/components/ui/button'
import { CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Order Confirmed! - Mi Tortuga Online",
    description: "Thank you for your purchase.",
};

export default function CheckoutSuccessPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24 text-center">
        <div className="max-w-2xl mx-auto">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
            <h1 className="mt-6 text-4xl font-headline font-bold">Thank You For Your Order!</h1>
            <p className="mt-4 text-lg text-muted-foreground">
                Your order has been placed successfully. A confirmation email with your order details has been sent to your inbox.
            </p>
            <div className="mt-8 flex justify-center gap-4">
                <Button asChild>
                    <Link href="/products">Continue Shopping</Link>
                </Button>
                <Button variant="outline" asChild>
                    <Link href="/account">View Order History</Link>
                </Button>
            </div>
        </div>
    </div>
  )
}
