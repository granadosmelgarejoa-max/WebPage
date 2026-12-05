import React, { useMemo } from 'react';
import { Eye, Plus, Search, X } from 'lucide-react';
import {
  AUDIENCES,
  AudienceGroup,
  CATEGORIES,
  Product,
  ProductCategory,
} from '../data/products';
import { ProductVisual } from './ProductVisual';

interface CatalogSectionProps {
  products: Product[];
  selectedCategory: 'Todos' | ProductCategory;
  onSelectCategory: (cat: 'Todos' | ProductCategory) => void;
  selectedAudience: 'Todos' | AudienceGroup;
  onSelectAudience: (aud: 'Todos' | AudienceGroup) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onViewDetails: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  selectedAudience,
  onSelectAudience,
  searchQuery,
  onSearchChange,
  onViewDetails,
  onQuickAdd,
}) => {
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      const matchCategory = selectedCategory === 'Todos' || item.category === selectedCategory;
      const matchAudience =
        selectedAudience === 'Todos' || item.audiences.includes(selectedAudience);
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.sport.toLowerCase().includes(q) ||
        (item.clubOrLine && item.clubOrLine.toLowerCase().includes(q)) ||
        item.category.toLowerCase().includes(q) ||
        item.shortSpec.toLowerCase().includes(q) ||
        item.sizes.some((s) => s.toLowerCase().includes(q));
      return matchCategory && matchAudience && matchQuery;
    });
  }, [products, selectedCategory, selectedAudience, searchQuery]);

  const resetFilters = () => {
    onSelectCategory('Todos');
    onSelectAudience('Todos');
    onSearchChange('');
  };

  return (
    <section id="catalogo" className="border-t border-sky-400/10 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-sky-400">
              CATÁLOGO KRYRON
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              EQUIPAMIENTO PARA CADA DISCIPLINA
            </h2>
          </div>
          <p className="font-mono text-sm text-slate-400 tabular-nums">
            {filteredProducts.length} de {products.length} artículos
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-sky-400/20 bg-[#0F172A]/85 p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filtrar por categoría">
              <button
                type="button"
                onClick={() => onSelectCategory('Todos')}
                className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedCategory === 'Todos'
                    ? 'bg-[#1677FF] text-white'
                    : 'bg-[#09101E] text-slate-300 hover:bg-[#111C33] hover:text-white'
                }`}
              >
                Todos
              </button>
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    selectedCategory === category
                      ? 'bg-[#1677FF] text-white'
                      : 'bg-[#09101E] text-slate-300 hover:bg-[#111C33] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar producto, deporte o talla..."
                aria-label="Buscar productos"
                className="h-10 w-full rounded-lg border border-sky-400/20 bg-[#09101E] pl-10 pr-9 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-sky-400/10 pt-3">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar por público">
              <span className="text-xs font-semibold text-slate-400 mr-1">Público:</span>
              <button
                type="button"
                onClick={() => onSelectAudience('Todos')}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedAudience === 'Todos'
                    ? 'border border-sky-400/60 bg-sky-400/15 text-sky-300'
                    : 'border border-transparent bg-[#09101E] text-slate-400 hover:text-slate-200'
                }`}
              >
                Todos
              </button>
              {AUDIENCES.map((aud) => (
                <button
                  key={aud}
                  type="button"
                  onClick={() => onSelectAudience(aud)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    selectedAudience === aud
                      ? 'border border-sky-400/60 bg-sky-400/15 text-sky-300'
                      : 'border border-transparent bg-[#09101E] text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {aud}
                </button>
              ))}
            </div>

            {(selectedCategory !== 'Todos' || selectedAudience !== 'Todos' || searchQuery) && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-medium text-sky-400 hover:text-sky-300 cursor-pointer whitespace-nowrap"
              >
                Restablecer filtros
              </button>
            )}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-sky-400/20 bg-[#0F172A] px-6 py-14 text-center">
            <p className="text-base font-semibold text-white">
              No encontramos artículos que coincidan con tu búsqueda.
            </p>
            <p className="mt-1.5 text-sm text-slate-400">
              Prueba cambiando el filtro de público, categoría o consulta directamente a Kryron AI.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center rounded-lg bg-[#1677FF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2563EB] cursor-pointer"
            >
              Ver todo el catálogo
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-sky-400/20 bg-[#0F172A] transition-all duration-150 hover:-translate-y-0.5 hover:border-sky-400/45"
              >
                <ProductVisual
                  name={product.name}
                  imageUrl={product.imageUrl}
                  svgVariant={product.svgVariant}
                  className="aspect-[4/3] w-full border-b border-sky-400/15"
                />

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-sky-400">
                      <span>{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-slate-400">{product.audiences.join(' / ')}</span>
                    </div>

                    <h3 className="mt-2 text-lg font-bold leading-snug text-white">
                      {product.name}
                    </h3>

                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                      {product.shortSpec}
                    </p>

                    <p className="mt-3 text-xs text-slate-300">
                      <span className="text-slate-400">Tallas:</span>{' '}
                      <span className="font-medium">{product.sizes.join(', ')}</span>
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-sky-400/15 pt-4">
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-slate-400">
                        Precio
                      </span>
                      <span className="font-mono text-lg font-bold text-white tabular-nums">
                        S/ {product.price.toFixed(2)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onViewDetails(product)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-sky-400/25 bg-[#09101E] px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-400/60 hover:text-white cursor-pointer whitespace-nowrap"
                      >
                        <Eye className="h-3.5 w-3.5 text-sky-400 shrink-0" aria-hidden="true" />
                        <span>Ver detalles</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onQuickAdd(product)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#1677FF] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB] cursor-pointer whitespace-nowrap"
                      >
                        <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Agregar</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
