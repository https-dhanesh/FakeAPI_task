import React from 'react';
import { SheetTrigger } from "@/components/ui/sheet";
import { useCart } from '@/context/CartContext';
import { FiShoppingCart } from 'react-icons/fi';

export const CartButton = () => {
  const { cartCount } = useCart();
  
  return (
    <SheetTrigger asChild>
      <button
        className="flex items-center gap-2 font-semibold text-blue-400 
                   border border-blue-400 px-4 py-2 rounded-lg text-sm
                   transition-all duration-300 ease-in-out
                   hover:bg-blue-500 hover:text-slate-950 hover:shadow-lg hover:shadow-blue-500/50"
      >
        <FiShoppingCart className="text-lg" />
        <span>Cart ({cartCount})</span>
      </button>
    </SheetTrigger>
  );
};