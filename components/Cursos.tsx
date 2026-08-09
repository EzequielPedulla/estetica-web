import styles from "./Cursos.module.css";
import SectionHead from "./SectionHead";
import WhatsAppButton from "./WhatsAppButton";
import { createClient } from "@/lib/supabase/server";

type Curso = {
  id: string;
  name: string;
  price: string | null;
  next_date: string | null;
  whatsapp_message: string;
};

export default async function Cursos() {
  const supabase = await createClient();
  const { data: cursos, error } = await supabase
    .from("courses")
    .select("id, name, price, next_date, whatsapp_message")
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
        <div className={styles.wrap}>
          {(cursos ?? []).map((curso) => (
            <div className={styles.card} key={curso.id}>
              <div>
                <h3>{curso.name}</h3>
                <div className={styles.price}>
                  {curso.price ?? "Próxima fecha a confirmar"}
                  {curso.next_date ? ` · ${curso.next_date}` : ""}
                  {!curso.price && !curso.next_date
                    ? " — consultá cupos por WhatsApp"
                    : ""}
                </div>
              </div>
              <WhatsAppButton variant="outline" message={curso.whatsapp_message}>
                Inscribirme
              </WhatsAppButton>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
