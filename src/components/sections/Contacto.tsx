import { AgendarForm } from "@/components/ui/AgendarForm";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { precioConsulta } from "@/content/servicios";
import { contacto } from "@/content/site";
import { whatsappHref } from "@/lib/contact-links";

export function Contacto() {
  const mensajeWhatsapp = "Hola, me gustaría agendar una consulta nutricional.";

  const datos = [
    {
      label: "Consulta",
      valor: precioConsulta,
    },
    {
      label: "WhatsApp",
      valor: contacto.whatsapp,
      href: contacto.whatsapp ? whatsappHref(contacto.whatsapp, mensajeWhatsapp) : undefined,
    },
    {
      label: "Correo",
      valor: contacto.correo,
      href: contacto.correo ? `mailto:${contacto.correo}` : undefined,
    },
    { label: "LinkedIn", valor: "Ver perfil", href: contacto.linkedin },
    { label: "Ubicación", valor: contacto.ubicacion },
    { label: "Modalidad", valor: contacto.modalidad },
  ].filter((dato) => dato.valor);

  const ctaHref = contacto.whatsapp
    ? whatsappHref(contacto.whatsapp, mensajeWhatsapp)
    : contacto.correo
      ? `mailto:${contacto.correo}`
      : "#contacto";

  return (
    <section id="contacto" className="bg-ink py-20 text-white sm:py-28">
      <Container>
        <Reveal className="flex flex-col items-center gap-6 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-coral">
            Contacto
          </span>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">¿Comenzamos?</h2>
          <p className="max-w-xl text-base text-white/70">
            Si estás buscando acompañamiento nutricional profesional y
            personalizado, estoy aquí para ayudarte.
          </p>
          {contacto.whatsapp ? (
            <AgendarForm whatsapp={contacto.whatsapp} dark className="mt-2" />
          ) : (
            <Button href={ctaHref}>Contáctame</Button>
          )}

          {datos.length > 0 ? (
            <dl className="mt-10 grid gap-x-10 gap-y-4 text-sm sm:grid-cols-2">
              {datos.map((dato) => (
                <div key={dato.label} className="flex flex-col gap-1 text-left">
                  <dt className="font-bold uppercase tracking-wide text-white/50">
                    {dato.label}
                  </dt>
                  <dd className="text-white">
                    {dato.href ? (
                      <a href={dato.href} className="hover:text-coral">
                        {dato.valor}
                      </a>
                    ) : (
                      dato.valor
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </Reveal>
      </Container>
    </section>
  );
}
