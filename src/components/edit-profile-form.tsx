'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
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
import { useFirebase, useUser, useFirestore, useMemoFirebase } from "@/firebase";
import { useEffect, useState } from "react";
import { updateEmail, updateProfile } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { Separator } from "./ui/separator";

const profileFormSchema = z.object({
  displayName: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres." }),
  email: z.string().email({ message: "Por favor, introduce un correo electrónico válido." }),
  address: z.string().optional(),
  city: z.string().optional(),
  postalCode: z.string().optional(),
  country: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

export function EditProfileForm() {
  const { toast } = useToast();
  const { user } = useUser();
  const auth = useFirebase().auth;
  const firestore = useFirestore();
  const [isLoading, setIsLoading] = useState(false);

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, "users", user.uid);
  }, [firestore, user]);


  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      displayName: user?.displayName || "",
      email: user?.email || "",
      address: "",
      city: "",
      postalCode: "",
      country: "",
    },
  });
  
  useEffect(() => {
    if (user && firestore && userDocRef) {
      setIsLoading(true);
      const fetchUserData = async () => {
        const docSnap = await getDoc(userDocRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          form.reset({
            displayName: user.displayName || data.displayName || "",
            email: user.email || data.email || "",
            address: data.address || "",
            city: data.city || "",
            postalCode: data.postalCode || "",
            country: data.country || "Guatemala",
          });
        } else {
             form.reset({
                displayName: user.displayName || "",
                email: user.email || "",
                country: "Guatemala",
            });
        }
        setIsLoading(false);
      };
      fetchUserData();
    }
  }, [user, firestore, form, userDocRef]);


  async function onSubmit(data: ProfileFormValues) {
    if (!auth?.currentUser || !firestore || !userDocRef) {
        toast({ variant: 'destructive', title: 'Error', description: 'No se pudo encontrar la información del usuario.' });
        return;
    }
    setIsLoading(true);
    try {
        // Update profile in Firebase Auth
        if (auth.currentUser.displayName !== data.displayName) {
            await updateProfile(auth.currentUser, { displayName: data.displayName });
        }
        if (auth.currentUser.email !== data.email) {
            await updateEmail(auth.currentUser, data.email);
        }
        
        // Update shipping info in Firestore
        await setDoc(userDocRef, {
            displayName: data.displayName,
            email: data.email,
            address: data.address,
            city: data.city,
            postalCode: data.postalCode,
            country: data.country
        }, { merge: true });

      toast({
        title: "Perfil Actualizado",
        description: "Tu información ha sido guardada correctamente.",
      });
    } catch (error: any) {
      console.error("Error updating profile: ", error);
      toast({
        variant: "destructive",
        title: "¡Uh oh! Algo salió mal.",
        description: error.message || "No se pudo actualizar tu perfil. Puede que necesites volver a iniciar sesión para cambiar tu correo.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  if (isLoading) {
    return <p>Cargando información del perfil...</p>
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Información Personal</CardTitle>
                <CardDescription>Actualiza tu nombre y correo electrónico.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 <FormField
                    control={form.control}
                    name="displayName"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Nombre Completo</FormLabel>
                        <FormControl>
                            <Input placeholder="Tu Nombre Completo" {...field} />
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
                            <Input type="email" placeholder="tu@correo.com" {...field} />
                        </FormControl>
                        <FormDescription>
                            Para cambiar tu correo electrónico, es posible que se te pida volver a iniciar sesión.
                        </FormDescription>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Dirección de Envío</CardTitle>
                <CardDescription>Tu dirección de envío predeterminada para futuras compras.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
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

        <Button type="submit" disabled={isLoading || !form.formState.isDirty}>
          {isLoading ? "Guardando..." : "Guardar Cambios"}
        </Button>
      </form>
    </Form>
  )
}
