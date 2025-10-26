import type { UserProfile, Notification } from './types';
import { products } from './data';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';


export const mockUsers: UserProfile[] = [
  {
    uid: 'tQQzAO8TjqMadn3RrTlHaHV3xuz2',
    displayName: 'Carlos Admin',
    email: 'mitortugaadmin@gmail.com',
    photoURL: 'https://images.unsplash.com/photo-1569292316763-0b667e9e960c?w=100&h=100&fit=crop',
    providerId: 'password',
    createdAt: '2024-07-20T12:00:00Z',
    role: 'admin',
  },
  {
    uid: 'user-002',
    displayName: 'Ana Gómez',
    email: 'ana.gomez@example.com',
    photoURL: 'https://images.unsplash.com/photo-1526510747491-58f928ec870f?w=100&h=100&fit=crop',
    providerId: 'google.com',
    createdAt: '2024-07-21T10:30:00Z',
    role: 'user',
  },
  {
    uid: 'user-003',
    displayName: 'Luis Fernández',
    email: 'luis.fernandez@example.com',
    photoURL: 'https://images.unsplash.com/photo-1675526607070-f5cbd71dde92?w=100&h=100&fit=crop',
    providerId: 'password',
    createdAt: '2024-07-22T15:00:00Z',
    role: 'user',
  },
  {
    uid: 'user-004',
    displayName: 'Sofía Castillo',
    email: 'sofia.castillo@example.com',
    photoURL: 'https://images.unsplash.com/photo-1712298682916-fa04c18156b6?w=100&h=100&fit=crop',
    providerId: 'facebook.com',
    createdAt: '2024-07-23T09:00:00Z',
    role: 'user',
  },
];


const generateLowStockNotifications = (): Notification[] => {
    const lowStockProducts = products.filter(p => p.stock <= 4 && p.status === 'active');
    
    return lowStockProducts.map((product, index) => {
        const minutesAgo = (index + 1) * 15;
        const date = new Date(Date.now() - minutesAgo * 60 * 1000).toISOString();

        return {
            id: `notif_low_stock_${product.id}`,
            type: 'low_stock',
            title: 'Alerta de Stock Bajo',
            message: `El producto "${product.name}" tiene solo ${product.stock} unidades restantes. Considera reabastecer.`,
            date: date,
            isRead: index > 2, // Mark some as read for demonstration
            productId: product.id,
        };
    });
};

export const mockNotifications: Notification[] = generateLowStockNotifications().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
