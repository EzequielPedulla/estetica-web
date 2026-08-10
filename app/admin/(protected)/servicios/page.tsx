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
};

export default async function ServiciosPage() {
  const supabase = createAdminClient();
  const { data: services, error } = await supabase
    .from("services")
    .select("id, name, price, active, sort_order")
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
      <table className={styles.table}>
        <thead>
          <tr>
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
              <td>{service.name}</td>
              <td>{service.price}</td>
              <td>{service.sort_order}</td>
              <td>{service.active ? "Activo" : "Inactivo"}</td>
              <td className={styles.actions}>
                <Link href={`/admin/servicios/${service.id}`}>Editar</Link>
                <form action={toggleServiceActive}>
                  <input type="hidden" name="id" value={service.id} />
                  <input
                    type="hidden"
                    name="active"
                    value={String(service.active)}
                  />
                  <button type="submit">
                    {service.active ? "Desactivar" : "Activar"}
                  </button>
                </form>
                <DeleteButton
                  id={service.id}
                  name={service.name}
                  action={deleteService}
                />
              </td>
            </tr>
          ))}
          {(services ?? []).length === 0 && (
            <tr>
              <td colSpan={5}>Todavía no hay servicios cargados.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
