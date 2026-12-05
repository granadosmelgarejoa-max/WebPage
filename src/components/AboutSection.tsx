import React, { useState } from 'react';
import { Award, Layers, ShieldCheck, Users } from 'lucide-react';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Durabilidad en cada sesión',
    description:
      'Costuras planas reforzadas, látex de alto agarre y polímeros flexibles pensados para uso diario en escuelas, clubes y ligas.',
  },
  {
    icon: Layers,
    title: 'Rendimiento multietapa',
    description:
      'Patronaje anatómico y equipamiento calibrado desde los 6 años hasta categoría adulta competitiva.',
  },
  {
    icon: Users,
    title: 'Uniformes para equipos',
    description:
      'Sublimado de alta definición con escudo, nombre y dorsal desde 10 conjuntos, con tallas combinadas infantiles y adultos.',
  },
  {
    icon: Award,
    title: 'Asesoría deportiva cercana',
    description:
      'Te ayudamos a elegir talla de balón, nivel de resistencia o conjunto exacto según disciplina y superficie.',
  },
];

export const AboutSection: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="nosotros" className="border-t border-sky-400/10 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-sky-400">
              SOBRE KRYRON
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              EQUIPAMIENTO DISEÑADO PARA CRECER CONTIGO EN LA CANCHA
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              En KRYRON creemos que cada entrenamiento cuenta, ya sea el primer partido de un niño
              en su academia o la temporada decisiva de un equipo amateur. Seleccionamos materiales
              resistentes y transpirables que acompañan tu ritmo sin sacrificar comodidad.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-sky-400/15 bg-[#0F172A]/80 p-4"
                  >
                    <Icon className="h-5 w-5 text-sky-400" aria-hidden="true" />
                    <h3 className="mt-2.5 text-sm font-bold text-white">{pillar.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-6">
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-sky-400/25 bg-[#09101E]">
              {!imgFailed ? (
                <img
                  src="/src/assets/images/about_kryron_team_1796488226460.jpg"
                  alt="Atletas jóvenes y adultos entrenando en cancha nocturna con uniformes KRYRON"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full min-h-[260px] w-full object-cover"
                />
              ) : (
                <div className="flex min-h-[280px] h-full w-full items-center justify-center bg-gradient-to-br from-[#0B1324] to-[#111C33] p-8 text-center">
                  <p className="font-display text-2xl font-bold text-sky-300">
                    Comunidad Deportiva KRYRON
                  </p>
                </div>
              )}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060911]/80 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-sky-400/20 bg-[#0F172A] px-4 py-3.5">
                <p className="font-mono text-lg font-bold text-white tabular-nums">6A – XL</p>
                <p className="mt-0.5 text-xs text-slate-400">Tallas para toda edad</p>
              </div>
              <div className="rounded-xl border border-sky-400/20 bg-[#0F172A] px-4 py-3.5">
                <p className="font-mono text-lg font-bold text-sky-400 tabular-nums">10+ kits</p>
                <p className="mt-0.5 text-xs text-slate-400">Uniformes de equipo</p>
              </div>
              <div className="rounded-xl border border-sky-400/20 bg-[#0F172A] px-4 py-3.5">
                <p className="font-mono text-lg font-bold text-white tabular-nums">24–72 h</p>
                <p className="mt-0.5 text-xs text-slate-400">Despacho en stock</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
