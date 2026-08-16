import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";
import { bio } from "@/content/perfil";

export function SobreMi() {
  return (
    <section id="sobre-mi" className="bg-white py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,320px)_1fr]">
          <Reveal className="relative aspect-square w-full overflow-hidden rounded-3xl">
            <Image
              src="/images/sobre-mi/profile.jpg"
              alt={`Retrato de ${site.nombre}, nutrióloga`}
              fill
              sizes="(min-width: 1024px) 320px, 100vw"
              className="object-cover"
            />
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-coral">
              Sobre mí
            </span>
            <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
              Hola, soy {site.nombre}.
            </h2>
            {bio.map((parrafo) => (
              <p key={parrafo} className="max-w-xl text-base text-ink-soft">
                {parrafo}
              </p>
            ))}
            {site.cedulaProfesional ? (
              <p className="text-sm font-bold text-ink">
                Cédula profesional {site.cedulaProfesional}
              </p>
            ) : null}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
