import type { NavItem } from "@/types/content";

/**
 * Datos generales del sitio. Fuente: docs/CV Gabriela Abygail Alonso Canto..pdf.
 * Lo marcado "// TODO" sigue pendiente según
 * docs/nutriologa_landing_v2/08-contenido-pendiente.md.
 */
export const site = {
  nombre: "Gaby Alonso",
  nombreCompleto: "Gabriela Abygail Alonso Canto",
  tituloSitio: "Gaby Alonso — Nutrición",
  descripcion:
    "Nutrióloga clínica en Mérida, Yucatán. Consulta especializada en modulación de la microbiota, nutrición perinatal y salud metabólica.",
  cedulaProfesional: "14898536",
  url: "https://www.example.com", // TODO: dominio definitivo
};

export const navItems: NavItem[] = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Formación", href: "#formacion" },
  { label: "Educación continua", href: "#educacion-continua" },
  { label: "Enfoque", href: "#enfoque" },
  { label: "Contacto", href: "#contacto" },
];

export const contacto = {
  whatsapp: "999 414 2233", // solo WhatsApp, no recibe llamadas
  correo: "gabriela.alonso.nutri@gmail.com",
  facebook: "", // TODO: no aparece en el CV
  linkedin: "https://www.linkedin.com/in/gaby-alonso-9aa04b3a1/",
  ubicacion: "C.131 x 146 esquina, Fracc. Los Héroes, Mérida, Yucatán",
  modalidad: "", // TODO: confirmar presencial / en línea / mixta
};
