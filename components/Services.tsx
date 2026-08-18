import Image from "next/image";
import styles from "./Services.module.css";
import SectionHead from "./SectionHead";
import WhatsAppButton from "./WhatsAppButton";
import { createClient } from "@/lib/supabase/server";

type Service = {
  id: string;
  name: string;
  price: string;
  description: string;
  whatsapp_message: string | null;
  image_url: string | null;
  category_id: string | null;
};

type Category = {
  id: string;
  name: string;
};

const DIACRITICS_RE = new RegExp("[̀-ͯ]", "g");

function slugify(text: string) {
  return text
    .normalize("NFD")
    .replace(DIACRITICS_RE, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default async function Services() {
  const supabase = await createClient();
  const [{ data: categories }, { data: services, error }] = await Promise.all([
    supabase
      .from("categories")
      .select("id, name")
      .order("sort_order")
      .returns<Category[]>(),
    supabase
      .from("services")
      .select(
        "id, name, price, description, whatsapp_message, image_url, category_id"
      )
      .eq("active", true)
      .order("sort_order")
      .returns<Service[]>(),
  ]);

  if (error) {
    console.error("Error al cargar servicios:", error.message);
  }

  const byCategory = new Map<string, Service[]>();
  const uncategorized: Service[] = [];
  for (const service of services ?? []) {
    if (service.category_id) {
      const group = byCategory.get(service.category_id) ?? [];
      group.push(service);
      byCategory.set(service.category_id, group);
    } else {
      uncategorized.push(service);
    }
  }

  const groups = (categories ?? [])
    .map((category) => ({
      key: category.id,
      name: category.name,
      services: byCategory.get(category.id) ?? [],
    }))
    .filter((group) => group.services.length > 0);

  if (uncategorized.length > 0) {
    groups.push({ key: "otros", name: "Otros", services: uncategorized });
  }

  const showGroups = groups.length > 1;

  return (
    <section className={styles.services} id="servicios">
      <div className="container">
        <SectionHead
          eyebrow="Catálogo"
          title="Servicios"
          description="Técnicas de uñas, pestañas, cejas y skincare pensadas para cada clienta."
        />

        {showGroups && (
          <nav className={styles.quickNav} aria-label="Categorías de servicios">
            {groups.map((group) => (
              <a
                key={group.key}
                href={`#servicios-${slugify(group.name)}`}
                className={styles.quickNavLink}
              >
                {group.name}
              </a>
            ))}
          </nav>
        )}

        {groups.map((group) => (
          <div className={styles.categoryBlock} key={group.key}>
            {showGroups && (
              <h3
                id={`servicios-${slugify(group.name)}`}
                className={styles.categoryTitle}
              >
                {group.name}
              </h3>
            )}
            <div className={styles.grid}>
              {group.services.map((service) => (
                <div className={styles.card} key={service.id}>
                  {service.image_url && (
                    <div className={styles.imageWrap}>
                      <Image
                        src={service.image_url}
                        alt={service.name}
                        fill
                        sizes="(max-width: 700px) 100vw, 33vw"
                        className={styles.image}
                      />
                    </div>
                  )}
                  <div className={styles.body}>
                    <h3>{service.name}</h3>
                    <div className={styles.price}>{service.price}</div>
                    <p className={styles.desc}>{service.description}</p>
                    <WhatsAppButton
                      message={
                        service.whatsapp_message ||
                        `Hola! Quiero reservar un turno para ${service.name}`
                      }
                    >
                      Reservar
                    </WhatsAppButton>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
