"use client";

import { useMemo, useState } from "react";
import { whatsappHref } from "@/lib/contact-links";

const DIAS_SEMANA = ["L", "M", "X", "J", "V", "S", "D"];

const HORARIOS = [
  { label: "Mañana", slots: ["09:00", "10:00", "11:00", "12:00"] },
  { label: "Tarde", slots: ["16:00", "17:00", "18:00", "19:00"] },
];

function startOfDay(date: Date) {
  const copia = new Date(date);
  copia.setHours(0, 0, 0, 0);
  return copia;
}

function buildCalendarDays(year: number, month: number) {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const jsFirstWeekday = new Date(year, month, 1).getDay(); // 0=Dom..6=Sáb
  const firstWeekday = (jsFirstWeekday + 6) % 7; // 0=Lun..6=Dom

  const cells: (Date | null)[] = [];
  for (let i = 0; i < firstWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

function formatFechaLarga(date: Date) {
  return new Intl.DateTimeFormat("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function buildMensaje(nombre: string, fecha: Date | null, hora: string | null) {
  let mensaje = "Hola";
  if (nombre.trim()) mensaje += `, soy ${nombre.trim()}`;
  mensaje += ". Me gustaría agendar una consulta nutricional";
  if (fecha) mensaje += ` para el ${formatFechaLarga(fecha)}`;
  if (hora) mensaje += ` en el horario de las ${hora} hrs`;
  mensaje += fecha || hora ? ". ¿Tienes disponibilidad?" : ".";
  return mensaje;
}

interface AgendarFormProps {
  whatsapp: string;
  className?: string;
  dark?: boolean;
  /** Versión reducida: pensada para convivir junto a la foto del Hero. */
  compact?: boolean;
}

export function AgendarForm({
  whatsapp,
  className = "",
  dark = false,
  compact = false,
}: AgendarFormProps) {
  const hoy = useMemo(() => startOfDay(new Date()), []);
  const [vista, setVista] = useState(() => ({ year: hoy.getFullYear(), month: hoy.getMonth() }));
  const [nombre, setNombre] = useState("");
  const [fecha, setFecha] = useState<Date | null>(null);
  const [hora, setHora] = useState<string | null>(null);

  const dias = useMemo(() => buildCalendarDays(vista.year, vista.month), [vista]);
  const enMesActual = vista.year === hoy.getFullYear() && vista.month === hoy.getMonth();

  const href = whatsappHref(whatsapp, buildMensaje(nombre, fecha, hora));

  const textMuted = dark ? "text-white/50" : "text-ink-soft";
  const border = dark ? "border-white/15" : "border-black/10";
  const inputClasses = dark
    ? `rounded-xl border border-white/20 bg-white/5 text-white placeholder:text-white/50 focus:border-coral focus:outline-none ${compact ? "px-3 py-2 text-xs" : "px-4 py-3 text-sm"}`
    : `rounded-xl border border-black/10 bg-white text-ink placeholder:text-ink-soft/60 focus:border-coral focus:outline-none ${compact ? "px-3 py-2 text-xs" : "px-4 py-3 text-sm"}`;

  const navBtn = compact ? "h-6 w-6 text-sm" : "h-7 w-7 text-base sm:h-8 sm:w-8 sm:text-lg";
  const dayBtn = compact ? "h-7 w-7 text-xs" : "h-8 w-8 text-xs sm:h-9 sm:w-9 sm:text-sm";
  const slotBtn = compact ? "px-2.5 py-1 text-[11px]" : "px-2.5 py-1.5 text-xs sm:px-3";

  return (
    <div
      className={`w-full ${compact ? "max-w-sm" : "max-w-md"} rounded-3xl border ${border} ${dark ? "bg-white/5" : "bg-white"} ${compact ? "p-5" : "p-4 sm:p-6"} ${className}`}
    >
      <input
        type="text"
        value={nombre}
        onChange={(event) => setNombre(event.target.value)}
        placeholder="Tu nombre (opcional)"
        className={`${inputClasses} ${compact ? "mb-4" : "mb-5"} w-full`}
      />

      {/* Calendario */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          aria-label="Mes anterior"
          disabled={enMesActual}
          onClick={() =>
            setVista(({ year, month }) =>
              month === 0 ? { year: year - 1, month: 11 } : { year, month: month - 1 },
            )
          }
          className={`${navBtn} rounded-full leading-none disabled:opacity-20 ${
            dark ? "text-white hover:bg-white/10" : "text-ink hover:bg-black/5"
          }`}
        >
          ‹
        </button>
        <p
          className={`font-bold uppercase tracking-wide ${compact ? "text-xs" : "text-sm"} ${dark ? "text-white" : "text-ink"}`}
        >
          {new Intl.DateTimeFormat("es-MX", { month: "long", year: "numeric" }).format(
            new Date(vista.year, vista.month, 1),
          )}
        </p>
        <button
          type="button"
          aria-label="Mes siguiente"
          onClick={() =>
            setVista(({ year, month }) =>
              month === 11 ? { year: year + 1, month: 0 } : { year, month: month + 1 },
            )
          }
          className={`${navBtn} rounded-full leading-none ${
            dark ? "text-white hover:bg-white/10" : "text-ink hover:bg-black/5"
          }`}
        >
          ›
        </button>
      </div>

      <div
        className={`mt-3 grid grid-cols-7 gap-1 text-center font-bold ${compact ? "text-[10px]" : "text-xs"} ${textMuted}`}
      >
        {DIAS_SEMANA.map((d, i) => (
          <span key={`${d}-${i}`}>{d}</span>
        ))}
      </div>

      <div className="mt-1 grid grid-cols-7 gap-1">
        {dias.map((dia, index) => {
          if (!dia) return <span key={`vacio-${index}`} />;
          const pasado = dia < hoy;
          const seleccionado = fecha?.getTime() === dia.getTime();
          const esHoy = dia.getTime() === hoy.getTime();

          return (
            <button
              key={dia.toISOString()}
              type="button"
              disabled={pasado}
              onClick={() => setFecha(dia)}
              className={`flex ${dayBtn} items-center justify-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-20 ${
                seleccionado
                  ? "bg-coral font-bold text-white"
                  : esHoy
                    ? `ring-1 ring-coral ${dark ? "text-white" : "text-ink"}`
                    : `${dark ? "text-white hover:bg-white/10" : "text-ink hover:bg-coral/10"}`
              }`}
            >
              {dia.getDate()}
            </button>
          );
        })}
      </div>

      {/* Horario */}
      <div className={`${compact ? "mt-4 gap-2" : "mt-6 gap-3"} flex flex-col`}>
        {HORARIOS.map((grupo) => (
          <div key={grupo.label}>
            <p
              className={`mb-2 font-bold uppercase tracking-wide ${compact ? "text-[10px]" : "text-xs"} ${textMuted}`}
            >
              {grupo.label}
            </p>
            <div className="flex flex-wrap gap-2">
              {grupo.slots.map((slot) => {
                const seleccionado = hora === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setHora(slot)}
                    className={`${slotBtn} rounded-full border font-bold transition-colors ${
                      seleccionado
                        ? "border-coral bg-coral text-white"
                        : `${border} ${dark ? "text-white hover:border-coral" : "text-ink hover:border-coral"}`
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <p className={`${compact ? "mt-4 text-xs" : "mt-5 text-sm"} ${dark ? "text-white" : "text-ink"}`}>
        {fecha ? formatFechaLarga(fecha) : "Selecciona un día"}
        {hora ? ` · ${hora} hrs` : ""}
      </p>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-3 inline-flex w-full items-center justify-center rounded-full bg-coral font-bold tracking-wide uppercase text-white transition-colors hover:bg-coral-dark ${compact ? "px-5 py-2.5 text-xs" : "px-6 py-3 text-sm"}`}
      >
        Enviar por WhatsApp
      </a>
      <p className={`mt-3 ${compact ? "text-[11px]" : "text-xs"} ${textMuted}`}>
        Es una propuesta de horario, no una cita confirmada; te confirmo disponibilidad por WhatsApp.
      </p>
    </div>
  );
}
