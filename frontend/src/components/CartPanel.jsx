import React, { useState } from 'react';
import { SheetContent, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCart } from '@/context/CartContext';
import { FiShoppingCart, FiPlus, FiMinus } from 'react-icons/fi';
import { Checkout } from './Checkout';

export const CartPanel = () => {
  const { cart, cartCount, updateItemQuantity } = useCart();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  return (
    <SheetContent className="bg-slate-950 text-gray-200 border-slate-800 w-[90vw] sm:w-[540px]">
      <SheetHeader>
        <SheetTitle className="text-blue-500 text-2xl">Your Cart</SheetTitle>
      </SheetHeader>

      {cartCount > 0 ? (
        <div className="flex flex-col h-full py-4">
          <div className="flex-grow overflow-y-auto pr-4">
            {cart.items.map((item) => (
              <div key={item.id} className="flex justify-between items-center py-4 border-b border-slate-800">
                <div>
                  <h4 className="font-semibold line-clamp-1">{item.name}</h4>
                  <p className="text-sm text-gray-400">${item.price} / each</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline" size="icon" className="size-8 text-blue-400 border-slate-700"
                    onClick={() => updateItemQuantity(item.id, item.quantity - 1)}
                  >
                    {item.quantity === 1 ? <FiMinus className="text-red-500" /> : <FiMinus />}
                  </Button>
                  <span className="font-semibold text-lg w-8 text-center">{item.quantity}</span>
                  <Button
                    variant="outline" size="icon" className="size-8 text-blue-400 border-slate-700"
                    onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
                  >
                    <FiPlus />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <SheetFooter className="mt-auto pt-6">
            <div className="w-full space-y-4">
              <div className="flex justify-between items-center text-2xl font-bold">
                <span>Total</span>
                <span className="text-blue-500">${cart.total.toFixed(2)}</span>
              </div>

              <Button
                size="lg"
                className="w-full text-lg"
                onClick={() => setIsCheckoutOpen(true)}
              >
                Proceed to Checkout
              </Button>
            </div>
          </SheetFooter>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-full text-gray-400">
          <FiShoppingCart className="text-6xl mb-4" />
          <h3 className="text-xl font-semibold">Your cart is empty</h3>
          <p>Add some products to get started.</p>
        </div>
      )}

      <Checkout
        isFormOpen={isCheckoutOpen}
        onFormOpenChange={setIsCheckoutOpen}
      />
    </SheetContent>
  );
};