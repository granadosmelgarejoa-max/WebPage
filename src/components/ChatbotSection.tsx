import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, Bot, Eye, Plus, RotateCcw, Send, User } from 'lucide-react';
import { Product, PRODUCTS } from '../data/products';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  recommendedProductIds?: string[];
}

interface ChatbotSectionProps {
  inputRef: React.RefObject<HTMLInputElement | null>;
  onViewProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const QUICK_PROMPTS = [
  'Busco kit de fútbol de Real Madrid o Barcelona para niño de 9 años',
  '¿Qué equipo recomiendas para entrenar velocidad y agilidad juvenil?',
  'Necesito un balón N.º 5 resistente para césped artificial',
  '¿Qué talla de camiseta adulto me queda si mido 1.78 m?',
];

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    'Hola, soy Kryron AI. Puedo recomendarte kits de clubes, balones, equipamiento de entrenamiento o accesorios según edad y presupuesto, orientarte con tallas exactas y ayudarte a cotizar uniformes para equipos.',
  recommendedProductIds: ['kry-rop-n1', 'kry-ent-a1', 'kry-bal-a1'],
};

export const ChatbotSection: React.FC<ChatbotSectionProps> = ({
  inputRef,
  onViewProduct,
  onAddToCart,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, isLoading]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    setErrorMsg(null);
    const userMessage: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    const nextHistory = [...messages, userMessage];
    setMessages(nextHistory);
    setInput('');
    setIsLoading(true);

    try {
      const payload = nextHistory
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: payload }),
      });

      const data = (await res.json()) as {
        reply?: string;
        recommendedProductIds?: string[];
        error?: string;
      };

      if (!res.ok) {
        throw new Error(data.error || 'No se pudo obtener respuesta de Kryron AI.');
      }

      const assistantMessage: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: data.reply || '¿En qué más puedo orientarte?',
        recommendedProductIds: data.recommendedProductIds || [],
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Error de conexión al consultar con Kryron AI.';
      setErrorMsg(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleResetChat = () => {
    setMessages([INITIAL_MESSAGE]);
    setErrorMsg(null);
  };

  return (
    <section id="chatbot" className="border-t border-sky-400/10 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-sky-400">
                ASISTENTE VIRTUAL INTELIGENTE
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                KRYRON AI
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Consulta en tiempo real sobre tallas para niños, jóvenes o adultos, comparativas de
                balones, equipamiento de entrenamiento y cotizaciones de uniformes personalizados.
              </p>

              <div className="mt-6 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Consultas rápidas
                </p>
                <div className="flex flex-col gap-2">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      disabled={isLoading}
                      onClick={() => void sendMessage(prompt)}
                      className="rounded-xl border border-sky-400/20 bg-[#0F172A] px-3.5 py-2.5 text-left text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/50 hover:bg-[#111C33] hover:text-white disabled:opacity-50 cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-sky-400/15 bg-[#0B1222] p-4 text-xs text-slate-400">
              Cada recomendación incluye acceso directo para revisar su guía de tallas o añadir el
              producto al carrito.
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="flex h-[560px] flex-col overflow-hidden rounded-2xl border border-sky-400/25 bg-[#0B1222]">
              <div className="flex items-center justify-between border-b border-sky-400/15 bg-[#0F172A] px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1677FF] text-white">
                    <Bot className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">Kryron AI</p>
                    <p className="text-[11px] text-sky-400">
                      Asesoría de catálogo, tallas y equipos
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleResetChat}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/20 bg-[#09101E] px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-sky-400/50 hover:text-white cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reiniciar</span>
                </button>
              </div>

              <div
                ref={scrollContainerRef}
                className="flex-1 space-y-5 overflow-y-auto px-4 py-5 sm:px-6"
              >
                {messages.map((msg) => {
                  const isUser = msg.role === 'user';
                  const recommended = (msg.recommendedProductIds || [])
                    .map((id) => PRODUCTS.find((p) => p.id === id))
                    .filter((p): p is Product => Boolean(p));

                  return (
                    <div
                      key={msg.id}
                      className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      {!isUser && (
                        <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-sky-400/30 bg-[#111C33] text-sky-400">
                          <Bot className="h-3.5 w-3.5" aria-hidden="true" />
                        </div>
                      )}

                      <div className={`max-w-[85%] space-y-3 ${isUser ? 'items-end' : ''}`}>
                        <div
                          className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                            isUser
                              ? 'bg-[#1677FF] text-white'
                              : 'border border-sky-400/20 bg-[#0F172A] text-slate-200'
                          }`}
                        >
                          <p className="whitespace-pre-line">{msg.content}</p>
                        </div>

                        {!isUser && recommended.length > 0 && (
                          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {recommended.map((prod) => (
                              <div
                                key={prod.id}
                                className="flex flex-col justify-between rounded-xl border border-sky-400/20 bg-[#09101E] p-3"
                              >
                                <div>
                                  <p className="text-[11px] font-medium text-sky-400">
                                    {prod.category} · {prod.audiences.join('/')}
                                  </p>
                                  <p className="mt-0.5 text-xs font-bold text-white">{prod.name}</p>
                                  <p className="mt-1 font-mono text-xs font-semibold text-slate-200 tabular-nums">
                                    S/ {prod.price.toFixed(2)}
                                  </p>
                                </div>

                                <div className="mt-3 flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => onViewProduct(prod)}
                                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-md border border-sky-400/25 bg-[#0F172A] px-2.5 py-1.5 text-[11px] font-semibold text-slate-200 hover:border-sky-400/60 hover:text-white cursor-pointer whitespace-nowrap"
                                  >
                                    <Eye className="h-3 w-3 text-sky-400" aria-hidden="true" />
                                    <span>Ver detalles</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => onAddToCart(prod)}
                                    className="inline-flex items-center justify-center gap-1 rounded-md bg-[#1677FF] px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-[#2563EB] cursor-pointer whitespace-nowrap"
                                  >
                                    <Plus className="h-3 w-3" aria-hidden="true" />
                                    <span>Agregar</span>
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {isUser && (
                        <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1E293B] text-slate-200">
                          <User className="h-3.5 w-3.5" aria-hidden="true" />
                        </div>
                      )}
                    </div>
                  );
                })}

                {isLoading && (
                  <div className="flex items-center gap-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-sky-400/30 bg-[#111C33] text-sky-400">
                      <Bot className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <div className="rounded-2xl border border-sky-400/20 bg-[#0F172A] px-4 py-3 text-xs font-medium text-sky-300">
                      Kryron AI está preparando tu recomendación...
                    </div>
                  </div>
                )}

                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-950/40 px-4 py-3 text-xs text-rose-200"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                )}
              </div>

              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2.5 border-t border-sky-400/15 bg-[#0F172A] p-3.5"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isLoading}
                  placeholder="Pregunta por tallas, balones, kits de entrenamiento o uniformes..."
                  aria-label="Escribe tu consulta para Kryron AI"
                  className="h-11 flex-1 rounded-lg border border-sky-400/20 bg-[#09101E] px-4 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#1677FF] px-5 text-xs font-bold text-white transition-colors hover:bg-[#2563EB] disabled:opacity-50 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Enviar</span>
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
