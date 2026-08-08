import styles from "./page.module.css";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import LocationStrip from "@/components/LocationStrip";
import Services from "@/components/Services";
import Cursos from "@/components/Cursos";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <div className={styles.note}>
        Boceto de referencia — logo y colores reales de Diamond Estudio.
        Textos con [placeholder] se completan con el contenido de Ailen.
      </div>

      <Nav />
      <main>
        <Hero />
        <About />
        <LocationStrip />
        <Services />
        <Cursos />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
