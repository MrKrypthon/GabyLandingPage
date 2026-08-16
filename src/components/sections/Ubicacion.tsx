import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { contacto } from "@/content/site";

/** Embed de Google Maps sin API key, a partir de la dirección en texto. */
export function Ubicacion() {
  if (!contacto.ubicacion) return null;

  const src = `https://www.google.com/maps?q=${encodeURIComponent(contacto.ubicacion)}&output=embed`;

  return (
    <section id="ubicacion" className="bg-cream py-16 sm:py-20">
      <Container>
        <Reveal className="flex flex-col gap-4">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-coral">
            Ubicación
          </span>
          <p className="text-sm text-ink-soft">{contacto.ubicacion}</p>
          <div className="overflow-hidden rounded-3xl border border-black/10">
            <iframe
              src={src}
              width="100%"
              height="360"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación del consultorio"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
