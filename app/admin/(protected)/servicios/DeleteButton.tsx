"use client";

import styles from "./servicios.module.css";

type DeleteButtonProps = {
  id: string;
  name: string;
  action: (formData: FormData) => void;
};

export default function DeleteButton({ id, name, action }: DeleteButtonProps) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(`¿Borrar "${name}"? Esta acción no se puede deshacer.`)) {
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
