import Image from "next/image";
import styles from "./About.module.css";

export default function About() {
  return (
    <section className={styles.about} id="somos">
      <div className="container">
        <div className={styles.wrap}>
          <div className={styles.iconWrap}>
            <Image
              src="/diamond-icon-small.jpg"
              alt="Diamond Estudio"
              width={500}
              height={625}
            />
          </div>
          <div>
            <span className={styles.eyebrow}>Quiénes somos</span>
            <h2>La historia de Diamond</h2>
            <p className="placeholder">
              [Placeholder] Acá va la descripción del lugar: quién lo fundó,
              hace cuánto trabajan, qué las distingue y qué pueden esperar
              las clientas al visitarlas. Ailen nos pasa el texto y lo
              cargamos tal cual.
            </p>
            <p className="placeholder">
              [Placeholder] Segundo párrafo — filosofía del estudio,
              formación académica, comunidad de alumnas certificadas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
