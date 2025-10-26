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
import { useUser, useFirestore, useMemoFirebase, setDocumentNonBlocking, addDocumentNonBlocking } from "@/firebase";
import { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { CalendarIcon, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Separator } from "./ui/separator";
import { doc, getDoc, collection } from "firebase/firestore";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { guatemalaData } from "@/lib/guatemala-data";
import { Textarea } from "./ui/textarea";

const departments = Object.keys(guatemalaData);

const formSchema = z.object({
  email: z.string().email({ message: "Correo electrónico inválido." }),
  name: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres." }),
  address: z.string().min(5, { message: "La dirección debe tener al menos 5 caracteres." }),
  departamento: z.string({ required_error: "Por favor, seleccione un departamento." }),
  municipio: z.string({ required_error: "Por favor, seleccione un municipio." }),
  postalCode: z.string().min(4, { message: "El código postal debe tener al menos 4 caracteres." }),
  observaciones: z.string().optional(),
  shippingMethod: z.enum(["capital", "departamentos"], {
    required_error: "Debes seleccionar un método de envío.",
  }),
  deliveryDate: z.date({
    required_error: "Se requiere una fecha de entrega.",
  }),
  cardName: z.string().min(2, { message: "El nombre en la tarjeta debe tener al menos 2 caracteres." }),
  cardNumber: z.string().regex(/^\d{16}$/, "Debe tener 16 dígitos"),
  cardExpiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Formato MM/AA"),
  cardCvc: z.string().regex(/^\d{3,4}$/, "Debe tener 3 o 4 dígitos"),
});

export function CheckoutForm() {
  const { toast } = useToast();
  const router = useRouter();
  const { cart, clearCart } = useCart();
  const { user } = useUser();
  const firestore = useFirestore();

  const [shippingCost, setShippingCost] = useState(0);

  const subtotal = cart.items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );
  
  const freeShippingThreshold = 300;
  const isShippingFree = subtotal >= freeShippingThreshold;
  const finalShippingCost = isShippingFree ? 0 : shippingCost;
  const total = subtotal + finalShippingCost;


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      name: "",
      address: "",
      postalCode: "",
      cardName: "",
      cardNumber: "",
      cardExpiry: "",
      cardCvc: "",
      observaciones: "",
    },
  });

  const selectedShippingMethod = form.watch("shippingMethod");
  const selectedDepartamento = form.watch("departamento") as keyof typeof guatemalaData;
  const municipios = selectedDepartamento ? guatemalaData[selectedDepartamento] : [];

  useEffect(() => {
    let cost = 0;
    if (selectedShippingMethod === "capital") {
        cost = 35;
    } else if (selectedShippingMethod === "departamentos") {
        cost = 55;
    }
    setShippingCost(cost);
  }, [selectedShippingMethod]);

   const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, "users", user.uid);
  }, [firestore, user]);

  useEffect(() => {
    if (user && firestore && userDocRef) {
        const fetchUserData = async () => {
            const docSnap = await getDoc(userDocRef);
            if (docSnap.exists()) {
                const data = docSnap.data();
                form.setValue('email', user.email || data.email || '');
                form.setValue('name', user.displayName || data.displayName || '');
                form.setValue('address', data.address || '');
                if (data.departamento) form.setValue('departamento', data.departamento);
                if (data.municipio) form.setValue('municipio', data.municipio);
                form.setValue('postalCode', data.postalCode || '');
                form.setValue('observaciones', data.observaciones || '');
            } else {
                 form.setValue('email', user.email || '');
                 form.setValue('name', user.displayName || '');
            }
        };
        fetchUserData();
    }
  }, [user, firestore, form, userDocRef]);
  
  // Reset municipio when department changes
  useEffect(() => {
    form.setValue('municipio', '');
  }, [selectedDepartamento, form]);


  function onSubmit(values: z.infer<typeof formSchema>) {
    if (!firestore || !user) return;
    
    toast({
      title: "Procesando Pedido...",
      description: "Por favor espera mientras confirmamos tu orden.",
    });

    // Simulate payment processing
    setTimeout(() => {
        const orderId = `ORD-${Date.now()}`;
        const orderData = {
          id: orderId,
          userId: user.uid,
          date: new Date().toISOString(),
          status: 'Procesando',
          total: total,
          items: cart.items.map(item => ({
            productId: item.product.id,
            name: item.product.name,
            quantity: item.quantity,
            price: item.product.price,
          })),
          shippingInfo: {
            name: values.name,
            address: values.address,
            departamento: values.departamento,
            municipio: values.municipio,
            postalCode: values.postalCode,
          },
          trackingHistory: [
              {
                status: 'Procesando',
                date: new Date().toISOString(),
                time: new Date().toLocaleTimeString('es-GT'),
                description: 'Tu pedido ha sido recibido y está siendo procesado.',
              },
          ],
        };

        // Save order to the user's subcollection
        const userOrderRef = doc(firestore, 'users', user.uid, 'orders', orderId);
        setDocumentNonBlocking(firestore, userOrderRef, orderData);

        // Save a copy to the top-level orders collection for reporting
        const reportOrderRef = doc(firestore, 'orders', orderId);
        setDocumentNonBlocking(firestore, reportOrderRef, orderData);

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
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <FormField
                control={form.control}
                name="departamento"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Departamento</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecciona un departamento" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {departments.map((dept) => (
                          <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="municipio"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Municipio</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value} disabled={!selectedDepartamento}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecciona un municipio" />
                        </Trigger>
                      </FormControl>
                      <SelectContent>
                        {municipios.map((mun) => (
                          <SelectItem key={mun} value={mun}>{mun}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
             <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Dirección (Calle, Avenida, No. de Casa)</FormLabel>
                  <FormControl>
                    <Input placeholder="Ej: 1ra Calle 2-34 Zona 5" {...field} />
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
              name="observaciones"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Observaciones para el repartidor</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Ej: Casa de color verde con portón negro, dejar en garita." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Método de Envío</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <FormField
                control={form.control}
                name="shippingMethod"
                render={({ field }) => (
                    <FormItem className="space-y-3">
                    <FormControl>
                        <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                        >
                        <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4">
                            <FormControl>
                            <RadioGroupItem value="capital" />
                            </FormControl>
                            <div className="flex-1">
                                <FormLabel className="font-normal">
                                    Ciudad Capital - Q35.00
                                </FormLabel>
                                <p className="text-xs text-muted-foreground">
                                    Entrega estimada: 1-2 días hábiles (Guatex, Cargo Expreso)
                                </p>
                            </div>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4">
                            <FormControl>
                            <RadioGroupItem value="departamentos" />
                            </FormControl>
                             <div className="flex-1">
                                <FormLabel className="font-normal">
                                Departamentos - Q55.00
                                </FormLabel>
                                <p className="text-xs text-muted-foreground">
                                    Entrega estimada: 2-3 días hábiles (Forza, Fedex)
                                </p>
                            </div>
                        </FormItem>
                        </RadioGroup>
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />

                <FormField
                control={form.control}
                name="deliveryDate"
                render={({ field }) => (
                    <FormItem className="flex flex-col">
                    <FormLabel>Fecha de Entrega Programada</FormLabel>
                    <Popover>
                        <PopoverTrigger asChild>
                        <FormControl>
                            <Button
                            variant={"outline"}
                            className={cn(
                                "w-full pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground"
                            )}
                            >
                            {field.value ? (
                                format(field.value, "PPP", { locale: es })
                            ) : (
                                <span>Elige una fecha</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                        </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) => {
                                const today = new Date();
                                const twoDaysFromNow = new Date();
                                twoDaysFromNow.setDate(today.getDate() + 1);
                                twoDaysFromNow.setHours(0,0,0,0);

                                const thirtyDaysFromNow = new Date();
                                thirtyDaysFromNow.setDate(today.getDate() + 30);
                                thirtyDaysFromNow.setHours(23,59,59,999);

                                return date < twoDaysFromNow || date > thirtyDaysFromNow;
                            }}
                            initialFocus
                        />
                        </PopoverContent>
                    </Popover>
                    <FormMessage />
                    </FormItem>
                )}
                />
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

        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Resumen Final</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>Q{subtotal.toFixed(2)}</span>
                </div>
                 <div className="flex justify-between">
                    <span className="text-muted-foreground">Envío</span>
                    <span>Q{shippingCost > 0 ? shippingCost.toFixed(2) : (0).toFixed(2)}</span>
                </div>
                {isShippingFree && shippingCost > 0 && (
                    <div className="flex justify-between text-green-600">
                        <span >Descuento por envío gratis</span>
                        <span>-Q{shippingCost.toFixed(2)}</span>
                    </div>
                )}
                <Separator className="my-2" />
                <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>Q{total.toFixed(2)}</span>
                </div>
            </CardContent>
        </Card>

        <Button type="submit" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? <><Loader2 className="animate-spin" /> Procesando...</> : `Pagar Q${total.toFixed(2)}`}
        </Button>
      </form>
    </Form>
  );
}
