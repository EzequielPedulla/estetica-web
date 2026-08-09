import styles from "./servicios.module.css";

type ServiceFormProps = {
  action: (formData: FormData) => void;
  defaultValues?: {
    id?: string;
    name?: string;
    price?: string;
    description?: string;
    sort_order?: number;
    active?: boolean;
  };
};

export default function ServiceForm({
  action,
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
