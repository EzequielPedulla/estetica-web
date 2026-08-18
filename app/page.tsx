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
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  const supabase = await createClient();
  const [{ data: categories }, { data: services }] = await Promise.all([
    supabase
      .from("categories")
      .select("id, name, services!inner(id)")
      .eq("services.active", true)
      .order("sort_order")
      .returns<{ id: string; name: string }[]>(),
    supabase
      .from("services")
      .select("id, name, price, category:categories(name)")
      .eq("active", true)
      .order("sort_order")
      .returns<
        { id: string; name: string; price: string; category: { name: string } | null }[]
      >(),
  ]);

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

      <Nav
        serviceCategories={categories ?? []}
        searchableServices={services ?? []}
      />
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
