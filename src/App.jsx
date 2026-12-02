import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import FluidBackground from './components/layout/FluidBackground';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import CartDrawer from './components/cart/CartDrawer';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Brands from './pages/Brands';
import Accessories from './pages/Accessories';
import OffersPage from './pages/OffersPage';
import Contact from './pages/Contact';
import ProductDetails from './pages/ProductDetails';
import MotorcycleExplorer from './pages/MotorcycleExplorer';
import Checkout from './pages/Checkout';
import { useLenisScroll } from './hooks/useLenisScroll';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppShell() {
  useLenisScroll();

  return (
    <div className="relative min-h-screen bg-[#080616] text-white flex flex-col">
      <ScrollToTop />
      <FluidBackground />
      <Header />
      <CartDrawer />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/repuestos" element={<Catalog />} />
          <Route path="/catalogo" element={<Catalog />} />
          <Route path="/marcas" element={<Brands />} />
          <Route path="/explorador" element={<MotorcycleExplorer />} />
          <Route path="/accesorios" element={<Accessories />} />
          <Route path="/ofertas" element={<OffersPage />} />
          <Route path="/contacto" element={<Contact />} />
          <Route path="/producto/:id" element={<ProductDetails />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
