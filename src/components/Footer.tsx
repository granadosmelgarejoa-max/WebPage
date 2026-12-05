import React from 'react';
import { KryronLogo } from './KryronLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-sky-400/15 bg-[#05080F] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <KryronLogo showSubtitle />
          <p className="mt-3 text-xs text-slate-400">
            Deporte para todas las edades · Muévete a tu manera
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-400" aria-label="Enlaces del pie de página">
          <a href="#inicio" className="hover:text-white transition-colors">
            Inicio
          </a>
          <a href="#catalogo" className="hover:text-white transition-colors">
            Catálogo
          </a>
          <a href="#nosotros" className="hover:text-white transition-colors">
            Nosotros
          </a>
          <a href="#chatbot" className="hover:text-white transition-colors">
            Chatbot
          </a>
          <a href="#contacto" className="hover:text-white transition-colors">
            Contacto
          </a>
          <a href="#mensajes" className="hover:text-white transition-colors">
            Mensajes
          </a>
        </nav>

        <p className="text-xs text-slate-500">
          © 2026 KRYRON Artículos Deportivos.
        </p>
      </div>
    </footer>
  );
};
