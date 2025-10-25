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

const profileFormSchema = z.object({
  displayName: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres." }),
  email: z.string().email({ message: "Por favor, introduce un correo electrónico válido." }),
  address: z.string().optional(),
  departamento: z.string().optional(),
  municipio: z.string().optional(),
  postalCode: z.string().optional(),
  observaciones: z.string().optional(),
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
      departamento: "",
      municipio: "",
      postalCode: "",
      observaciones: "",
    },
  });

  const selectedDepartamento = form.watch("departamento") as keyof typeof guatemalaData;
  const municipios = selectedDepartamento ? guatemalaData[selectedDepartamento] : [];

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
            departamento: data.departamento || "",
            municipio: data.municipio || "",
            postalCode: data.postalCode || "",
            observaciones: data.observaciones || "",
          });
        } else {
             form.reset({
                displayName: user.displayName || "",
                email: user.email || "",
            });
        }
        setIsLoading(false);
      };
      fetchUserData();
    }
  }, [user, firestore, form, userDocRef]);

  // Reset municipio when department changes
  useEffect(() => {
    if(form.formState.isDirty) {
        form.setValue('municipio', '');
    }
  }, [selectedDepartamento, form]);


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
            departamento: data.departamento,
            municipio: data.municipio,
            postalCode: data.postalCode,
            observaciones: data.observaciones,
        }, { merge: true });

      toast({
        title: "Perfil Actualizado",
        description: "Tu información ha sido guardada correctamente.",
      });
      form.reset(data); // To reset dirty state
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

  if (isLoading && !form.formState.isDirty) {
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <FormField
                        control={form.control}
                        name="departamento"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Departamento</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value || ''}>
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
                             <Select onValueChange={field.onChange} value={field.value || ''} disabled={!selectedDepartamento}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecciona un municipio" />
                                </SelectTrigger>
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

        <Button type="submit" disabled={isLoading || !form.formState.isDirty}>
          {isLoading ? "Guardando..." : "Guardar Cambios"}
        </Button>
      </form>
    </Form>
  )
}
