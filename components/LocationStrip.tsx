import styles from "./LocationStrip.module.css";

export default function LocationStrip() {
  return (
    <div className={styles.strip} id="ubicacion">
      <div className="container">
        <div>
          <span className={styles.label}>Ubicación</span>
          <p>Calle 53 2553, Barrio Marítimo</p>
        </div>
        <div>
          <span className={styles.label}>WhatsApp</span>
          <p>+54 11 6501-5870</p>
        </div>
        <div>
          <span className={styles.label}>Instagram</span>
          <p>@diamond.estudio</p>
        </div>
      </div>
    </div>
  );
}
