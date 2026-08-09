import Image from "next/image";
import styles from "./Footer.module.css";
import HomeLink from "./HomeLink";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <HomeLink>
        <Image
          className={styles.logo}
          src="/logo-arriba.svg"
          alt="Diamond Estudio"
          width={200}
          height={97}
        />
      </HomeLink>
      Servicio de belleza + formación académica · Barrio Marítimo
    </footer>
  );
}
