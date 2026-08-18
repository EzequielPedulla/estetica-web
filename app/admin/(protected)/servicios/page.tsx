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
  category: { name: string } | null;
};

function ServiceActions({
  service,
}: {
  service: Service;
}) {
  return (
    <div className={styles.actions}>
      <Link href={`/admin/servicios/${service.id}`} className={styles.actionBtn}>
        Editar
      </Link>
      <form action={toggleServiceActive}>
        <input type="hidden" name="id" value={service.id} />
        <input type="hidden" name="active" value={String(service.active)} />
        <button type="submit" className={styles.actionBtn}>
          {service.active ? "Desactivar" : "Activar"}
        </button>
      </form>
      <DeleteButton id={service.id} name={service.name} action={deleteService} />
    </div>
  );
}

function Thumb({ service }: { service: Service }) {
  return service.image_url ? (
    <Image
      src={service.image_url}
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

export default async function ServiciosPage() {
  const supabase = createAdminClient();
  const { data: services, error } = await supabase
    .from("services")
    .select(
      "id, name, price, active, sort_order, image_url, category:categories(name)"
    )
    .order("sort_order")
    .returns<Service[]>();

  if (error) {
    return <p>Error al cargar servicios: {error.message}</p>;
  }

  const list = services ?? [];

  return (
    <div>
      <div className={styles.header}>
        <h1>Servicios</h1>
        <Link href="/admin/servicios/nuevo" className={styles.newBtn}>
          + Nuevo servicio
        </Link>
      </div>

      {list.length === 0 && (
        <p className={styles.empty}>Todavía no hay servicios cargados.</p>
      )}

      {list.length > 0 && (
        <>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Imagen</th>
                  <th>Nombre</th>
                  <th>Categoría</th>
                  <th>Precio</th>
                  <th>Orden</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {list.map((service) => (
                  <tr key={service.id}>
                    <td>
                      <Thumb service={service} />
                    </td>
                    <td>{service.name}</td>
                    <td>{service.category?.name ?? "—"}</td>
                    <td>{service.price}</td>
                    <td>{service.sort_order}</td>
                    <td>
                      <StatusBadge active={service.active} />
                    </td>
                    <td>
                      <ServiceActions service={service} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={styles.cardList}>
            {list.map((service) => (
              <div className={styles.rowCard} key={service.id}>
                <div className={styles.rowCardTop}>
                  <Thumb service={service} />
                  <div className={styles.rowCardInfo}>
                    <span className={styles.rowCardName}>{service.name}</span>
                    <span className={styles.rowCardMeta}>
                      {service.category?.name ?? "Sin categoría"} ·{" "}
                      {service.price} · Orden {service.sort_order}
                    </span>
                  </div>
                  <StatusBadge active={service.active} />
                </div>
                <ServiceActions service={service} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
