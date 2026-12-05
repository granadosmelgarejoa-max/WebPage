import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, Users, X } from 'lucide-react';
import { Product } from '../data/products';

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onClearCart: () => void;
}

interface ConfirmedOrder {
  code: string;
  mode: 'pedido' | 'cotizacion';
  customerName: string;
  teamName?: string;
  total: number;
  itemCount: number;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [checkoutMode, setCheckoutMode] = useState<'pedido' | 'cotizacion'>('pedido');
  const [showForm, setShowForm] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [teamName, setTeamName] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmed, setConfirmed] = useState<ConfirmedOrder | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= 250 ? 0 : 15;
  const total = subtotal + shipping;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.trim()) return;

    const code = `KRY-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmed({
      code,
      mode: checkoutMode,
      customerName: customerName.trim(),
      teamName: teamName.trim() || undefined,
      total,
      itemCount: totalCount,
    });
    onClearCart();
    setShowForm(false);
    setCustomerName('');
    setCustomerEmail('');
    setTeamName('');
    setNotes('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Carrito de compras KRYRON"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-sky-400/25 bg-[#080E1B] text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-sky-400/15 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-sky-400" aria-hidden="true" />
            <h2 className="text-base font-bold text-white">Tu Carrito KRYRON</h2>
            <span className="font-mono text-xs text-slate-400 tabular-nums">({totalCount})</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar carrito"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/20 bg-[#0F172A] text-slate-300 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {confirmed ? (
            <div className="rounded-xl border border-sky-400/30 bg-[#0F172A] p-5">
              <div className="flex items-center gap-2 text-sky-400">
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  {confirmed.mode === 'cotizacion'
                    ? 'Cotización de uniformes registrada'
                    : 'Pedido confirmado'}
                </span>
              </div>
              <h3 className="mt-2 font-mono text-xl font-bold text-white tabular-nums">
                Orden #{confirmed.code}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Gracias, <span className="font-semibold text-white">{confirmed.customerName}</span>.
                {confirmed.teamName
                  ? ` Recibimos la solicitud para el equipo ${confirmed.teamName} (${confirmed.itemCount} artículos).`
                  : ` Registramos tu selección de ${confirmed.itemCount} artículos.`}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-sky-400/15 pt-3 text-sm">
                <span className="text-slate-400">Total estimado</span>
                <span className="font-mono font-bold text-white tabular-nums">
                  S/ {confirmed.total.toFixed(2)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setConfirmed(null)}
                className="mt-5 w-full rounded-lg bg-[#1677FF] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#2563EB] cursor-pointer"
              >
                Seguir explorando
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <ShoppingBag className="h-10 w-10 text-slate-600" aria-hidden="true" />
              <p className="mt-4 text-base font-semibold text-white">Tu carrito está vacío</p>
              <p className="mt-1.5 max-w-xs text-sm text-slate-400">
                Agrega equipamiento de entrenamiento, balones, uniformes de clubes o accesorios para
                simular tu pedido o cotizar kits para tu equipo.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}`}
                  className="rounded-xl border border-sky-400/15 bg-[#0F172A] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-sky-400">
                        {item.product.category} · {item.product.audiences.join('/')}
                      </p>
                      <h3 className="mt-0.5 text-sm font-bold text-white">{item.product.name}</h3>
                      <p className="mt-1 text-xs text-slate-400">Talla: {item.size}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.product.id, item.size)}
                      aria-label={`Eliminar ${item.product.name}`}
                      className="rounded-md p-1.5 text-slate-400 hover:bg-slate-800 hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-lg border border-sky-400/20 bg-[#09101E]">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.product.id, item.size, -1)}
                        aria-label="Restar cantidad"
                        className="flex h-8 w-8 items-center justify-center text-slate-300 hover:text-white cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center font-mono text-xs font-semibold text-white tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.product.id, item.size, 1)}
                        aria-label="Sumar cantidad"
                        className="flex h-8 w-8 items-center justify-center text-slate-300 hover:text-white cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <span className="font-mono text-sm font-bold text-white tabular-nums">
                      S/ {(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}

              {showForm && (
                <form
                  onSubmit={handleCheckoutSubmit}
                  className="mt-4 space-y-3 rounded-xl border border-sky-400/25 bg-[#0F172A] p-4"
                >
                  <div className="flex gap-1.5 rounded-lg bg-[#09101E] p-1">
                    <button
                      type="button"
                      onClick={() => setCheckoutMode('pedido')}
                      className={`flex-1 rounded-md py-1.5 text-xs font-semibold cursor-pointer ${
                        checkoutMode === 'pedido'
                          ? 'bg-[#1677FF] text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Simular pedido
                    </button>
                    <button
                      type="button"
                      onClick={() => setCheckoutMode('cotizacion')}
                      className={`flex-1 rounded-md py-1.5 text-xs font-semibold cursor-pointer ${
                        checkoutMode === 'cotizacion'
                          ? 'bg-[#1677FF] text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Cotizar uniformes
                    </button>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-300">
                      Nombre completo
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ej. Carlos Mendoza"
                      className="h-9 w-full rounded-lg border border-sky-400/20 bg-[#09101E] px-3 text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-300">
                      Correo electrónico
                    </label>
                    <input
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="correo@club.com"
                      className="h-9 w-full rounded-lg border border-sky-400/20 bg-[#09101E] px-3 text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                    />
                  </div>

                  {checkoutMode === 'cotizacion' && (
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-300">
                        Nombre del club / escuela
                      </label>
                      <input
                        type="text"
                        value={teamName}
                        onChange={(e) => setTeamName(e.target.value)}
                        placeholder="Ej. Academia Norte Sub-15"
                        className="h-9 w-full rounded-lg border border-sky-400/20 bg-[#09101E] px-3 text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                      />
                    </div>
                  )}

                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-300">
                      Notas (dorsales, colores o entrega)
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ej. 15 uniformes con dorsales del 1 al 15"
                      className="w-full rounded-lg border border-sky-400/20 bg-[#09101E] p-2.5 text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-lg bg-[#1677FF] py-2.5 text-xs font-bold text-white hover:bg-[#2563EB] cursor-pointer"
                  >
                    {checkoutMode === 'cotizacion'
                      ? 'Confirmar solicitud de cotización'
                      : 'Confirmar pedido simulado'}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        {items.length > 0 && !confirmed && (
          <div className="border-t border-sky-400/15 bg-[#0B1222] px-5 py-4">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal</span>
                <span className="font-mono text-slate-200 tabular-nums">
                  S/ {subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Envío estándar (gratis desde S/ 250)</span>
                <span className="font-mono text-slate-200 tabular-nums">
                  {shipping === 0 ? 'Gratis' : `S/ ${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-sky-400/15 pt-2 text-sm font-bold text-white">
                <span>Total</span>
                <span className="font-mono tabular-nums">S/ {total.toFixed(2)}</span>
              </div>
            </div>

            {!showForm && (
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setCheckoutMode('pedido');
                    setShowForm(true);
                  }}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#1677FF] px-3 py-2 text-xs font-bold text-white hover:bg-[#2563EB] cursor-pointer whitespace-nowrap"
                >
                  Simular pedido
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCheckoutMode('cotizacion');
                    setShowForm(true);
                  }}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-sky-400/35 bg-[#0F172A] px-3 py-2 text-xs font-bold text-sky-300 hover:border-sky-400 hover:text-white cursor-pointer whitespace-nowrap"
                >
                  <Users className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Cotizar equipo</span>
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
};
