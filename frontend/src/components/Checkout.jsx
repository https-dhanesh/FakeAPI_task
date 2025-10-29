import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCart } from '@/context/CartContext';
import { toast } from "sonner";

export function Checkout({ isFormOpen, onFormOpenChange }) {
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [receipt, setReceipt] = useState(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [receiptName, setReceiptName] = useState('');

  const { cart, checkout, clearCart } = useCart();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email) {
      return toast.error("Please fill out all fields.");
    }

    const receiptData = await checkout({ name, email, cartItems: cart.items });

    if (receiptData) {
      clearCart();
      setReceipt(receiptData);
      setReceiptName(name);
      onFormOpenChange(false);
      setIsReceiptOpen(true);
      setName('');
      setEmail('');
    }
  };

  useEffect(() => {
    if (!isFormOpen) {
      setName('');
      setEmail('');
    }
  }, [isFormOpen]);

  return (
    <>
      <Dialog open={isFormOpen} onOpenChange={onFormOpenChange}>
        <DialogContent className="bg-slate-950 text-gray-200 border-slate-800">
          <DialogHeader>
            <DialogTitle className="text-blue-500 text-2xl">Checkout</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className="bg-slate-900 border-slate-700"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@example.com"
                className="bg-slate-900 border-slate-700"
              />
            </div>
            <DialogFooter>
              <Button type="submit" className="w-full">
                Confirm Order (${cart.total.toFixed(2)})
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {isReceiptOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50">
          <div className="bg-slate-950 text-gray-200 border border-slate-800 rounded-lg p-6 w-full max-w-md shadow-lg relative">
            <h2 className="text-blue-500 text-2xl mb-4 text-center">Receipt</h2>
            
            {receipt ? (
              <div className="space-y-3">
                <p className="text-lg font-semibold text-green-400">{receipt.message}</p>
                <p><strong>Thank you for your order, {receiptName}!</strong></p>
                <p>Order ID: <span className="text-blue-400">{receipt.orderId}</span></p>
                <p>Date: <span>{new Date(receipt.timestamp).toLocaleString()}</span></p>
                <p>
                  Total Paid:
                  <span className="font-bold text-lg text-yellow-400 ml-1">
                    ${receipt.total?.toFixed(2)}
                  </span>
                </p>
                <h4 className="font-semibold pt-2 border-t border-slate-700">Items:</h4>
                <ul className="list-disc list-inside text-gray-400">
                  {receipt.items?.map(item => (
                    <li key={item.id || item.name}>
                      {item.quantity}x {item.name}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="text-gray-400 py-6 text-center">No receipt data available.</p>
            )}

            <button
              onClick={() => setIsReceiptOpen(false)}
              className="absolute top-2 right-3 text-gray-400 hover:text-white text-xl"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </>
  );
}