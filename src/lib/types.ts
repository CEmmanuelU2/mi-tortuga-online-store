export type Product = {
  id: string;
  productCode: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  imageUrl: string;
  imageHint: string;
  category: string;
  stock: number;
  rating: number;
  reviews: {
    id: string;
    user: string;
    avatarUrl: string;
    comment: string;
    rating: number;
  }[];
};

export type CartItem = {
  product: Product;
  quantity: number;
};

    