import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  Bike,
  ChevronRight,
  Wrench,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Navigation from './Navigation';
import { useCartStore } from '../../store/cartStore';
import { PRODUCTS } from '../../data/products';
import { MOTORCYCLE_PARTS } from '../../data/motorcycleParts';
import { BRANDS } from '../../data/brands';
import { MOTORCYCLES } from '../../data/motorcycles';
import { formatCOP } from '../../utils/formatters';

export default function Header() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [garageModalOpen, setGarageModalOpen] = useState(false);
  const searchContainerRef = useRef(null);

  const items = useCartStore((s) => s.items);
  const toggleCart = useCartStore((s) => s.toggleCart);
  const selectedVehicle = useCartStore((s) => s.selectedVehicle);
  const setSelectedPartId = useCartStore((s) => s.setSelectedPartId);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const activeBrand = BRANDS.find((b) => b.id === selectedVehicle.brandId);
  const activeModel = MOTORCYCLES.find((m) => m.id === selectedVehicle.modelId);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { products: [], parts: [] };
    const matchedProducts = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.partBrand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    ).slice(0, 5);
    const matchedParts = MOTORCYCLE_PARTS.filter((pt) =>
      pt.name.toLowerCase().includes(q)
    ).slice(0, 4);
    return { products: matchedProducts, parts: matchedParts };
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchOpen(false);
    navigate(`/repuestos?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#080616]/90 backdrop-blur-xl border-b border-[#2F2FE4]/35 py-2.5 shadow-[0_10px_40px_rgba(8,6,22,0.85)]'
            : 'bg-gradient-to-b from-[#080616]/90 via-[#080616]/55 to-transparent py-4'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            to="/"
            className="group flex items-center gap-2.5 shrink-0"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#2F2FE4] to-[#162E93] shadow-neon transition-transform duration-300 group-hover:scale-105">
              <svg viewBox="0 0 32 32" className="h-6 w-6 text-white" fill="none">
                <path
                  d="M4 21 C9 12, 16 10, 28 11 C23 15, 20 18, 25 22"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle cx="9" cy="22" r="3.5" stroke="currentColor" strokeWidth="2" />
                <circle cx="24" cy="22" r="3.5" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            <div className="leading-none">
              <span className="font-display text-xl font-bold tracking-wider text-white">
                MOTO<span className="text-[#2F2FE4]">ZONE</span>
              </span>
              <span className="ml-1 rounded bg-[#2F2FE4]/25 px-1.5 py-0.5 text-[10px] font-bold tracking-widest text-indigo-200 border border-[#2F2FE4]/40">
                3D
              </span>
              <p className="hidden sm:block text-[10px] font-medium tracking-[0.18em] text-slate-400 uppercase mt-0.5">
                Performance Parts
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <Navigation />

          {/* Smart Search + Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Smart Search Bar */}
            <div ref={searchContainerRef} className="relative hidden md:block">
              <form onSubmit={handleSearchSubmit} className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-indigo-300" />
                <input
                  type="search"
                  value={searchQuery}
                  onFocus={() => setSearchOpen(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  placeholder="Buscar repuesto, SKU o parte..."
                  aria-label="Buscador inteligente de repuestos"
                  className="w-52 lg:w-64 rounded-xl border border-[#2F2FE4]/30 bg-[#1A1953]/45 py-2 pl-9 pr-3 text-xs text-white placeholder-slate-400 outline-none transition-all duration-300 focus:w-72 focus:border-[#2F2FE4] focus:bg-[#1A1953]/80 focus:shadow-neon"
                />
              </form>

              <AnimatePresence>
                {searchOpen && searchQuery.trim().length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="glass-panel absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl p-3 shadow-2xl z-50"
                  >
                    {searchResults.parts.length > 0 && (
                      <div className="mb-2">
                        <p className="px-2 pb-1 text-[10px] font-bold uppercase tracking-widest text-indigo-300">
                          Partes en el Explorador
                        </p>
                        {searchResults.parts.map((pt) => (
                          <button
                            key={pt.id}
                            type="button"
                            onClick={() => {
                              setSelectedPartId(pt.id);
                              setSearchOpen(false);
                              navigate('/explorador');
                            }}
                            className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs text-slate-200 hover:bg-[#2F2FE4]/25"
                          >
                            <span className="flex items-center gap-2 font-medium">
                              <Wrench className="h-3.5 w-3.5 text-[#2F2FE4]" />
                              {pt.name}
                            </span>
                            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                          </button>
                        ))}
                      </div>
                    )}

                    <div>
                      <p className="px-2 pb-1 text-[10px] font-bold uppercase tracking-widest text-indigo-300">
                        Repuestos coincidentes
                      </p>
                      {searchResults.products.length === 0 ? (
                        <p className="px-2.5 py-3 text-xs text-slate-400">
                          No se encontraron repuestos para "{searchQuery}".
                        </p>
                      ) : (
                        <div className="space-y-1">
                          {searchResults.products.map((prod) => (
                            <Link
                              key={prod.id}
                              to={`/producto/${prod.id}`}
                              onClick={() => setSearchOpen(false)}
                              className="flex items-center justify-between rounded-lg px-2.5 py-2 hover:bg-[#2F2FE4]/20"
                            >
                              <div className="min-w-0 pr-2">
                                <p className="truncate text-xs font-semibold text-white">
                                  {prod.name}
                                </p>
                                <p className="text-[11px] text-slate-400">
                                  {prod.partBrand} · {prod.sku}
                                </p>
                              </div>
                              <span className="shrink-0 text-xs font-bold text-indigo-300">
                                {formatCOP(prod.price)}
                              </span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* User / Active Garage Button */}
            <button
              type="button"
              onClick={() => setGarageModalOpen(true)}
              aria-label="Mi Garaje y Perfil de Usuario"
              title="Mi Garaje y Moto Activa"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2F2FE4]/30 bg-[#1A1953]/50 text-slate-200 transition hover:border-[#2F2FE4] hover:text-white hover:shadow-neon"
            >
              <User className="h-4 w-4" />
            </button>

            {/* Cart Button with Dynamic Badge */}
            <button
              type="button"
              onClick={toggleCart}
              aria-label="Abrir carrito de compras"
              className="relative flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-[#2F2FE4] to-[#162E93] px-3.5 text-sm font-bold text-white shadow-neon transition hover:brightness-110 active:scale-95"
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="hidden sm:inline text-xs">Carrito</span>
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#080616] px-1.5 text-[11px] font-extrabold text-indigo-200 border border-[#2F2FE4]/60">
                {totalItems}
              </span>
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Alternar menú móvil"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2F2FE4]/30 bg-[#1A1953]/60 text-white xl:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="xl:hidden border-t border-[#2F2FE4]/25 bg-[#080616]/95 backdrop-blur-xl px-4 pb-5 pt-3"
            >
              <form onSubmit={handleSearchSubmit} className="relative mb-3 md:hidden">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-indigo-300" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar repuesto o SKU..."
                  className="w-full rounded-xl border border-[#2F2FE4]/35 bg-[#1A1953]/50 py-2.5 pl-9 pr-3 text-sm text-white placeholder-slate-400 outline-none focus:border-[#2F2FE4]"
                />
              </form>
              <Navigation mobile onNavigate={() => setMobileMenuOpen(false)} />
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Active Garage / User Quick Modal */}
      <AnimatePresence>
        {garageModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setGarageModalOpen(false)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel w-full max-w-md rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2F2FE4]/25 border border-[#2F2FE4]/60 text-indigo-200">
                    <Bike className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      Mi Garaje Motozone
                    </h3>
                    <p className="text-xs text-slate-400">
                      Perfil local de compatibilidad guardado
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setGarageModalOpen(false)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/70 p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                  Motocicleta seleccionada
                </p>
                <p className="mt-1 font-display text-lg font-bold text-white">
                  {activeBrand?.name} {activeModel?.name}
                </p>
                <p className="text-xs text-slate-300 mt-0.5">
                  Cilindraje: {selectedVehicle.displacement} · Año: {selectedVehicle.year}
                </p>
                <p className="mt-2 text-[11px] text-slate-400">
                  {activeModel?.modelLabel}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setGarageModalOpen(false);
                    navigate('/explorador');
                  }}
                  className="flex-1 rounded-xl bg-gradient-to-r from-[#2F2FE4] to-[#162E93] px-4 py-2.5 text-xs font-bold text-white shadow-neon hover:brightness-110"
                >
                  Ir al Explorador 2D/3D
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setGarageModalOpen(false);
                    navigate('/catalogo');
                  }}
                  className="flex-1 rounded-xl border border-[#2F2FE4]/40 bg-[#1A1953]/60 px-4 py-2.5 text-xs font-bold text-white hover:bg-[#1A1953]"
                >
                  Ver Repuestos Compatibles
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
