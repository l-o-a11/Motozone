import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export const NAV_LINKS = [
  { label: 'Inicio', to: '/' },
  { label: 'Repuestos', to: '/repuestos' },
  { label: 'Marcas', to: '/marcas' },
  { label: 'Explorar moto 3D', to: '/explorador', highlight: true },
  { label: 'Accesorios', to: '/accesorios' },
  { label: 'Ofertas', to: '/ofertas' },
  { label: 'Contacto', to: '/contacto' },
];

export default function Navigation({ mobile = false, onNavigate }) {
  const location = useLocation();

  return (
    <nav
      aria-label="Navegación principal"
      className={
        mobile
          ? 'flex flex-col gap-1.5 py-2'
          : 'hidden xl:flex items-center gap-1'
      }
    >
      {NAV_LINKS.map((item) => {
        const isActive =
          item.to === '/'
            ? location.pathname === '/'
            : location.pathname.startsWith(item.to) ||
              (item.to === '/repuestos' && location.pathname === '/catalogo');

        return (
          <Link
            key={item.label}
            to={item.to}
            onClick={() => onNavigate && onNavigate()}
            className={`relative px-3 py-2 rounded-lg text-sm font-semibold tracking-wide transition-all duration-300 whitespace-nowrap ${
              item.highlight
                ? isActive
                  ? 'bg-[#2F2FE4] text-white border border-[#2F2FE4] shadow-neon'
                  : 'bg-[#2F2FE4]/20 text-white border border-[#2F2FE4]/60 hover:bg-[#2F2FE4] hover:shadow-neon'
                : isActive
                ? 'text-white bg-[#1A1953]/85 border border-[#2F2FE4]/45'
                : 'text-slate-300 hover:text-white hover:bg-[#1A1953]/40'
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
