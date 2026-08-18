import Image from "next/image";
import styles from "./servicios.module.css";

type Category = {
  id: string;
  name: string;
};

type ServiceFormProps = {
  action: (formData: FormData) => void;
  categories: Category[];
  defaultValues?: {
    id?: string;
    name?: string;
    price?: string;
    description?: string;
    whatsapp_message?: string | null;
    category_id?: string | null;
    sort_order?: number;
    active?: boolean;
    image_url?: string | null;
  };
};

export default function ServiceForm({
  action,
  categories,
  defaultValues,
}: ServiceFormProps) {
  return (
    <form action={action} className={styles.form}>
      {defaultValues?.id && (
        <input type="hidden" name="id" value={defaultValues.id} />
      )}
      <label>
        Nombre
        <input
          type="text"
          name="name"
          defaultValue={defaultValues?.name}
          required
        />
      </label>
      <label>
        Precio
        <input
          type="text"
          name="price"
          defaultValue={defaultValues?.price}
          placeholder='Ej: "Desde $15.000" o "Consultar"'
          required
        />
      </label>
      <label>
        Descripción
        <textarea
          name="description"
          defaultValue={defaultValues?.description}
          rows={3}
        />
      </label>
      <label>
        Categoría
        <select
          name="category_id"
          defaultValue={defaultValues?.category_id ?? ""}
        >
          <option value="">Sin categoría</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        <span className={styles.hint}>
          Se gestionan en{" "}
          <a href="/admin/categorias" target="_blank" rel="noreferrer">
            Categorías
          </a>
          .
        </span>
      </label>
      <label>
        Mensaje de WhatsApp (opcional)
        <input
          type="text"
          name="whatsapp_message"
          defaultValue={defaultValues?.whatsapp_message ?? ""}
          placeholder={`Hola! Quiero reservar un turno para ${
            defaultValues?.name || "este servicio"
          }`}
        />
        <span className={styles.hint}>
          Si lo dejás vacío, se arma automáticamente con el nombre del
          servicio.
        </span>
      </label>

      {defaultValues?.image_url && (
        <div className={styles.currentImage}>
          <Image
            src={defaultValues.image_url}
            alt=""
            width={120}
            height={90}
            className={styles.currentImagePreview}
          />
          <label className={styles.checkboxLabel}>
            <input type="checkbox" name="remove_image" />
            Quitar imagen actual
          </label>
        </div>
      )}
      <label>
        {defaultValues?.image_url ? "Reemplazar imagen" : "Imagen"}
        <input
          type="file"
          name="image"
          accept="image/png,image/jpeg,image/webp,image/gif"
        />
        <span className={styles.hint}>
          Se optimiza y comprime automáticamente al guardar.
        </span>
      </label>

      <label>
        Orden (menor número aparece primero)
        <input
          type="number"
          name="sort_order"
          defaultValue={defaultValues?.sort_order ?? 0}
        />
      </label>
      <label className={styles.checkboxLabel}>
        <input
          type="checkbox"
          name="active"
          defaultChecked={defaultValues?.active ?? true}
        />
        Activo (visible en la web)
      </label>
      <button type="submit" className={styles.submit}>
        Guardar
      </button>
    </form>
  );
}
