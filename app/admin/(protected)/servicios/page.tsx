import Image from "next/image";
import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { deleteService, toggleServiceActive } from "./actions";
import DeleteButton from "./DeleteButton";
import styles from "./servicios.module.css";

export const dynamic = "force-dynamic";

type Service = {
  id: string;
  name: string;
  price: string;
  active: boolean;
  sort_order: number;
  image_url: string | null;
};

export default async function ServiciosPage() {
  const supabase = createAdminClient();
  const { data: services, error } = await supabase
    .from("services")
    .select("id, name, price, active, sort_order, image_url")
    .order("sort_order")
    .returns<Service[]>();

  if (error) {
    return <p>Error al cargar servicios: {error.message}</p>;
  }

  return (
    <div>
      <div className={styles.header}>
        <h1>Servicios</h1>
        <Link href="/admin/servicios/nuevo" className={styles.newBtn}>
          + Nuevo servicio
        </Link>
      </div>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Imagen</th>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Orden</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {(services ?? []).map((service) => (
              <tr key={service.id}>
                <td>
                  {service.image_url ? (
                    <Image
                      src={service.image_url}
                      alt=""
                      width={48}
                      height={48}
                      className={styles.thumb}
                    />
                  ) : (
                    <span className={styles.thumbPlaceholder}>—</span>
                  )}
                </td>
                <td>{service.name}</td>
                <td>{service.price}</td>
                <td>{service.sort_order}</td>
                <td>{service.active ? "Activo" : "Inactivo"}</td>
                <td>
                  <div className={styles.actions}>
                    <Link
                      href={`/admin/servicios/${service.id}`}
                      className={styles.actionBtn}
                    >
                      Editar
                    </Link>
                    <form action={toggleServiceActive}>
                      <input type="hidden" name="id" value={service.id} />
                      <input
                        type="hidden"
                        name="active"
                        value={String(service.active)}
                      />
                      <button type="submit" className={styles.actionBtn}>
                        {service.active ? "Desactivar" : "Activar"}
                      </button>
                    </form>
                    <DeleteButton
                      id={service.id}
                      name={service.name}
                      action={deleteService}
                    />
                  </div>
                </td>
              </tr>
            ))}
            {(services ?? []).length === 0 && (
              <tr>
                <td colSpan={6}>Todavía no hay servicios cargados.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
