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
