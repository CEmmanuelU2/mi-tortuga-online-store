
"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { ProductImage } from "@/lib/types";

interface ProductImagesProps {
  productName: string;
  images: ProductImage[];
}

export function ProductImages({ productName, images }: ProductImagesProps) {
  const [mainImage, setMainImage] = useState(images[0]?.url || '/placeholder.svg');

  if (images.length === 0) {
      return (
        <div className="relative aspect-square w-full rounded-lg overflow-hidden border bg-muted flex items-center justify-center">
            <p className="text-muted-foreground">Sin imagen</p>
        </div>
      )
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-square w-full rounded-lg overflow-hidden border bg-muted">
        <Image
          src={mainImage}
          alt={productName || 'Imagen principal del producto'}
          fill
          className="object-contain"
        />
      </div>
      <div className="grid grid-cols-4 gap-4">
        {images.map((image) => (
          <button
            key={image.id}
            onClick={() => setMainImage(image.url)}
            className={cn(
              "relative aspect-square rounded-md overflow-hidden border-2 transition-all",
              mainImage === image.url ? "border-primary" : "border-transparent hover:border-primary/50"
            )}
          >
            <Image
              src={image.url}
              alt={`${productName} miniatura ${image.id}` || 'Miniatura de imagen del producto'}
              fill
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
