import Image from "next/image";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Image
        className={styles.logo}
        src="/logo-arriba.svg"
        alt="Diamond Estudio"
        width={200}
        height={97}
      />
      Servicio de belleza + formación académica · Barrio Marítimo
    </footer>
  );
}
