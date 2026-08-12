import Image from "next/image";
import styles from "./cursos.module.css";

type CourseFormProps = {
  action: (formData: FormData) => void;
  defaultValues?: {
    id?: string;
    name?: string;
    price?: string | null;
    next_date?: string | null;
    description?: string | null;
    whatsapp_message?: string;
    sort_order?: number;
    active?: boolean;
    image_url?: string | null;
  };
};

export default function CourseForm({
  action,
  defaultValues,
}: CourseFormProps) {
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
        Precio (opcional)
        <input
          type="text"
          name="price"
          defaultValue={defaultValues?.price ?? ""}
          placeholder='Ej: "$45.000" (vacío = "Consultá cupos por WhatsApp")'
        />
      </label>
      <label>
        Próxima fecha (opcional)
        <input
          type="text"
          name="next_date"
          defaultValue={defaultValues?.next_date ?? ""}
          placeholder='Ej: "Sábado 20/9"'
        />
      </label>
      <label>
        Descripción
        <textarea
          name="description"
          defaultValue={defaultValues?.description ?? ""}
          rows={3}
        />
      </label>
      <label>
        Mensaje de WhatsApp
        <input
          type="text"
          name="whatsapp_message"
          defaultValue={defaultValues?.whatsapp_message}
          placeholder="Hola! Quiero inscribirme al curso de..."
          required
        />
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
