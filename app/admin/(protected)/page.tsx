import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import styles from "./panel.module.css";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const adminClient = createAdminClient();
  const [{ data: services }, { data: courses }, { data: categories }] =
    await Promise.all([
      adminClient.from("services").select("active"),
      adminClient.from("courses").select("active"),
      adminClient.from("categories").select("id"),
    ]);

  const serviceStats = {
    total: services?.length ?? 0,
    active: services?.filter((s) => s.active).length ?? 0,
  };
  const courseStats = {
    total: courses?.length ?? 0,
    active: courses?.filter((c) => c.active).length ?? 0,
  };
  const categoryCount = categories?.length ?? 0;

  return (
    <div>
      <h1 className={styles.title}>Panel</h1>
      <p className={styles.subtitle}>Elegí una sección para empezar a editar.</p>

      <div className={styles.grid}>
        <Link href="/admin/servicios" className={styles.card}>
          <span className={styles.cardEyebrow}>Servicios</span>
          <span className={styles.cardCount}>{serviceStats.total}</span>
          <span className={styles.cardMeta}>
            {serviceStats.active} activo{serviceStats.active === 1 ? "" : "s"}{" "}
            en la web
          </span>
          <span className={styles.cardLink}>Gestionar servicios →</span>
        </Link>

        <Link href="/admin/cursos" className={styles.card}>
          <span className={styles.cardEyebrow}>Cursos</span>
          <span className={styles.cardCount}>{courseStats.total}</span>
          <span className={styles.cardMeta}>
            {courseStats.active} activo{courseStats.active === 1 ? "" : "s"} en
            la web
          </span>
          <span className={styles.cardLink}>Gestionar cursos →</span>
        </Link>

        <Link href="/admin/categorias" className={styles.card}>
          <span className={styles.cardEyebrow}>Categorías</span>
          <span className={styles.cardCount}>{categoryCount}</span>
          <span className={styles.cardMeta}>para ordenar los servicios</span>
          <span className={styles.cardLink}>Gestionar categorías →</span>
        </Link>
      </div>
    </div>
  );
}
