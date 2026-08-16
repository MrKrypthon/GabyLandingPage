import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { SobreMi } from "@/components/sections/SobreMi";
import { FormacionAcademica } from "@/components/sections/FormacionAcademica";
import { EducacionContinua } from "@/components/sections/EducacionContinua";
import { Servicios } from "@/components/sections/Servicios";
import { Enfoque } from "@/components/sections/Enfoque";
import { Testimonios } from "@/components/sections/Testimonios";
import { Contacto } from "@/components/sections/Contacto";
import { Ubicacion } from "@/components/sections/Ubicacion";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Servicios />
        <SobreMi />
        <FormacionAcademica />
        <EducacionContinua />
        <Enfoque />
        <Testimonios />
        <Contacto />
        <Ubicacion />
      </main>
      <Footer />
    </>
  );
}
