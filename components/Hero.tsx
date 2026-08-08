import Image from "next/image";
import styles from "./Hero.module.css";
import Button from "./Button";
import WhatsAppButton from "./WhatsAppButton";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <Image
        className={styles.logo}
        src="/logo.png"
        alt="Diamond Estudio"
        width={590}
        height={316}
        priority
      />
      <p className={`${styles.tag} placeholder`}>
        [Placeholder] Servicio de belleza y formación académica en Barrio
        Marítimo. Más de 1.000 alumnas certificadas.
      </p>
      <div className={styles.ctas}>
        <WhatsAppButton message="Hola! Quiero reservar un turno en Diamond Estudio">
          Reservar por WhatsApp
        </WhatsAppButton>
        <Button href="#servicios" variant="outline">
          Ver servicios
        </Button>
      </div>
    </section>
  );
}
