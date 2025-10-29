import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { CartProvider } from './context/CartContext.jsx';
import { Toaster } from "@/components/ui/sonner";

ReactDOM.createRoot(document.getElementById('root')).render(
    <CartProvider>
      <App />
      <Toaster richColors />
    </CartProvider>
);