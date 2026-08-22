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
              Diamond nació mucho antes de ser un estudio. Nació de un
              proyecto personal que comenzó cuando tenía 16 años y que, con
              dedicación, crecimiento y muchísimo trabajo, se convirtió en lo
              que hoy conocemos como Diamond Estudio.
            </p>
            <p>
              El 4 de noviembre de 2020 abrimos oficialmente nuestras puertas
              y, desde entonces, no dejamos de crecer, sumar servicios y
              construir un espacio donde la calidad, la confianza y la
              calidez sean parte fundamental de cada experiencia.
            </p>
            <p>
              Para nosotras, Diamond es mucho más que un lugar donde venir a
              realizarse un servicio. Es un proyecto de vida, y eso se
              refleja en cada detalle: desde nuestro espacio físico hasta
              nuestra atención, nuestras redes, fotografías, contenido y la
              forma en la que acompañamos a cada clienta.
            </p>
            <p>
              También creemos profundamente en la formación profesional.
              Desde 2021 capacitamos a futuras profesionales del rubro y hoy
              contamos con más de 1.500 alumnas certificadas, acompañándolas
              para que puedan brindar servicios seguros, correctos y de
              excelencia.
            </p>
            <p>
              Contamos con un staff capacitado y con experiencia,
              comprometido con mantener nuestros estándares y, sobre todo,
              con hacer que cada persona que nos elige se sienta cuidada,
              escuchada y segura.
            </p>
            <p className={styles.highlight}>
              Porque si algo nos representa después de tantos años, es esto:
              no buscamos solamente ofrecer un buen servicio, buscamos crear
              una experiencia que haga que quieras volver. ✨
            </p>
            <p className={styles.tagline}>
              Diamond Estudio — belleza, formación y una pasión que crece
              desde 2020.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
