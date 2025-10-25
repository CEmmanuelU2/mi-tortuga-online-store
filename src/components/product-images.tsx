
"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface ProductImagesProps {
  productName: string;
  imageUrl: string;
}

// We'll use the main image as a mock gallery
const mockImageGallery = (url: string) => [
  { id: 1, url: url.replace(/seed\/\d+/, 'seed/101') },
  { id: 2, url: url.replace(/seed\/\d+/, 'seed/102') },
  { id: 3, url: url.replace(/seed\/\d+/, 'seed/103') },
  { id: 4, url: url.replace(/seed\/\d+/, 'seed/104') },
];


export function ProductImages({ productName, imageUrl }: ProductImagesProps) {
  const gallery = mockImageGallery(imageUrl);
  const [mainImage, setMainImage] = useState(gallery[0].url);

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
        {gallery.map((image) => (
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
