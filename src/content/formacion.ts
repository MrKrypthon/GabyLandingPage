import type { FormacionAcademicaItem } from "@/types/content";

/**
 * Fuente: docs/CV Gabriela Abygail Alonso Canto..pdf ("Trayectoria educativa").
 * El CV no incluye año por registro, así que se omite en vez de inventarlo
 * (ver docs/nutriologa_landing_v2/12-roadmap.md: "no hay contenido inventado").
 */
export const formacionAcademica: FormacionAcademicaItem[] = [
  {
    nombre: "Licenciatura en Nutrición",
    institucion: "Universidad Modelo",
    tipo: "Licenciatura",
    descripcion: "Premio Ceneval al Desempeño de Excelencia (EGEL).",
  },
  {
    nombre: "Diplomado en Nutrición en la Mujer Perinatal y Programación Fetal",
    institucion: "Asociación Mexicana de Endocrinología Ginecológica",
    tipo: "Diplomado",
  },
  {
    nombre: "Diplomado Avanzado y Certificación Internacional en Microbiota Humana",
    institucion: "MedScientific — Universidad Anáhuac Cancún",
    tipo: "Diplomado",
  },
];
