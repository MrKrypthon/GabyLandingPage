import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonios } from "@/content/testimonios";

/**
 * docs/nutriologa_landing_v2/02-estructura-secciones.md: "no inventar
 * testimonios... si no existen, eliminar esta sección." Por eso el
 * componente no renderiza nada mientras `testimonios` esté vacío.
 */
export function Testimonios() {
  if (testimonios.length === 0) {
    return null;
  }

  return (
    <section id="testimonios" className="bg-cream py-20 sm:py-28">
      <Container>
        <SectionHeading title="Experiencias de mis pacientes" />

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonios.map((testimonio, index) => (
            <li key={testimonio.autor}>
              <Reveal
                delay={index * 0.1}
                className="flex h-full flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm"
              >
                <p className="text-base text-ink-soft">“{testimonio.texto}”</p>
                <p className="text-sm font-bold text-ink">{testimonio.autor}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
