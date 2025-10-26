
export type ProductImage = {
  id: string;
  url: string;
  hint: string;
};

export type Product = {
  id: string;
  productCode: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  images: ProductImage[];
  category: string;
  stock: number;
  rating: number;
  status: 'active' | 'archived';
  reviews: {
    id: string;
    user: string;
    avatarUrl: string;
    comment: string;
    rating: number;
  }[];
};

export type UserProfile = {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
  providerId: string;
  createdAt: string;
  status: 'active' | 'blocked';
}

export type CartItem = {
  product: Product;
  quantity: number;
};

export type TrackingHistoryItem = {
    status: string;
    date: string;
    time: string;
    description: string;
};

export type Order = {
    id: string;
    date: string;
    status: string;
    total: number;
    trackingHistory: TrackingHistoryItem[];
};
