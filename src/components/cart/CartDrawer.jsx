import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, X } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import CartItem from './CartItem';
import CartSummary from './CartSummary';

export default function CartDrawer() {
  const navigate = useNavigate();
  const isCartOpen = useCartStore((s) => s.isCartOpen);
  const closeCart = useCartStore((s) => s.closeCart);
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            aria-label="Carrito de compras"
            className="fixed top-0 right-0 bottom-0 z-[90] flex w-full max-w-md flex-col border-l border-[#2F2FE4]/40 bg-[#080616] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#2F2FE4]/25 p-5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2F2FE4]/25 border border-[#2F2FE4]/60 text-indigo-200">
                  <ShoppingCart className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-white">
                    Tu Carrito
                  </h2>
                  <p className="text-[11px] text-slate-400">
                    {items.reduce((a, b) => a + b.quantity, 0)} artículo(s) · Guardado automáticamente
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Cerrar carrito"
                className="rounded-xl border border-[#2F2FE4]/30 p-2 text-slate-300 hover:bg-[#1A1953] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center px-6">
                  <ShoppingCart className="h-12 w-12 text-[#2F2FE4]/60" />
                  <h3 className="mt-4 font-display text-xl font-bold text-white">
                    Tu carrito está vacío
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-400">
                    Explora el visor 2D/3D de la Agusta Bravo 1000 RR o navega el catálogo para agregar repuestos compatibles.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      closeCart();
                      navigate('/explorador');
                    }}
                    className="mt-5 rounded-xl bg-[#2F2FE4] px-5 py-2.5 text-xs font-bold text-white shadow-neon"
                  >
                    Ir al Explorador de Moto
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeItem}
                  />
                ))
              )}
            </div>

            {items.length > 0 && (
              <CartSummary
                subtotal={subtotal}
                onCheckout={handleCheckout}
                onContinue={closeCart}
                onClear={clearCart}
              />
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
