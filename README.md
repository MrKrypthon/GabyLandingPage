# Landing — Gaby Alonso (Nutrición)

Landing page informativa construida con Next.js (App Router) + TypeScript +
Tailwind CSS v4. El concepto, arquitectura de secciones, identidad visual y
requisitos completos están documentados en `docs/nutriologa_landing_v2/`.

## Empezar

```bash
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # build de producción
npm run lint    # ESLint
```

## Estructura

```text
docs/                          Documentación fuente y assets de marca (no se despliega)
  nutriologa_landing_v2/       Concepto, secciones, identidad visual, requisitos, roadmap
  ENTREGA_FINAL/                Logos, tipografía y demás material entregado por diseño

public/
  logo/                        Logos SVG copiados de docs/ENTREGA_FINAL/LOGO
  images/                      Carpetas por sección para fotografía real (hoy vacías)

src/
  app/
    layout.tsx                 Fuentes, <html lang="es">, metadata (SEO/OG)
    page.tsx                   Composición de todas las secciones
    globals.css                Tokens de Tailwind (paleta de marca)
  assets/fonts/                Univers (.ttf) — tipografía de marca real
  lib/fonts.ts                 next/font/local para Univers y Univers Condensed
  types/content.ts             Tipos de contenido (formación, cursos, servicios, etc.)
  content/                     Datos de cada sección — ver más abajo
  components/
    layout/                    Navbar, Footer
    sections/                  Una sección de la landing = un componente
    ui/                        Botón, Container, SectionHeading, ImagePlaceholder
```

## Secciones (orden de `page.tsx`)

Navbar → Hero → Sobre mí → Formación académica → Educación continua →
Servicios → Enfoque → Testimonios → Contacto → Footer

Cada sección corresponde a un archivo en `src/components/sections/` y su
contenido vive en `src/content/`. `Testimonios` no renderiza nada mientras
`src/content/testimonios.ts` esté vacío (regla del proyecto: no inventar
testimonios).

## Contenido pendiente

El contenido real (fotos, trayectoria académica, cursos, servicios,
testimonios, datos de contacto) todavía no existe. Todo lo que es placeholder
está marcado con `// TODO` en `src/content/*.ts` y corresponde 1:1 con el
checklist de `docs/nutriologa_landing_v2/08-contenido-pendiente.md`. Las
fotografías se colocan en `public/images/<seccion>/` reemplazando el
`ImagePlaceholder` correspondiente.

## Identidad visual

- Color principal (coral): `#F05256` — definido en `04-identidad-visual.md`.
- Verde `#8FC245` y café `#663114` — extraídos del SVG del logo (los docs no
  incluían hex para estos).
- Tipografía: familia **Univers** (`docs/ENTREGA_FINAL/FONTS`). Los docs de
  `05-tipografia-y-ui.md` sugerían Manrope/Playfair, pero se usa Univers por
  ser la tipografía real entregada como asset de marca.
- Favicon: pendiente de generar a partir del ícono del logo (ver
  `08-contenido-pendiente.md`); por ahora se usa el favicon por defecto de
  Next.js.
