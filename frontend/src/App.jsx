import React, { useState, useEffect } from 'react';
import { FiShoppingCart, FiLoader } from 'react-icons/fi';
import { ProductCard } from './components/ProductCard';
import { fetchProducts } from './services/api';
import { useCart } from './context/CartContext';
import { Sheet } from "@/components/ui/sheet";
import { CartPanel } from '@/components/CartPanel';
import { CartButton } from '@/components/CartButton';

function App() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setError(null);
        setLoading(true);
        const response = await fetchProducts();
        setProducts(response.data);
      } catch (err) {
        setError('Failed to fetch products. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const renderContent = () => {
    if (loading) {
      return (
        <div className="col-span-full flex justify-center items-center gap-2 text-gray-400">
          <FiLoader className="animate-spin text-2xl" />
          <span>Loading products...</span>
        </div>
      );
    }

    if (error) {
      return <p className="col-span-full text-red-400">{error}</p>;
    }

    return products.map((product) => (
      <ProductCard key={product.id} product={product} />
    ));
  };

  return (
    <Sheet>
    <div className="bg-slate-900 text-gray-200 min-h-screen font-sans">

      <header className="bg-slate-950 shadow-lg sticky top-0 z-50">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="font-bold text-2xl text-blue-500 tracking-tight">
            Vibe Commerce
          </h1>
          <CartButton />
        </nav>
      </header>

      <main className="container mx-auto px-6 py-10">
        <h2
          className="text-4xl font-extrabold text-gray-100 mb-8 pb-3 border-b-4 border-blue-600 inline-block">
          Our Products
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {renderContent()}
        </div>
      </main>
      <CartPanel />
    </div>
    </Sheet>
  );
}

export default App;