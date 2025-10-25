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
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import type { Product } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Loader2, UploadCloud } from "lucide-react";
import { products } from "@/lib/data"; // for categories
import Image from "next/image";
import { useState, useRef } from "react";
import { useAuth } from "@/firebase";
import { uploadProfilePicture } from "@/lib/storage";

const formSchema = z.object({
  name: z.string().min(3, { message: "El nombre debe tener al menos 3 caracteres." }),
  description: z.string().min(10, { message: "La descripción corta debe tener al menos 10 caracteres." }),
  longDescription: z.string().min(20, { message: "La descripción larga debe tener al menos 20 caracteres." }),
  price: z.coerce.number().positive({ message: "El precio debe ser un número positivo." }),
  stock: z.coerce.number().int().min(0, { message: "El stock no puede ser negativo." }),
  category: z.string({ required_error: "Debes seleccionar una categoría." }),
  imageUrl: z.string().url({ message: "Por favor, introduce una URL de imagen válida." }),
  imageHint: z.string().min(2, { message: "La pista de IA debe tener al menos 2 caracteres." }),
});

type ProductFormValues = z.infer<typeof formSchema>;

interface ProductFormProps {
  initialData?: Product;
}

const categories = [...new Set(products.map(p => p.category))];

export function ProductForm({ initialData }: ProductFormProps) {
  const { toast } = useToast();
  const router = useRouter();
  const auth = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);


  const form = useForm<ProductFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: initialData || {
      name: "",
      description: "",
      longDescription: "",
      price: 0,
      stock: 0,
      category: "",
      imageUrl: "",
      imageHint: "",
    },
  });
  
  const imageUrl = form.watch("imageUrl");
  const isEditMode = !!initialData;

  const handleImageUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && auth?.currentUser) {
      setIsUploading(true);
      try {
        // We use the user's UID to create a unique folder for their uploads
        const downloadURL = await uploadProfilePicture(file, auth.currentUser.uid);
        form.setValue('imageUrl', downloadURL, { shouldValidate: true });
        toast({
          title: "Imagen Subida",
          description: "La imagen ha sido subida y la URL ha sido actualizada.",
        });
      } catch (error) {
        console.error("Error uploading product image:", error);
        toast({
          variant: "destructive",
          title: "Error al subir la imagen",
          description: "No se pudo subir la imagen. Inténtalo de nuevo.",
        });
      } finally {
        setIsUploading(false);
      }
    }
  };


  function onSubmit(data: ProductFormValues) {
    setIsSubmitting(true);
    console.log("Simulating product submission:", data);

    toast({
      title: `Producto ${isEditMode ? 'Actualizado' : 'Creado'} (Simulación)`,
      description: `El producto "${data.name}" se ha guardado correctamente.`,
    });

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      router.push("/admin/inventory");
      router.refresh(); // To see changes if we were using a real DB
    }, 1500);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Detalles del Producto</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nombre del Producto</FormLabel>
                      <FormControl>
                        <Input placeholder="Ej: Tortuga de Caja Oriental" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Descripción Corta</FormLabel>
                      <FormControl>
                        <Input placeholder="Pequeña y amigable, con un caparazón..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="longDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Descripción Larga</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Describe los cuidados, hábitat, dieta..." rows={6} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Inventario y Precio</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Precio (Q)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="950.00" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="stock"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Cantidad en Stock</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="5" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
          </div>
          
          <div className="lg:col-span-1 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Organización</CardTitle>
              </CardHeader>
              <CardContent>
                 <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Categoría</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecciona una categoría" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {categories.map((cat) => (
                            <SelectItem key={cat} value={cat}>
                              {cat}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Imagen del Producto</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                     <FormField
                        control={form.control}
                        name="imageUrl"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>URL de la Imagen</FormLabel>
                            <FormControl>
                                <Input placeholder="https://images.unsplash.com/..." {...field} />
                            </FormControl>
                             <FormDescription>
                                Pega una URL o sube una imagen.
                            </FormDescription>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <Input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            className="hidden"
                            accept="image/png, image/jpeg, image/webp"
                        />
                        <Button type="button" variant="outline" className="w-full" onClick={handleImageUploadClick} disabled={isUploading}>
                            {isUploading ? (
                                <>
                                 <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                  Subiendo...
                                </>
                            ) : (
                                <>
                                 <UploadCloud className="mr-2 h-4 w-4" />
                                 Subir desde dispositivo
                                </>
                            )}
                        </Button>
                     <FormField
                        control={form.control}
                        name="imageHint"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Pista para IA</FormLabel>
                            <FormControl>
                                <Input placeholder="Ej: tortuga de caja" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    {imageUrl && (
                        <div className="relative aspect-square w-full rounded-md overflow-hidden border bg-muted">
                            <Image src={imageUrl} alt="Vista previa de la imagen del producto" fill className="object-cover" />
                        </div>
                    )}
                </CardContent>
            </Card>
          </div>
        </div>

        <Button type="submit" disabled={isSubmitting || isUploading}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Guardando...
            </>
          ) : (
            isEditMode ? "Guardar Cambios" : "Crear Producto"
          )}
        </Button>
      </form>
    </Form>
  );
}
