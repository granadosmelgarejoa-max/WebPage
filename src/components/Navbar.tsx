import React, { useState } from 'react';
import { ExternalLink, Menu, ShoppingBag, X } from 'lucide-react';
import { KryronLogo } from './KryronLogo';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61595076654570';

const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#chatbot', label: 'Chatbot' },
  { href: '#contacto', label: 'Contacto' },
  { href: '#mensajes', label: 'Mensajes' },
];

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-sky-400/15 bg-[#060911]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className="shrink-0 whitespace-nowrap focus-visible:outline-none"
          aria-label="KRYRON Inicio"
        >
          <KryronLogo />
        </a>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-slate-300 transition-colors duration-150 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-sky-400 after:transition-all after:duration-150 hover:after:w-full whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 py-1 text-sm font-semibold text-sky-400 transition-colors duration-150 hover:text-sky-300 whitespace-nowrap shrink-0"
            aria-label="Página oficial de KRYRON en Facebook"
          >
            <span>Facebook</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1677FF] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#2563EB] cursor-pointer whitespace-nowrap shrink-0"
            aria-label={`Abrir carrito con ${cartCount} artículos`}
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Carrito</span>
            <span className="tabular-nums font-mono text-sky-100">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-sky-400/20 bg-[#0F172A] text-slate-200 lg:hidden cursor-pointer"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-sky-400/15 bg-[#0A101D] px-4 py-3 lg:hidden"
          aria-label="Navegación móvil"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-[#111C33] hover:text-sky-400 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="col-span-2 flex min-h-[44px] items-center justify-between rounded-lg border border-sky-400/25 bg-[#0F172A] px-3 py-2 text-sm font-semibold text-sky-400 hover:bg-[#111C33] whitespace-nowrap"
            >
              <span>Facebook Oficial KRYRON</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
