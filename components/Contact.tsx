import styles from "./Contact.module.css";
import SectionHead from "./SectionHead";
import WhatsAppButton from "./WhatsAppButton";

export default function Contact() {
  return (
    <section className={styles.contact}>
      <div className="container">
        <SectionHead eyebrow="Contacto" title="Reservá tu turno" />
        <div className={styles.wrap}>
          <div className={styles.card}>
            <h3>Diamond Estudio</h3>
            <div className={styles.row}>
              <span>Dirección</span>
              <span>Calle 53 2553, Barrio Marítimo</span>
            </div>
            <div className={styles.row}>
              <span>WhatsApp</span>
              <span>+54 11 6501-5870</span>
            </div>
            <div className={styles.row}>
              <span>Instagram</span>
              <span>@diamond.estudio</span>
            </div>
            <WhatsAppButton
              message="Hola! Quiero reservar un turno en Diamond Estudio"
              className={styles.cta}
            >
              Escribinos por WhatsApp
            </WhatsAppButton>
          </div>
          <div className={styles.mapBox}>Mapa embebido acá (Google Maps)</div>
        </div>
      </div>
    </section>
  );
}
