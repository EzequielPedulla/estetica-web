import { ReactNode } from "react";
import Link from "next/link";
import LogoutButton from "../LogoutButton";
import styles from "./admin-layout.module.css";

export const dynamic = "force-dynamic";

export default function ProtectedAdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className={styles.wrap}>
      <header className={styles.header}>
        <nav className={styles.nav}>
          <Link href="/admin">Panel</Link>
          <Link href="/admin/servicios">Servicios</Link>
          <Link href="/admin/categorias">Categorías</Link>
          <Link href="/admin/cursos">Cursos</Link>
        </nav>
        <LogoutButton />
      </header>
      <main className={styles.main}>{children}</main>
    </div>
  );
}
