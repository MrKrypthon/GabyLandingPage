export interface NavItem {
  label: string;
  href: string;
}

export interface FormacionAcademicaItem {
  /** Opcional: el CV fuente no siempre trae año por registro. No inventar fechas. */
  anio?: string;
  nombre: string;
  institucion: string;
  tipo: "Licenciatura" | "Maestría" | "Especialidad" | "Diplomado" | "Posgrado";
  descripcion?: string;
}

export type CategoriaCurso =
  | "Nutrición clínica"
  | "Nutrición deportiva"
  | "Salud metabólica"
  | "Educación alimentaria"
  | "Otros";

export interface Curso {
  nombre: string;
  institucion: string;
  /** Opcional: el CV fuente no siempre trae año por curso. No inventar fechas. */
  anio?: string;
  categoria: CategoriaCurso;
  duracion?: string;
  certificacion?: boolean;
}

export interface Servicio {
  titulo: string;
  descripcion: string;
  icono?: string;
  precio?: string;
}

export interface PasoEnfoque {
  numero: string;
  titulo: string;
  descripcion: string;
}

export interface Testimonio {
  autor: string;
  texto: string;
}

export interface ContactoInfo {
  whatsapp?: string;
  correo?: string;
  facebook?: string;
  linkedin?: string;
  ubicacion?: string;
  modalidad?: string;
}
