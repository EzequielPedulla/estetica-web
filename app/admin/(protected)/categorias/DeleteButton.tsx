"use client";

import styles from "./categorias.module.css";

type DeleteButtonProps = {
  id: string;
  name: string;
  count: number;
  action: (formData: FormData) => void;
};

export default function DeleteButton({
  id,
  name,
  count,
  action,
}: DeleteButtonProps) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        const extra =
          count > 0
            ? ` Los ${count} servicio(s) que la usan quedarán sin categoría.`
            : "";
        if (
          !confirm(
            `¿Borrar la categoría "${name}"? Esta acción no se puede deshacer.${extra}`
          )
        ) {
          e.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className={`${styles.actionBtn} ${styles.danger}`}
      >
        Borrar
      </button>
    </form>
  );
}
