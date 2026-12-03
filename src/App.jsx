import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import FluidBackground from './components/layout/FluidBackground';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import CartDrawer from './components/cart/CartDrawer';
import { useLenisScroll } from './hooks/useLenisScroll';

const Home = lazy(() => import('./pages/Home'));
const Catalog = lazy(() => import('./pages/Catalog'));
const Accessories = lazy(() => import('./pages/Accessories'));
const OffersPage = lazy(() => import('./pages/OffersPage'));
const Contact = lazy(() => import('./pages/Contact'));
const ProductDetails = lazy(() => import('./pages/ProductDetails'));
const MotorcycleExplorer = lazy(() => import('./pages/MotorcycleExplorer'));
const Checkout = lazy(() => import('./pages/Checkout'));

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
        <Suspense fallback={<div className="min-h-[55vh]" aria-live="polite" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/repuestos" element={<Catalog />} />
            <Route path="/catalogo" element={<Catalog />} />
            <Route path="/explorador" element={<MotorcycleExplorer />} />
            <Route path="/accesorios" element={<Accessories />} />
            <Route path="/ofertas" element={<OffersPage />} />
            <Route path="/contacto" element={<Contact />} />
            <Route path="/producto/:id" element={<ProductDetails />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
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
