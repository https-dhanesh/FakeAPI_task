import React from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useCart } from '@/context/CartContext';

export function ProductCard({ product }) {
    const { addItemToCart } = useCart();

    const handleAddToCart = () => {
        addItemToCart(product.id, 1);
    };
    return (
        <Card className="bg-slate-950 border-slate-800 text-gray-200 flex flex-col justify-between shadow-lg transition-all duration-300 hover:shadow-blue-500/20 hover:border-slate-700">
            <CardHeader className="p-0">
                <div className="aspect-square overflow-hidden rounded-t-lg">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain object-center bg-white p-4"
                    />
                </div>
            </CardHeader>

            <CardContent className="p-4 flex-grow">
                <CardTitle className="text-lg font-bold line-clamp-2 mb-2">
                    {product.name}
                </CardTitle>
            </CardContent>

            <CardFooter className="p-4 flex justify-between items-center">
                <span className="text-2xl font-extrabold text-blue-500">
                    ${product.price}
                </span>

                <Button
                    variant="outline"
                    className="bg-transparent border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-slate-950"
                    onClick={handleAddToCart}>
                    Add to Cart
                </Button>
            </CardFooter>
        </Card>
    );
}