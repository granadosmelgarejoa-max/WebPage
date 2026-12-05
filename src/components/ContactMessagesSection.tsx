import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Inbox,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Trash2,
} from 'lucide-react';

export interface SentMessage {
  id: string;
  name: string;
  email: string;
  topic: string;
  teamCount?: string;
  content: string;
  createdAt: string;
  status: 'Enviado' | 'En revisión';
}

const STORAGE_KEY = 'kryron_sent_messages_v1';

const WHATSAPP_URL =
  'https://wa.me/51987654321?text=Hola%20KRYRON,%20quisiera%20consultar%20sobre%20sus%20art%C3%ADculos%20deportivos';
const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61595076654570';
const INSTAGRAM_URL = 'https://www.instagram.com/kryron/';

const TOPICS = [
  'Cotización de uniformes para equipo',
  'Consulta de catálogo y stock',
  'Asesoría de tallas y envíos',
  'Soporte sobre pedido',
];

export const ContactMessagesSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [teamCount, setTeamCount] = useState('');
  const [content, setContent] = useState('');
  const [submittedBanner, setSubmittedBanner] = useState<string | null>(null);
  const [messages, setMessages] = useState<SentMessage[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as SentMessage[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // Ignore storage quota errors
    }
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !content.trim()) return;

    const now = new Date();
    const formattedDate = now.toLocaleTimeString('es-PE', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const newMsg: SentMessage = {
      id: `MSG-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name.trim(),
      email: email.trim(),
      topic,
      teamCount: teamCount.trim() || undefined,
      content: content.trim(),
      createdAt: `Hoy, ${formattedDate}`,
      status: 'Enviado',
    };

    setMessages((prev) => [newMsg, ...prev]);
    setSubmittedBanner(
      `Mensaje #${newMsg.id} registrado correctamente. Queda guardado en tu bandeja de esta sesión.`
    );
    setName('');
    setEmail('');
    setTeamCount('');
    setContent('');
  };

  const handleDeleteMessage = (id: string) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <section id="contacto" className="border-t border-sky-400/10 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-sky-400">
              CONTACTO DIRECTO
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              ATENCIÓN PARA ATLETAS Y CLUBES
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              ¿Necesitas equipar una academia, escuela o torneo corporativo? Escríbenos por nuestros
              canales directos o envía una solicitud de cotización desde el formulario.
            </p>

            <div className="mt-7 space-y-4">
              <div className="flex items-start gap-3.5 rounded-xl border border-sky-400/20 bg-[#0F172A] p-4">
                <Phone className="mt-0.5 h-5 w-5 text-sky-400 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    TELÉFONO Y WHATSAPP DEPORTIVO
                  </p>
                  <p className="mt-0.5 font-mono text-base font-bold text-white tabular-nums">
                    +51 987 654 321
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-sky-400/20 bg-[#0F172A] p-4">
                <Mail className="mt-0.5 h-5 w-5 text-sky-400 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Correo comercial y equipos
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    contacto@kryronsport.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-sky-400/20 bg-[#0F172A] p-4">
                <Clock className="mt-0.5 h-5 w-5 text-sky-400 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Horarios de atención
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-200">
                    Lunes a Viernes: 09:00 – 19:00 h · Sábados: 09:00 – 14:00 h
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-sky-400/20 bg-[#0F172A] p-4">
                <MapPin className="mt-0.5 h-5 w-5 text-sky-400 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Showroom y centro de entregas
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-200">
                    Av. del Deporte 412 · Envíos a todo el país
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Canales directos
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1677FF] px-4 py-2.5 text-xs font-bold tracking-wide text-white transition-colors hover:bg-[#2563EB] whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>WHATSAPP</span>
                  </a>

                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-sky-400/35 bg-[#0F172A] px-4 py-2.5 text-xs font-bold tracking-wide text-sky-300 transition-colors hover:border-sky-400 hover:bg-[#111C33] hover:text-white whitespace-nowrap"
                  >
                    <span>FACEBOOK</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-sky-400/35 bg-[#0F172A] px-4 py-2.5 text-xs font-bold tracking-wide text-sky-300 transition-colors hover:border-sky-400 hover:bg-[#111C33] hover:text-white whitespace-nowrap"
                  >
                    <span>INSTAGRAM</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div id="mensajes" className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl border border-sky-400/25 bg-[#0F172A] p-6 sm:p-7">
              <p className="text-xs font-semibold tracking-[0.2em] text-sky-400">
                MENSAJES Y COTIZACIONES
              </p>
              <h3 className="mt-1.5 text-xl font-bold text-white">
                Envía tu consulta o solicita uniformes personalizados
              </h3>

              {submittedBanner && (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-2.5 rounded-xl border border-sky-400/35 bg-sky-500/10 px-4 py-3 text-xs text-sky-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                  <span>{submittedBanner}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="msg-name" className="mb-1.5 block text-xs font-medium text-slate-300">
                      Nombre completo
                    </label>
                    <input
                      id="msg-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej. Laura Ramírez"
                      className="h-10 w-full rounded-lg border border-sky-400/20 bg-[#09101E] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="msg-email" className="mb-1.5 block text-xs font-medium text-slate-300">
                      Correo electrónico
                    </label>
                    <input
                      id="msg-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="laura@academia.com"
                      className="h-10 w-full rounded-lg border border-sky-400/20 bg-[#09101E] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="msg-topic" className="mb-1.5 block text-xs font-medium text-slate-300">
                      Tipo de consulta
                    </label>
                    <select
                      id="msg-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="h-10 w-full rounded-lg border border-sky-400/20 bg-[#09101E] px-3 text-sm text-white focus:border-sky-400 focus:outline-none"
                    >
                      {TOPICS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="msg-qty" className="mb-1.5 block text-xs font-medium text-slate-300">
                      Cantidad estimada (opcional)
                    </label>
                    <input
                      id="msg-qty"
                      type="text"
                      value={teamCount}
                      onChange={(e) => setTeamCount(e.target.value)}
                      placeholder="Ej. 18 uniformes juveniles"
                      className="h-10 w-full rounded-lg border border-sky-400/20 bg-[#09101E] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="msg-body" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Detalle de tu mensaje
                  </label>
                  <textarea
                    id="msg-body"
                    rows={3}
                    required
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Indica tallas, deporte, club o cualquier duda sobre envío..."
                    className="w-full rounded-lg border border-sky-400/20 bg-[#09101E] p-3.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1677FF] px-6 py-2.5 text-xs font-bold tracking-wide text-white transition-colors hover:bg-[#2563EB] cursor-pointer whitespace-nowrap"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>ENVIAR MENSAJE</span>
                </button>
              </form>
            </div>

            <div className="rounded-2xl border border-sky-400/20 bg-[#0B1222] p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-sky-400/15 pb-3">
                <div className="flex items-center gap-2">
                  <Inbox className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <h4 className="text-sm font-bold text-white">
                    Bandeja de mensajes enviados
                  </h4>
                </div>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  {messages.length} {messages.length === 1 ? 'registro' : 'registros'}
                </span>
              </div>

              {messages.length === 0 ? (
                <p className="py-6 text-center text-xs text-slate-400">
                  Aún no has enviado mensajes en esta sesión. Al enviar una consulta o cotización,
                  aparecerá aquí para tu seguimiento.
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className="rounded-xl border border-sky-400/15 bg-[#0F172A] p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-mono font-semibold text-sky-400">#{msg.id}</span>
                            <span aria-hidden="true" className="text-slate-600">·</span>
                            <span className="font-semibold text-white">{msg.topic}</span>
                            <span aria-hidden="true" className="text-slate-600">·</span>
                            <span className="text-slate-400">{msg.createdAt}</span>
                          </div>
                          <p className="mt-1 text-xs text-slate-400">
                            De: <span className="text-slate-200">{msg.name}</span> ({msg.email})
                            {msg.teamCount ? ` · Cantidad: ${msg.teamCount}` : ''}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-sky-400">{msg.status}</span>
                          <button
                            type="button"
                            onClick={() => handleDeleteMessage(msg.id)}
                            aria-label={`Eliminar mensaje ${msg.id}`}
                            className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-rose-400 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-200">{msg.content}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
