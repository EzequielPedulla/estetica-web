import Image from "next/image";
import Link from "next/link";
import styles from "./Nav.module.css";
import WhatsAppButton from "./WhatsAppButton";

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <div className="container">
        <Image
          className={styles.logo}
          src="/logo.png"
          alt="Diamond Estudio"
          width={590}
          height={316}
          priority
        />
        <ul className={styles.links}>
          <li>
            <Link href="#somos">Quiénes somos</Link>
          </li>
          <li>
            <Link href="#servicios">Servicios</Link>
          </li>
          <li>
            <Link href="#cursos">Cursos</Link>
          </li>
          <li>
            <Link href="#ubicacion">Ubicación</Link>
          </li>
        </ul>
        <WhatsAppButton message="Hola! Quiero reservar un turno en Diamond Estudio">
          Reservar
        </WhatsAppButton>
      </div>
    </nav>
  );
}
