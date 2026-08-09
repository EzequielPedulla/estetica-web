import styles from "./Services.module.css";
import SectionHead from "./SectionHead";
import WhatsAppButton from "./WhatsAppButton";
import { createClient } from "@/lib/supabase/server";

type Service = {
  id: string;
  name: string;
  price: string;
  description: string;
};

export default async function Services() {
  const supabase = await createClient();
  const { data: services, error } = await supabase
    .from("services")
    .select("id, name, price, description")
    .eq("active", true)
    .order("sort_order")
    .returns<Service[]>();

  if (error) {
    console.error("Error al cargar servicios:", error.message);
  }

  return (
    <section className={styles.services} id="servicios">
      <div className="container">
        <SectionHead
          eyebrow="Catálogo"
          title="Servicios"
          description="Técnicas de uñas, pestañas, cejas y skincare pensadas para cada clienta."
        />
        <div className={styles.grid}>
          {(services ?? []).map((service) => (
            <div className={styles.card} key={service.id}>
              <h3>{service.name}</h3>
              <div className={styles.price}>{service.price}</div>
              <p className={styles.desc}>{service.description}</p>
              <WhatsAppButton
                message={`Hola! Quiero reservar un turno para ${service.name}`}
              >
                Reservar
              </WhatsAppButton>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
