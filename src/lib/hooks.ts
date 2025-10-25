'use client';

import { useContext } from 'react';
import { CartContext } from '@/components/cart-provider'; // La ruta a tu contexto

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    // Esto deja de ejecutarse si CartProvider está en el lugar correcto.
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};