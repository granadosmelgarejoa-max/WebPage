import React, { useState } from 'react';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { ProductCategory, PRODUCTS } from '../data/products';

interface HeroSectionProps {
  onSelectCategory: (category: ProductCategory) => void;
  onFocusChatbot: () => void;
}

const CATEGORY_STRIP: Array<{ category: ProductCategory; summary: string }> = [
  { category: 'Entrenamiento', summary: 'Agilidad, bandas y velocidad' },
  { category: 'Balones', summary: 'Fútbol, baloncesto y voleibol' },
  { category: 'Ropa y Uniformes', summary: 'Kits técnicos y personalización' },
  { category: 'Accesorios', summary: 'Maletas, termos y portería' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSelectCategory,
  onFocusChatbot,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="inicio" className="relative pt-10 pb-14 sm:pt-14 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.22em] text-sky-400">
              KRYRON · ARTÍCULOS DEPORTIVOS
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.5rem,4.8vw,4.15rem)] font-extrabold leading-[1.03] tracking-tight text-white [text-wrap:balance]">
              TU PASIÓN TAMBIÉN ES{' '}
              <span className="text-[#38BDF8]">NUESTRA PASIÓN.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Equípate para cada reto. Encuentra artículos deportivos para niños, jóvenes y adultos,
              y recibe orientación con nuestro asistente virtual.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#catalogo"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#1677FF] px-6 py-3 text-sm font-bold tracking-wide text-white transition-all duration-150 hover:bg-[#2563EB] hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <span>EXPLORAR CATÁLOGO</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onFocusChatbot}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-sky-400/50 bg-[#0F172A]/80 px-6 py-3 text-sm font-bold tracking-wide text-sky-200 transition-all duration-150 hover:border-sky-400 hover:bg-[#111C33] hover:text-white cursor-pointer whitespace-nowrap shrink-0"
              >
                <MessageSquare className="h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />
                <span>CONSULTAR AL CHATBOT</span>
              </button>
            </div>

            <p className="mt-8 border-t border-sky-400/15 pt-5 text-sm font-medium text-slate-400">
              Deporte para todas las edades <span aria-hidden="true">·</span> Muévete a tu manera
            </p>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-sky-400/25 bg-[#0F172A]">
              <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden bg-[#09101E]">
                {!imgError ? (
                  <img
                    src="/src/assets/images/hero_kryron_sport_1796488223794.jpg"
                    alt="Equipamiento deportivo profesional KRYRON con balón termosellado, camiseta técnica y conos de agilidad"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1324] via-[#0F172A] to-[#111C33] p-8 text-center">
                    <span className="font-display text-4xl font-extrabold tracking-widest text-sky-400">
                      KRYRON SPORT
                    </span>
                    <span className="mt-2 text-sm text-slate-400">
                      Equipamiento para entrenamiento y competición
                    </span>
                  </div>
                )}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060911]/85 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-sky-400/15 bg-[#0B1222] px-5 py-3.5">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-sky-400">
                    COLECCIÓN ACTIVA
                  </p>
                  <p className="text-sm font-semibold text-white">
                    Línea Pro · Niños, Jóvenes y Adultos
                  </p>
                </div>
                <span className="font-mono text-xs font-medium text-slate-300 tabular-nums">
                  {PRODUCTS.length} Productos en catálogo
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORY_STRIP.map((item) => (
            <button
              key={item.category}
              type="button"
              onClick={() => onSelectCategory(item.category)}
              className="group flex items-center justify-between rounded-xl border border-sky-400/20 bg-[#0F172A]/85 px-5 py-4 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-[#111C33] cursor-pointer"
            >
              <div>
                <p className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors">
                  {item.category}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">{item.summary}</p>
              </div>
              <ArrowRight
                className="h-4 w-4 text-sky-400 transition-transform duration-150 group-hover:translate-x-0.5 shrink-0"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
