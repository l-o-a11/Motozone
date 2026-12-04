import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import ProductDetailsView from '../components/products/ProductDetails';

export default function ProductDetails() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="relative z-10 mx-auto max-w-3xl px-4 pt-36 pb-20 text-center">
        <div className="glass-panel rounded-2xl p-10">
          <h1 className="font-display text-3xl font-bold text-white">
            Producto no encontrado
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            La referencia solicitada no está disponible en el catálogo actual.
          </p>
          <Link
            to="/catalogo"
            className="mt-6 inline-block rounded-xl bg-[#2F2FE4] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-neon"
          >
            Ir al Catálogo
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10">
      <ProductDetailsView product={product} />
    </div>
  );
}
