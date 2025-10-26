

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
  role: 'admin' | 'user';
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

export type Notification = {
    id: string;
    type: 'low_stock' | 'new_order' | 'system';
    title: string;
    message: string;
    date: string;
    isRead: boolean;
    productId?: string;
}
