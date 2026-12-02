import React from 'react';

/**
 * Logotipos estilizados monocromáticos en blanco para las 11 marcas de motocicletas.
 */
export default function BrandLogo({ brandId, className = 'h-8 w-auto' }) {
  switch (brandId) {
    case 'mv-agusta':
      return (
        <svg viewBox="0 0 120 40" className={className} fill="none" aria-label="MV Agusta">
          <path
            d="M14 29 L24 10 L33 23 L42 10 L52 29"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="62" cy="20" r="10" stroke="#FFFFFF" strokeWidth="2.2" />
          <path d="M58 25 L62 14 L66 25 M59.5 21.5 H64.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <text x="77" y="24" fill="#FFFFFF" fontSize="11" fontWeight="800" letterSpacing="1.5">
            AGUSTA
          </text>
        </svg>
      );
    case 'honda':
      return (
        <svg viewBox="0 0 120 40" className={className} fill="none" aria-label="Honda">
          <path
            d="M12 27 C18 14, 34 10, 48 11 C40 16, 36 20, 42 27 C30 25, 22 25, 12 27 Z"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            fill="rgba(255,255,255,0.12)"
          />
          <text x="54" y="25" fill="#FFFFFF" fontSize="13" fontWeight="800" letterSpacing="1.8">
            HONDA
          </text>
        </svg>
      );
    case 'yamaha':
      return (
        <svg viewBox="0 0 126 40" className={className} fill="none" aria-label="Yamaha">
          <circle cx="24" cy="20" r="11" stroke="#FFFFFF" strokeWidth="2.2" />
          <path d="M24 11 V28 M16 16 L32 24 M32 16 L16 24" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <text x="41" y="24" fill="#FFFFFF" fontSize="12" fontWeight="800" letterSpacing="1.5">
            YAMAHA
          </text>
        </svg>
      );
    case 'auteco':
      return (
        <svg viewBox="0 0 120 40" className={className} fill="none" aria-label="Auteco">
          <polygon points="14,28 24,10 34,28" stroke="#FFFFFF" strokeWidth="2.4" fill="none" />
          <line x1="18" y1="22" x2="30" y2="22" stroke="#FFFFFF" strokeWidth="2" />
          <text x="40" y="24" fill="#FFFFFF" fontSize="12.5" fontWeight="800" letterSpacing="1.4">
            AUTECO
          </text>
        </svg>
      );
    case 'hero':
      return (
        <svg viewBox="0 0 116 40" className={className} fill="none" aria-label="Hero">
          <path d="M14 10 V30 M28 10 V30 M14 20 L28 16" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
          <text x="38" y="25" fill="#FFFFFF" fontSize="14" fontWeight="800" letterSpacing="2">
            HERO
          </text>
        </svg>
      );
    case 'suzuki':
      return (
        <svg viewBox="0 0 122 40" className={className} fill="none" aria-label="Suzuki">
          <path
            d="M16 14 L28 10 L21 19 L30 26 L18 30 L24 21 Z"
            fill="#FFFFFF"
          />
          <text x="38" y="24" fill="#FFFFFF" fontSize="13" fontWeight="800" letterSpacing="1.6">
            SUZUKI
          </text>
        </svg>
      );
    case 'kawasaki':
      return (
        <svg viewBox="0 0 132 40" className={className} fill="none" aria-label="Kawasaki">
          <path d="M14 11 V29 M26 11 L15 20 L27 29" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <text x="35" y="24" fill="#FFFFFF" fontSize="11.5" fontWeight="800" letterSpacing="1.2">
            KAWASAKI
          </text>
        </svg>
      );
    case 'bajaj':
      return (
        <svg viewBox="0 0 118 40" className={className} fill="none" aria-label="Bajaj">
          <path
            d="M14 12 H25 C29 12 29 19 24 20 C30 21 30 28 24 28 H14 Z"
            stroke="#FFFFFF"
            strokeWidth="2.4"
          />
          <text x="38" y="24" fill="#FFFFFF" fontSize="13" fontWeight="800" letterSpacing="1.8">
            BAJAJ
          </text>
        </svg>
      );
    case 'ktm':
      return (
        <svg viewBox="0 0 110 40" className={className} fill="none" aria-label="KTM">
          <rect x="10" y="9" width="76" height="22" rx="4" stroke="#FFFFFF" strokeWidth="2.2" />
          <text x="48" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900" letterSpacing="3">
            KTM
          </text>
        </svg>
      );
    case 'tvs':
      return (
        <svg viewBox="0 0 114 40" className={className} fill="none" aria-label="TVS">
          <path d="M12 15 C22 10, 32 10, 40 16 C32 17, 24 19, 18 25" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          <text x="44" y="25" fill="#FFFFFF" fontSize="14" fontWeight="900" letterSpacing="2.2">
            TVS
          </text>
        </svg>
      );
    case 'bmw':
    default:
      return (
        <svg viewBox="0 0 124 40" className={className} fill="none" aria-label="BMW Motorrad">
          <circle cx="24" cy="20" r="11" stroke="#FFFFFF" strokeWidth="2.2" />
          <path d="M24 9 V31 M13 20 H35" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M24 20 L24 9 A11 11 0 0 1 35 20 Z" fill="rgba(255,255,255,0.65)" />
          <path d="M24 20 L24 31 A11 11 0 0 1 13 20 Z" fill="rgba(255,255,255,0.65)" />
          <text x="43" y="24" fill="#FFFFFF" fontSize="13" fontWeight="800" letterSpacing="1.8">
            BMW
          </text>
        </svg>
      );
  }
}
