import styles from "./Services.module.css";
import SectionHead from "./SectionHead";
import WhatsAppButton from "./WhatsAppButton";

const SERVICES = [
  {
    name: "Uñas esculpidas",
    price: "Desde $29.000",
    desc: "Esculpidas, kapping y esmaltado semipermanente con terminación prolija.",
  },
  {
    name: "Pestañas",
    price: "Desde $31.000",
    desc: "Extensiones clásicas, efecto húmedo y diseños volumen a tu gusto.",
  },
  {
    name: "Cejas",
    price: "Desde $15.000",
    desc: "Perfilado, henna y brow lamination para una mirada definida.",
  },
  {
    name: "Skincare",
    price: "Consultar",
    desc: "Tratamientos faciales para cuidar y renovar tu piel.",
  },
];

export default function Services() {
  return (
    <section className={styles.services} id="servicios">
      <div className="container">
        <SectionHead
          eyebrow="Catálogo"
          title="Servicios"
          description="Técnicas de uñas, pestañas, cejas y skincare pensadas para cada clienta."
        />
        <div className={styles.grid}>
          {SERVICES.map((service) => (
            <div className={styles.card} key={service.name}>
              <h3>{service.name}</h3>
              <div className={styles.price}>{service.price}</div>
              <p className={styles.desc}>{service.desc}</p>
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
