import Image from "next/image";
import { contacto, site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();

  const redes = [
    { label: "Facebook", href: contacto.facebook },
    { label: "LinkedIn", href: contacto.linkedin },
  ].filter((red) => red.href);

  return (
    <footer className="border-t border-black/5 bg-cream">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12 lg:px-8">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <Image
            src="/logo/ga-logo-sin-leyenda.svg"
            alt={site.nombre}
            width={48}
            height={48}
            className="h-10 w-auto"
          />

          {redes.length > 0 ? (
            <ul className="flex gap-6 text-sm font-bold uppercase tracking-wide text-ink">
              {redes.map((red) => (
                <li key={red.label}>
                  <a href={red.href} className="transition-colors hover:text-coral">
                    {red.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="flex flex-col gap-1 text-sm text-ink-soft">
          <p>{site.nombreCompleto} — Licenciada en Nutrición</p>
          {site.cedulaProfesional ? <p>Cédula profesional {site.cedulaProfesional}</p> : null}
        </div>

        <div className="flex flex-col gap-2 text-xs text-ink-soft/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.nombre}. Todos los derechos reservados.
          </p>
          <a href="#" className="underline underline-offset-2 hover:text-coral">
            Aviso de privacidad
          </a>
        </div>
      </div>
    </footer>
  );
}
