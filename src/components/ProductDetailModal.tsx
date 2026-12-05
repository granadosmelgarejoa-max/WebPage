import React, { useEffect, useState } from 'react';
import { Check, Ruler, ShoppingBag, X } from 'lucide-react';
import { Product } from '../data/products';
import { ProductVisual } from './ProductVisual';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'specs' | 'sizes'>('specs');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] || 'Única');
      setActiveTab('specs');
      setAddedFeedback(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, selectedSize || product.sizes[0]);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-sky-400/25 bg-[#0B1222] text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalles del producto"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-sky-400/20 bg-[#0F172A] text-slate-300 hover:border-sky-400/50 hover:text-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="border-b border-sky-400/15 bg-[#09101E] p-5 lg:col-span-5 lg:border-b-0 lg:border-r">
            <ProductVisual
              name={product.name}
              imageUrl={product.imageUrl}
              svgVariant={product.svgVariant}
              className="aspect-[4/3] w-full rounded-xl border border-sky-400/15"
            />
            <div className="mt-4 space-y-2 border-t border-sky-400/15 pt-4 text-xs text-slate-400">
              <p>
                <span className="font-semibold text-slate-200">Deporte:</span> {product.sport}
              </p>
              <p>
                <span className="font-semibold text-slate-200">Público:</span>{' '}
                {product.audiences.join(', ')}
              </p>
              <p>
                <span className="font-semibold text-slate-200">Cuidado:</span>{' '}
                {product.careInstructions}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-7">
            <div>
              <p className="text-xs font-semibold tracking-wider text-sky-400">
                {product.category} <span aria-hidden="true">·</span> {product.sport}
              </p>
              <h3 id="pdp-title" className="mt-1.5 pr-10 text-2xl font-extrabold text-white">
                {product.name}
              </h3>

              <div className="mt-3 flex items-baseline gap-3">
                <span className="font-mono text-2xl font-bold text-white tabular-nums">
                  S/ {product.price.toFixed(2)}
                </span>
                <span className="text-xs font-medium text-sky-400">Disponible</span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">{product.description}</p>

              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Selecciona tu talla / versión
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveTab('sizes')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-sky-400 hover:text-sky-300 cursor-pointer"
                  >
                    <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ver guía de tallas</span>
                  </button>
                </div>

                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-h-[40px] rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        selectedSize === size
                          ? 'border-[#38BDF8] bg-[#1677FF] text-white'
                          : 'border-sky-400/20 bg-[#0F172A] text-slate-300 hover:border-sky-400/50 hover:text-white'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-sky-400/15 pt-4">
                <div className="flex items-center gap-4 border-b border-sky-400/15 pb-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveTab('specs')}
                    className={`text-xs font-bold tracking-wide transition-colors cursor-pointer ${
                      activeTab === 'specs' ? 'text-sky-400' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Materiales y confección
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('sizes')}
                    className={`text-xs font-bold tracking-wide transition-colors cursor-pointer ${
                      activeTab === 'sizes' ? 'text-sky-400' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Guía de tallas
                  </button>
                </div>

                {activeTab === 'specs' ? (
                  <ul className="mt-3 space-y-2 text-sm text-slate-300">
                    {product.materials.map((mat) => (
                      <li key={mat} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />
                        <span>{mat}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-3">
                    <p className="mb-2 text-xs font-semibold text-slate-300">
                      {product.sizeGuideTitle}
                    </p>
                    <div className="overflow-x-auto rounded-lg border border-sky-400/20 bg-[#09101E]">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-sky-400/15 text-slate-400">
                            {product.sizeGuideHeaders.map((header) => (
                              <th key={header} className="px-3 py-2 font-semibold">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-sky-400/10 text-slate-200 tabular-nums">
                          {product.sizeGuideRows.map((row) => (
                            <tr key={row.size}>
                              <td className="px-3 py-2 font-semibold text-sky-300">{row.size}</td>
                              <td className="px-3 py-2">{row.specA}</td>
                              <td className="px-3 py-2">{row.specB}</td>
                              <td className="px-3 py-2 text-slate-300">{row.recommended}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-sky-400/15 pt-5">
              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#1677FF] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#2563EB] cursor-pointer whitespace-nowrap"
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Agregado al carrito</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    <span>Agregar al carrito · {selectedSize}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
