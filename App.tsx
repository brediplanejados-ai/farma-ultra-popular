
import React, { createContext, useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import ProductDetail from './pages/ProductDetail';
import CartPage from './pages/CartPage';
import { useCart } from './store';
import Header from './components/Header';
import Footer from './components/Footer';

// Context to share cart across pages without prop drilling
const CartContext = createContext<ReturnType<typeof useCart> | null>(null);

export const useGlobalCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useGlobalCart must be used within CartProvider");
  return context;
};

const App: React.FC = () => {
  const cartValue = useCart();

  return (
    <CartContext.Provider value={cartValue}>
      <BrowserRouter>
        <div className="min-h-screen bg-white flex flex-col">
          <Header />

          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/category/:id" element={<CategoryPage />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </CartContext.Provider>
  );
};

export default App;
