import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cursos } from "@/content/cursos";

export function EducacionContinua() {
  return (
    <section id="educacion-continua" className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Educación continua"
          title="Educación continua"
          subtitle="La nutrición es un campo en constante evolución. Por eso, continúo actualizando mis conocimientos mediante cursos, talleres y programas especializados."
        />

        <ul className="mt-14 grid gap-6 sm:grid-cols-2">
          {cursos.map((curso, index) => (
            <li key={curso.nombre}>
              <Reveal
                delay={index * 0.1}
                className="flex h-full flex-col gap-2 rounded-2xl border border-black/5 bg-cream p-6"
              >
                <span className="text-xs font-bold uppercase tracking-wide text-verde">
                  {curso.categoria}
                </span>
                <p className="font-display text-lg font-bold text-ink">{curso.nombre}</p>
                <p className="text-sm text-ink-soft">{curso.institucion}</p>
                {curso.anio ? (
                  <p className="text-sm font-bold text-coral">{curso.anio}</p>
                ) : null}
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
