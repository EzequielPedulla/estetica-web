import styles from "./Cursos.module.css";
import SectionHead from "./SectionHead";
import CursosGrid from "./CursosGrid";
import { createClient } from "@/lib/supabase/server";

type Curso = {
  id: string;
  name: string;
  price: string | null;
  next_date: string | null;
  description: string | null;
  image_url: string | null;
  whatsapp_message: string;
};

export default async function Cursos() {
  const supabase = await createClient();
  const { data: cursos, error } = await supabase
    .from("courses")
    .select(
      "id, name, price, next_date, description, image_url, whatsapp_message"
    )
    .eq("active", true)
    .order("sort_order")
    .returns<Curso[]>();

  if (error) {
    console.error("Error al cargar cursos:", error.message);
  }

  return (
    <section className={styles.cursos} id="cursos">
      <div className="container">
        <SectionHead
          eyebrow="Formación académica"
          title="Cursos"
          description="Formate con nosotras y sumate a nuestra comunidad de alumnas certificadas."
        />
        <CursosGrid cursos={cursos ?? []} />
      </div>
    </section>
  );
}
