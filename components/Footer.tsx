import Image from "next/image";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Image
        className={styles.logo}
        src="/logo.png"
        alt="Diamond Estudio"
        width={590}
        height={316}
      />
      Servicio de belleza + formación académica · Barrio Marítimo
    </footer>
  );
}
