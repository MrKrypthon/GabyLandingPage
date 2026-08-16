import type { Servicio } from "@/types/content";

/**
 * Inferidos directamente de docs/CV Gabriela Abygail Alonso Canto..pdf
 * (puesto actual en consulta privada + diplomados + certificación vigentes).
 * TODO: confirmar con la nutrióloga la lista definitiva, modalidad y público
 * objetivo antes de publicar (docs/nutriologa_landing_v2/08-contenido-pendiente.md).
 */
/** Precio de la consulta general — se destaca en la sección de Servicios. */
export const precioConsulta = "$500 MXN";

export const servicios: Servicio[] = [
  {
    titulo: "Consulta nutricional clínica",
    descripcion:
      "Valoración, dietoterapia y seguimiento nutricional personalizado, basado en evidencia científica.",
    precio: precioConsulta,
  },
  {
    titulo: "Modulación de la microbiota",
    descripcion:
      "Planes de alimentación enfocados en el equilibrio de la microbiota intestinal.",
  },
  {
    titulo: "Nutrición en el embarazo",
    descripcion:
      "Acompañamiento nutricional durante el embarazo y la programación fetal.",
  },
  {
    titulo: "Manejo nutricional del SOP",
    descripcion:
      "Estrategias nutricionales especializadas para el Síndrome de Ovario Poliquístico.",
  },
];
