import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { precioConsulta, servicios } from "@/content/servicios";

export function Servicios() {
  return (
    <section id="servicios" className="bg-cream py-20 sm:py-28">
      <Container>
        <SectionHeading title="¿Cómo puedo ayudarte?" />

        {/* Precio destacado */}
        <Reveal
          delay={0.1}
          className="mx-auto mt-10 flex max-w-2xl flex-col items-center gap-4 rounded-3xl border-2 border-coral bg-white px-8 py-8 text-center sm:flex-row sm:justify-between sm:text-left"
        >
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-coral">
              Consulta nutricional
            </span>
            <p className="font-display text-4xl font-bold text-ink">
              {precioConsulta}
            </p>
          </div>
          <Button href="#contacto">Agenda tu consulta</Button>
        </Reveal>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {servicios.map((servicio, index) => (
            <li key={servicio.titulo}>
              <Reveal
                delay={index * 0.1}
                className="flex h-full flex-col gap-3 rounded-2xl bg-white p-6 shadow-sm"
              >
                <span aria-hidden className="h-2 w-8 rounded-full bg-verde" />
                <p className="font-display text-lg font-bold text-ink">{servicio.titulo}</p>
                <p className="text-sm text-ink-soft">{servicio.descripcion}</p>
                {servicio.precio ? (
                  <span className="mt-auto inline-flex w-fit items-center rounded-full bg-coral/10 px-3 py-1 text-xs font-bold text-coral">
                    {servicio.precio}
                  </span>
                ) : null}
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
