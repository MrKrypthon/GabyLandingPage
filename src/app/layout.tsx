import type { Metadata } from "next";
import { univers, universCondensed } from "@/lib/fonts";
import { site } from "@/content/site";
import { MotionProvider } from "@/components/providers/MotionProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: site.tituloSitio,
  description: site.descripcion,
  openGraph: {
    title: site.tituloSitio,
    description: site.descripcion,
    type: "website",
    locale: "es_MX",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${univers.variable} ${universCondensed.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
