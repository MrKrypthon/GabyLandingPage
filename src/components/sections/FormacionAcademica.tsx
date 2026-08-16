import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formacionAcademica } from "@/content/formacion";

export function FormacionAcademica() {
  return (
    <section id="formacion" className="bg-cream py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Formación académica"
          title="Formación que respalda mi práctica profesional"
          subtitle="Una preparación constante para ofrecer una atención nutricional responsable y actualizada."
        />

        <ol className="mt-16 flex flex-col gap-10 lg:flex-row lg:gap-0">
          {formacionAcademica.map((item, index) => (
            <li key={item.nombre} className="relative flex-1 pl-8 lg:pl-0">
              {/* línea vertical (mobile) / horizontal (desktop) */}
              <span
                aria-hidden
                className="absolute top-1 bottom-0 left-0 w-px bg-coral/30 lg:top-1.5 lg:right-0 lg:left-0 lg:h-px lg:w-auto"
              />
              <span
                aria-hidden
                className="absolute top-0 left-[-5px] h-3 w-3 rounded-full bg-coral lg:top-0 lg:left-0"
              />

              <Reveal delay={index * 0.1} className="flex flex-col gap-1 lg:pt-8 lg:pr-6">
                {item.anio ? (
                  <span className="font-display text-xl font-bold text-coral">
                    {item.anio}
                  </span>
                ) : null}
                <span className="text-sm font-bold uppercase tracking-wide text-coral">
                  {item.tipo}
                </span>
                <p className="text-base font-bold text-ink">{item.nombre}</p>
                <p className="text-sm text-ink-soft">{item.institucion}</p>
                {item.descripcion ? (
                  <p className="text-sm text-ink-soft">{item.descripcion}</p>
                ) : null}
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
