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

  return (
    <div>
      <div className={styles.header}>
        <h1>Cursos</h1>
        <Link href="/admin/cursos/nuevo" className={styles.newBtn}>
          + Nuevo curso
        </Link>
      </div>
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
            {(cursos ?? []).map((curso) => (
              <tr key={curso.id}>
                <td>
                  {curso.image_url ? (
                    <Image
                      src={curso.image_url}
                      alt=""
                      width={48}
                      height={48}
                      className={styles.thumb}
                    />
                  ) : (
                    <span className={styles.thumbPlaceholder}>—</span>
                  )}
                </td>
                <td>{curso.name}</td>
                <td>{curso.price ?? "—"}</td>
                <td>{curso.next_date ?? "—"}</td>
                <td>{curso.sort_order}</td>
                <td>{curso.active ? "Activo" : "Inactivo"}</td>
                <td>
                  <div className={styles.actions}>
                    <Link
                      href={`/admin/cursos/${curso.id}`}
                      className={styles.actionBtn}
                    >
                      Editar
                    </Link>
                    <form action={toggleCourseActive}>
                      <input type="hidden" name="id" value={curso.id} />
                      <input
                        type="hidden"
                        name="active"
                        value={String(curso.active)}
                      />
                      <button type="submit" className={styles.actionBtn}>
                        {curso.active ? "Desactivar" : "Activar"}
                      </button>
                    </form>
                    <DeleteButton
                      id={curso.id}
                      name={curso.name}
                      action={deleteCourse}
                    />
                  </div>
                </td>
              </tr>
            ))}
            {(cursos ?? []).length === 0 && (
              <tr>
                <td colSpan={7}>Todavía no hay cursos cargados.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
