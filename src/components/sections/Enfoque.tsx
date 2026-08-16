import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pasosEnfoque } from "@/content/enfoque";

export function Enfoque() {
  return (
    <section id="enfoque" className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading title="Un proceso pensado para ti" />

        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {pasosEnfoque.map((paso, index) => (
            <li key={paso.numero}>
              <Reveal delay={index * 0.1} className="flex flex-col gap-2">
                <span className="font-display text-3xl font-bold text-coral/40">
                  {paso.numero}
                </span>
                <p className="font-display text-lg font-bold text-ink">{paso.titulo}</p>
                <p className="text-sm text-ink-soft">{paso.descripcion}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
