import Image from "next/image";
import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { deleteCourse, toggleCourseActive } from "./actions";
import DeleteButton from "./DeleteButton";
import styles from "./cursos.module.css";

export const dynamic = "force-dynamic";

type Course = {
  id: string;
  name: string;
  price: string | null;
  next_date: string | null;
  active: boolean;
  sort_order: number;
  image_url: string | null;
};

function CourseActions({ curso }: { curso: Course }) {
  return (
    <div className={styles.actions}>
      <Link href={`/admin/cursos/${curso.id}`} className={styles.actionBtn}>
        Editar
      </Link>
      <form action={toggleCourseActive}>
        <input type="hidden" name="id" value={curso.id} />
        <input type="hidden" name="active" value={String(curso.active)} />
        <button type="submit" className={styles.actionBtn}>
          {curso.active ? "Desactivar" : "Activar"}
        </button>
      </form>
      <DeleteButton id={curso.id} name={curso.name} action={deleteCourse} />
    </div>
  );
}

function Thumb({ curso }: { curso: Course }) {
  return curso.image_url ? (
    <Image
      src={curso.image_url}
      alt=""
      width={48}
      height={48}
      className={styles.thumb}
    />
  ) : (
    <span className={styles.thumbPlaceholder}>—</span>
  );
}

function StatusBadge({ active }: { active: boolean }) {
  return (
    <span className={`${styles.badge} ${active ? styles.badgeActive : ""}`}>
      {active ? "Activo" : "Inactivo"}
    </span>
  );
}

export default async function CursosPage() {
  const supabase = createAdminClient();
  const { data: cursos, error } = await supabase
    .from("courses")
    .select("id, name, price, next_date, active, sort_order, image_url")
    .order("sort_order")
    .returns<Course[]>();

  if (error) {
    return <p>Error al cargar cursos: {error.message}</p>;
  }

  const list = cursos ?? [];

  return (
    <div>
      <div className={styles.header}>
        <h1>Cursos</h1>
        <Link href="/admin/cursos/nuevo" className={styles.newBtn}>
          + Nuevo curso
        </Link>
      </div>

      {list.length === 0 && (
        <p className={styles.empty}>Todavía no hay cursos cargados.</p>
      )}

      {list.length > 0 && (
        <>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Imagen</th>
                  <th>Nombre</th>
                  <th>Precio</th>
                  <th>Próxima fecha</th>
                  <th>Orden</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {list.map((curso) => (
                  <tr key={curso.id}>
                    <td>
                      <Thumb curso={curso} />
                    </td>
                    <td>{curso.name}</td>
                    <td>{curso.price ?? "—"}</td>
                    <td>{curso.next_date ?? "—"}</td>
                    <td>{curso.sort_order}</td>
                    <td>
                      <StatusBadge active={curso.active} />
                    </td>
                    <td>
                      <CourseActions curso={curso} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={styles.cardList}>
            {list.map((curso) => (
              <div className={styles.rowCard} key={curso.id}>
                <div className={styles.rowCardTop}>
                  <Thumb curso={curso} />
                  <div className={styles.rowCardInfo}>
                    <span className={styles.rowCardName}>{curso.name}</span>
                    <span className={styles.rowCardMeta}>
                      {curso.price ?? "Consultar"}
                      {curso.next_date ? ` · ${curso.next_date}` : ""} · Orden{" "}
                      {curso.sort_order}
                    </span>
                  </div>
                  <StatusBadge active={curso.active} />
                </div>
                <CourseActions curso={curso} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
