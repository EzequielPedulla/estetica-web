import styles from "./Contact.module.css";
import SectionHead from "./SectionHead";
import WhatsAppButton from "./WhatsAppButton";

export default function Contact() {
  return (
    <section className={styles.contact} id="ubicacion">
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
          <div className={styles.mapBox}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d204.73552888183957!2d-58.18879039510948!3d-34.811766600982935!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95a327d87218f63b%3A0x1af976d4b2f21097!2sC.%2053%202553%2C%20B1885CIQ%20Guillermo%20Enrique%20Hudson%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses-419!2sar!4v1786196143929!5m2!1ses-419!2sar"
              title="Ubicación de Diamond Estudio en Google Maps"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
