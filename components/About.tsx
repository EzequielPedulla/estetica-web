import Image from "next/image";
import styles from "./About.module.css";

export default function About() {
  return (
    <section className={styles.about} id="somos">
      <div className="container">
        <div className={styles.wrap}>
          <div className={styles.iconWrap}>
            <Image
              src="/diamond-icon-small.png"
              alt="Diamond Estudio"
              width={500}
              height={625}
            />
          </div>
          <div className={styles.info}>
            <span className={styles.eyebrow}>Quiénes somos</span>
            <h2>La historia de Diamond</h2>
            <p>
              Diamond Estudio nació con la idea de ofrecer un espacio donde
              la técnica y el buen trato van de la mano. Desde nuestro local
              en Barrio Marítimo acompañamos a cada clienta en un proceso
              pensado a su medida, con materiales de calidad y resultados
              prolijos y duraderos.
            </p>
            <p>
              Además de nuestros servicios de belleza, formamos a futuras
              profesionales a través de nuestros cursos, transmitiendo la
              misma pasión y cuidado por el detalle que nos identifica en
              cada trabajo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
