import Image from "next/image";
import styles from "./Cursos.module.css";
import SectionHead from "./SectionHead";
import WhatsAppButton from "./WhatsAppButton";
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
        <div className={styles.grid}>
          {(cursos ?? []).map((curso) => (
            <div className={styles.card} key={curso.id}>
              {curso.image_url && (
                <div className={styles.imageWrap}>
                  <Image
                    src={curso.image_url}
                    alt={curso.name}
                    fill
                    sizes="(max-width: 700px) 100vw, 33vw"
                    className={styles.image}
                  />
                </div>
              )}
              <div className={styles.body}>
                <h3>{curso.name}</h3>
                {curso.description && (
                  <p className={styles.desc}>{curso.description}</p>
                )}
                <div className={styles.price}>
                  {curso.price ?? "Próxima fecha a confirmar"}
                  {curso.next_date ? ` · ${curso.next_date}` : ""}
                  {!curso.price && !curso.next_date
                    ? " — consultá cupos por WhatsApp"
                    : ""}
                </div>
                <WhatsAppButton
                  variant="outline"
                  message={curso.whatsapp_message}
                >
                  Inscribirme
                </WhatsAppButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
