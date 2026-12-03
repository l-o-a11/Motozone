import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ShieldCheck, Globe, Share2 } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

export default function Footer() {
  const apkDownloadUrl = new URL(`${import.meta.env.BASE_URL}downloads/MotoZone.apk`, window.location.origin).toString();
  return (
    <footer
      id="contacto"
      className="relative z-10 mt-24 border-t border-[#2F2FE4]/30 bg-gradient-to-b from-[#080616] via-[#0B0A26] to-[#080616]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {/* Brand Summary */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#2F2FE4] to-[#162E93] shadow-neon">
                <span className="font-display text-sm font-bold text-white">MZ</span>
              </div>
              <span className="font-display text-xl font-bold tracking-wider text-white">
                MOTO<span className="text-[#2F2FE4]">ZONE</span> 3D
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Plataforma e-commerce especializada en repuestos de alto desempeño y accesorios para motocicletas con explorador interactivo por componente.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#2F2FE4]/35 bg-[#1A1953]/40 px-3 py-1.5 text-[11px] text-indigo-200">
              <ShieldCheck className="h-3.5 w-3.5 text-[#2F2FE4]" />
              Catálogo demostrativo separado de inventario real
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-widest text-indigo-200">
              Enlaces Rápidos
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/" className="hover:text-white transition">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/explorador" className="hover:text-white transition">
                  Explorador 2D / 3D Agusta Bravo
                </Link>
              </li>
              <li>
                <Link to="/repuestos" className="hover:text-white transition">
                  Catálogo de Repuestos
                </Link>
              </li>
              <li>
                <Link to="/accesorios" className="hover:text-white transition">
                  Accesorios y Protección
                </Link>
              </li>
              <li>
                <Link to="/ofertas" className="hover:text-white transition">
                  Ofertas Especiales
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="hover:text-white transition">
                  Contacto y Soporte
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support & Contact */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-widest text-indigo-200">
              Atención al Cliente
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#2F2FE4] shrink-0" />
                <span>+57 (604) 444-3010 · Línea Técnica</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#2F2FE4] shrink-0" />
                <span>soporte@motozone3d.demo</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#2F2FE4] shrink-0" />
                <span>Medellín & Bogotá — Envíos nacionales</span>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href="#top"
                aria-label="Sitio Web Motozone"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#2F2FE4]/30 bg-[#1A1953]/50 text-indigo-200 hover:bg-[#2F2FE4] hover:text-white transition"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href="#contacto"
                aria-label="Compartir Motozone"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#2F2FE4]/30 bg-[#1A1953]/50 text-indigo-200 hover:bg-[#2F2FE4] hover:text-white transition"
              >
                <Share2 className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-6 flex w-fit flex-col items-center gap-3 rounded-2xl border border-[#2F2FE4]/30 bg-[#1A1953]/30 p-3">
              <a
                href={apkDownloadUrl}
                download="MotoZone.apk"
                aria-label="Descargar MotoZone APK desde el codigo QR"
                className="rounded-lg bg-white p-1.5 transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F2FE4]"
              >
                <QRCodeSVG
                  value={apkDownloadUrl}
                  size={128}
                  level="M"
                  marginSize={4}
                  title="Codigo QR de descarga directa de MotoZone APK"
                />
              </a>
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-100">Descarga la APK</p>
              <a
                href={apkDownloadUrl}
                download="MotoZone.apk"
                type="application/vnd.android.package-archive"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#2F2FE4] to-[#162E93] px-4 py-2 text-xs font-bold tracking-wide text-white shadow-neon transition hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F2FE4]"
              >
                Descargar APK
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#2F2FE4]/20 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} MOTOZONE 3D. Plataforma e-commerce especializada en repuestos deportivos.
          </p>
          <div className="flex items-center gap-5">
            <a href="#privacidad" onClick={(e) => e.preventDefault()} className="hover:text-indigo-200">
              Políticas de privacidad
            </a>
            <a href="#terminos" onClick={(e) => e.preventDefault()} className="hover:text-indigo-200">
              Términos y condiciones
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
