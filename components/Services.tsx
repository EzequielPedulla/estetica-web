import styles from "./Services.module.css";
import SectionHead from "./SectionHead";
import WhatsAppButton from "./WhatsAppButton";

const SERVICES = [
  { name: "Uñas esculpidas" },
  { name: "Pestañas" },
  { name: "Cejas" },
  { name: "Skincare" },
];

export default function Services() {
  return (
    <section className={styles.services} id="servicios">
      <div className="container">
        <SectionHead
          eyebrow="Catálogo"
          title="Servicios"
          description="[Placeholder] Servicios y precios reales a cargar cuando los mande Ailen — dejo la estructura armada con ejemplos."
          isPlaceholder
        />
        <div className={styles.grid}>
          {SERVICES.map((service) => (
            <div className={styles.card} key={service.name}>
              <h3>{service.name}</h3>
              <div className={`${styles.price} placeholder`}>
                $ a definir
              </div>
              <p className={`${styles.desc} placeholder`}>
                [Placeholder] Descripción corta del servicio.
              </p>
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
