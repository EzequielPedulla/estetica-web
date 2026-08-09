import styles from "./Cursos.module.css";
import SectionHead from "./SectionHead";
import WhatsAppButton from "./WhatsAppButton";

const CURSOS = [
  {
    name: "Curso de uñas esculpidas",
    message: "Hola! Quiero inscribirme al curso de uñas esculpidas",
  },
  {
    name: "Curso de pestañas",
    message: "Hola! Quiero inscribirme al curso de pestañas",
  },
  {
    name: "Curso de cejas y diseño",
    message: "Hola! Quiero inscribirme al curso de cejas y diseño",
  },
];

export default function Cursos() {
  return (
    <section className={styles.cursos} id="cursos">
      <div className="container">
        <SectionHead
          eyebrow="Formación académica"
          title="Cursos"
          description="Formate con nosotras y sumate a nuestra comunidad de alumnas certificadas."
        />
        <div className={styles.wrap}>
          {CURSOS.map((curso) => (
            <div className={styles.card} key={curso.name}>
              <div>
                <h3>{curso.name}</h3>
                <div className={styles.price}>
                  Próxima fecha a confirmar — consultá cupos por WhatsApp
                </div>
              </div>
              <WhatsAppButton variant="outline" message={curso.message}>
                Inscribirme
              </WhatsAppButton>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
