import localFont from "next/font/local";

/**
 * Univers es la tipografía de marca (ver docs/ENTREGA_FINAL/FONTS).
 * Sustituye a Manrope/Playfair sugeridas en docs/nutriologa_landing_v2/05-tipografia-y-ui.md,
 * ya que Univers es la fuente real entregada como asset de identidad.
 */
export const univers = localFont({
  variable: "--font-univers",
  display: "swap",
  src: [
    {
      path: "../assets/fonts/UniversLight.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../assets/fonts/UniversRegular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/UniversBold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
});

/**
 * Variante condensada, reservada para títulos grandes (H1/H2) donde se
 * busca el efecto editorial/académico descrito en la identidad visual.
 */
export const universCondensed = localFont({
  variable: "--font-univers-condensed",
  display: "swap",
  src: [
    {
      path: "../assets/fonts/UniversCnRg.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/UniversCnBold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
});
