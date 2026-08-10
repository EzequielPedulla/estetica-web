import Image from "next/image";
import styles from "./page.module.css";
import HomeLink from "@/components/HomeLink";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import MarqueeBanner from "@/components/MarqueeBanner";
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
        <HomeLink>
          <Image
            src="/logo-arriba.svg"
            alt="Diamond Estudio"
            width={200}
            height={97}
            className={styles.noteLogo}
            priority
          />
        </HomeLink>
      </div>

      <Nav />
      <main>
        <Hero />
        <MarqueeBanner />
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
