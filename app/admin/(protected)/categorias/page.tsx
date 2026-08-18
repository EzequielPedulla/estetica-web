import { createAdminClient } from "@/lib/supabase/admin";
import { createCategory, deleteCategory, updateCategory } from "./actions";
import DeleteButton from "./DeleteButton";
import styles from "./categorias.module.css";

export const dynamic = "force-dynamic";

type Category = {
  id: string;
  name: string;
  sort_order: number;
};

export default async function CategoriasPage() {
  const supabase = createAdminClient();
  const [{ data: categories, error }, { data: services }] = await Promise.all([
    supabase
      .from("categories")
      .select("id, name, sort_order")
      .order("sort_order")
      .returns<Category[]>(),
    supabase.from("services").select("category_id"),
  ]);

  if (error) {
    return <p>Error al cargar categorías: {error.message}</p>;
  }

  const counts = new Map<string, number>();
  for (const service of services ?? []) {
    if (!service.category_id) continue;
    counts.set(service.category_id, (counts.get(service.category_id) ?? 0) + 1);
  }

  return (
    <div>
      <div className={styles.header}>
        <h1>Categorías</h1>
      </div>
      <p className={styles.hint}>
        Se usan para ordenar los servicios en la web (Uñas, Pestañas, Cejas,
        etc). Podés crear, renombrar, reordenar o borrar las que necesites.
      </p>

      <div className={styles.list}>
        {(categories ?? []).map((category) => (
          <div className={styles.row} key={category.id}>
            <form action={updateCategory} className={styles.rowForm}>
              <input type="hidden" name="id" value={category.id} />
              <input
                type="text"
                name="name"
                defaultValue={category.name}
                className={styles.nameInput}
                required
              />
              <input
                type="number"
                name="sort_order"
                defaultValue={category.sort_order}
                className={styles.orderInput}
                aria-label="Orden"
              />
              <button type="submit" className={styles.actionBtn}>
                Guardar
              </button>
            </form>
            <span className={styles.count}>
              {counts.get(category.id) ?? 0} servicio(s)
            </span>
            <div className={styles.rowActions}>
              <DeleteButton
                id={category.id}
                name={category.name}
                count={counts.get(category.id) ?? 0}
                action={deleteCategory}
              />
            </div>
          </div>
        ))}
        {(categories ?? []).length === 0 && (
          <p className={styles.empty}>Todavía no hay categorías cargadas.</p>
        )}
      </div>

      <form action={createCategory} className={styles.newForm}>
        <input
          type="text"
          name="name"
          placeholder="Nombre de la categoría (ej: Skincare)"
          className={styles.nameInput}
          required
        />
        <input
          type="number"
          name="sort_order"
          placeholder="Orden"
          defaultValue={(categories ?? []).length}
          className={styles.orderInput}
          aria-label="Orden"
        />
        <button type="submit" className={styles.submit}>
          + Agregar categoría
        </button>
      </form>
    </div>
  );
}
