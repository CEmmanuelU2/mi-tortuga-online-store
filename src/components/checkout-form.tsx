'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/hooks";
import { VisaIcon } from "./icons/visa";
import { MastercardIcon } from "./icons/mastercard";
import { AmexIcon } from "./icons/amex";
import { PaypalIcon } from "./icons/paypal";
import { useUser } from "@/firebase";
import { useEffect } from "react";

const formSchema = z.object({
  email: z.string().email({ message: "Correo electrónico inválido." }),
  name: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres." }),
  address: z.string().min(5, { message: "La dirección debe tener al menos 5 caracteres." }),
  city: z.string().min(2, { message: "La ciudad debe tener al menos 2 caracteres." }),
  postalCode: z.string().min(4, { message: "El código postal debe tener al menos 4 caracteres." }),
  country: z.string().min(2, { message: "El país debe tener al menos 2 caracteres." }),
  cardName: z.string().min(2, { message: "El nombre en la tarjeta debe tener al menos 2 caracteres." }),
  cardNumber: z.string().regex(/^\d{16}$/, "Debe tener 16 dígitos"),
  cardExpiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Formato MM/AA"),
  cardCvc: z.string().regex(/^\d{3,4}$/, "Debe tener 3 o 4 dígitos"),
});

export function CheckoutForm() {
  const { toast } = useToast();
  const router = useRouter();
  const { clearCart } = useCart();
  const { user } = useUser();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      name: "",
      address: "",
      city: "",
      postalCode: "",
      country: "Guatemala",
      cardName: "",
      cardNumber: "",
      cardExpiry: "",
      cardCvc: "",
    },
  });

  useEffect(() => {
    if (user) {
      form.setValue('email', user.email || '');
      form.setValue('name', user.displayName || '');
      // Potentially pre-fill other fields if they are stored in a user profile document
    }
  }, [user, form]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log("Simulando pago con valores:", values);
    toast({
      title: "Procesando Pago...",
      description: "Por favor espera mientras procesamos tu pago.",
    });
    
    // Simulate API call
    setTimeout(() => {
        clearCart();
        router.push("/checkout/success");
    }, 2000);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Información de Envío</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Correo Electrónico</FormLabel>
                  <FormControl>
                    <Input placeholder="tu@correo.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre Completo</FormLabel>
                  <FormControl>
                    <Input placeholder="Tu Nombre" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Dirección</FormLabel>
                  <FormControl>
                    <Input placeholder="123 Calle de las Tortugas" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormField
                control={form.control}
                name="city"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Ciudad</FormLabel>
                    <FormControl>
                        <Input placeholder="Ciudad de Guatemala" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                 <FormField
                control={form.control}
                name="postalCode"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Código Postal</FormLabel>
                    <FormControl>
                        <Input placeholder="01001" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                 <FormField
                control={form.control}
                name="country"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>País</FormLabel>
                    <FormControl>
                        <Input placeholder="Guatemala" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Detalles de Pago</CardTitle>
            <CardDescription>Todas las transacciones son seguras y encriptadas.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
                <div className="border rounded-md px-3 py-2 flex items-center justify-center bg-muted/50">
                    <VisaIcon className="h-6" />
                </div>
                 <div className="border rounded-md px-3 py-2 flex items-center justify-center bg-muted/50">
                    <MastercardIcon className="h-6" />
                </div>
                 <div className="border rounded-md px-3 py-2 flex items-center justify-center bg-muted/50">
                    <AmexIcon className="h-6" />
                </div>
                <div className="border rounded-md px-3 py-2 flex items-center justify-center bg-muted/50">
                    <PaypalIcon className="h-6" />
                </div>
            </div>
            <FormField
              control={form.control}
              name="cardName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre en la Tarjeta</FormLabel>
                  <FormControl>
                    <Input placeholder="Tu Nombre Completo" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="cardNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Número de Tarjeta</FormLabel>
                  <FormControl>
                    <Input placeholder="•••• •••• •••• ••••" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
                <FormField
                control={form.control}
                name="cardExpiry"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Fecha de Expiración</FormLabel>
                    <FormControl>
                        <Input placeholder="MM/AA" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                 <FormField
                control={form.control}
                name="cardCvc"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>CVC</FormLabel>
                    <FormControl>
                        <Input placeholder="123" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>
          </CardContent>
        </Card>
        <Button type="submit" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? 'Procesando...' : 'Realizar Pedido'}
        </Button>
      </form>
    </Form>
  );
}
