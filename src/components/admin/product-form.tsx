
'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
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
import type { Product, ProductImage } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Loader2, Trash2, UploadCloud } from "lucide-react";
import { products as mockProducts } from "@/lib/data"; // for categories
import Image from "next/image";
import { useState, useRef } from "react";
import { setDocumentNonBlocking, useFirestore } from "@/firebase";
import { uploadProductImage } from "@/lib/storage";
import { Label } from "@/components/ui/label";
import { collection, doc } from "firebase/firestore";

const imageSchema = z.object({
  id: z.string(),
  url: z.string().url({ message: "Por favor, introduce una URL de imagen válida." }),
  hint: z.string().min(2, { message: "La pista de IA debe tener al menos 2 caracteres." }),
});

const formSchema = z.object({
  name: z.string().min(3, { message: "El nombre debe tener al menos 3 caracteres." }),
  description: z.string().min(10, { message: "La descripción corta debe tener al menos 10 caracteres." }),
  longDescription: z.string().min(20, { message: "La descripción larga debe tener al menos 20 caracteres." }),
  price: z.coerce.number().positive({ message: "El precio debe ser un número positivo." }),
  stock: z.coerce.number().int().min(0, { message: "El stock no puede ser negativo." }),
  category: z.string({ required_error: "Debes seleccionar una categoría." }),
  images: z.array(imageSchema).min(1, { message: "Debes añadir al menos una imagen." }),
  status: z.enum(['active', 'archived']),
  // These fields are not part of the form but needed for the object
  id: z.string().optional(),
  productCode: z.string().optional(),
  rating: z.number().optional(),
  reviews: z.array(z.any()).optional(),
});

type ProductFormValues = z.infer<typeof formSchema>;

interface ProductFormProps {
  initialData?: Product;
}

const categories = [...new Set(mockProducts.map(p => p.category))];

export function ProductForm({ initialData }: ProductFormProps) {
  const { toast } = useToast();
  const router = useRouter();
  const firestore = useFirestore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [newImageUrl, setNewImageUrl] = useState("");
  const [newImageHint, setNewImageHint] = useState("");

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: initialData ? {
      ...initialData,
      images: initialData.images || []
    } : {
      name: "",
      description: "",
      longDescription: "",
      price: 0,
      stock: 0,
      category: "",
      images: [],
      status: "active",
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "images"
  });
  
  const isEditMode = !!initialData;
  const productId = initialData?.id || `prod_${new Date().getTime()}`;


  const handleImageUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setIsUploading(true);
      try {
        const downloadURL = await uploadProductImage(file, productId);
        // When appending, make sure the ID is unique. `field.id` is managed by react-hook-form,
        // but the content needs a unique ID if you use it as a key.
        append({ id: new Date().toISOString(), url: downloadURL, hint: 'imagen subida' });
        toast({
          title: "Imagen Subida",
          description: "La imagen ha sido añadida a la galería del producto.",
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
  
  const handleAddImageUrl = () => {
    if (newImageUrl && newImageHint) {
        try {
            z.string().url().parse(newImageUrl);
            append({ id: new Date().toISOString(), url: newImageUrl, hint: newImageHint });
            setNewImageUrl("");
            setNewImageHint("");
        } catch (error) {
            toast({
                variant: "destructive",
                title: "URL Inválida",
                description: "Por favor, introduce una URL de imagen válida."
            });
        }
    } else {
        toast({
            variant: "destructive",
            title: "Campos Incompletos",
            description: "Por favor, introduce una URL y una pista para la IA."
        });
    }
  };


  function onSubmit(data: ProductFormValues) {
    if (!firestore) return;
    setIsSubmitting(true);
    
    const productData: Product = {
        id: productId,
        productCode: initialData?.productCode || `ID${new Date().getTime()}`,
        name: data.name,
        description: data.description,
        longDescription: data.longDescription,
        price: data.price,
        stock: data.stock,
        category: data.category,
        images: data.images,
        status: data.status,
        rating: initialData?.rating || 0,
        reviews: initialData?.reviews || [],
    };
    
    const productRef = doc(firestore, "products", productId);

    setDocumentNonBlocking(firestore, productRef, productData, { merge: true });

    toast({
      title: `Producto ${isEditMode ? 'Actualizado' : 'Creado'}`,
      description: `El producto "${data.name}" se ha guardado correctamente.`,
    });

    setTimeout(() => {
      setIsSubmitting(false);
      router.push("/admin/inventory");
      router.refresh();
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
              <CardContent className="space-y-4">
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
                 <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Estado</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecciona un estado" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            <SelectItem value="active">Activo</SelectItem>
                            <SelectItem value="archived">Archivado</SelectItem>
                        </SelectContent>
                      </Select>
                       <FormDescription>
                        Los productos archivados no son visibles en la tienda.
                       </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Imágenes del Producto</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label>Añadir Nueva Imagen</Label>
                        <Input 
                            placeholder="URL de la imagen" 
                            value={newImageUrl}
                            onChange={(e) => setNewImageUrl(e.target.value)}
                        />
                        <Input 
                            placeholder="Pista para IA (ej: tortuga de caja)"
                            value={newImageHint}
                            onChange={(e) => setNewImageHint(e.target.value)}
                        />
                         <Button type="button" variant="outline" size="sm" className="w-full" onClick={handleAddImageUrl}>
                            Añadir desde URL
                        </Button>
                    </div>
                     <Input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                        accept="image/png, image/jpeg, image/webp"
                    />
                    <Button type="button" variant="outline" className="w-full" onClick={handleImageUploadClick} disabled={isUploading}>
                        {isUploading ? (
                            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Subiendo...</>
                        ) : (
                            <><UploadCloud className="mr-2 h-4 w-4" /> Subir desde dispositivo</>
                        )}
                    </Button>
                    
                    <FormField
                        control={form.control}
                        name="images"
                        render={() => (
                           <FormItem>
                             {fields.length > 0 && <FormLabel>Galería Actual</FormLabel>}
                             <FormControl>
                                <div className="space-y-2">
                                  {fields.map((image, index) => (
                                      <div key={image.id} className="relative group">
                                          <div className="relative aspect-video w-full rounded-md overflow-hidden border bg-muted">
                                              <Image src={image.url} alt={`Vista previa ${index + 1}`} fill className="object-cover" />
                                          </div>
                                          <Button
                                              type="button"
                                              variant="destructive"
                                              size="icon"
                                              className="absolute top-2 right-2 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                                              onClick={() => remove(index)}
                                          >
                                              <Trash2 className="h-4 w-4" />
                                              <span className="sr-only">Eliminar imagen</span>
                                          </Button>
                                      </div>
                                  ))}
                                </div>
                             </FormControl>
                             <FormMessage />
                           </FormItem>
                        )}
                    />
                </CardContent>
            </Card>
          </div>
        </div>

        <Button type="submit" disabled={isSubmitting || isUploading}>
          {isSubmitting || isUploading ? (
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
