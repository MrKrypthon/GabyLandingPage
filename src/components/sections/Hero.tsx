import Image from "next/image";
import { AgendarForm } from "@/components/ui/AgendarForm";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { contacto, site } from "@/content/site";

export function Hero() {
  return (
    <section id="inicio" className="bg-white py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="order-2 flex flex-col gap-6 lg:order-none">
            <h1 className="font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">
              Nutrición basada en conocimiento, personalizada para ti.
            </h1>
            <p className="max-w-md text-lg text-ink-soft">
              Acompañamiento nutricional desde una perspectiva profesional,
              humana y en constante actualización.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button href="#formacion">Conoce mi formación</Button>
              <Button href="#servicios" variant="secondary">
                Conoce mis servicios
              </Button>
            </div>

            {contacto.whatsapp ? (
              <AgendarForm whatsapp={contacto.whatsapp} compact />
            ) : null}
          </Reveal>

          <Reveal
            delay={0.15}
            y={32}
            className="relative order-1 aspect-4/5 w-full overflow-hidden rounded-3xl lg:order-none"
          >
            <Image
              src="/images/hero/profile.jpg"
              alt={`Retrato de ${site.nombre}, nutrióloga`}
              fill
              priority
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
