import { createClient } from "@/lib/supabase/server";
import LogoutButton from "./LogoutButton";

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div style={{ padding: 40 }}>
      <h1>Panel Diamond Estudio</h1>
      <p>Hola, {user?.email}</p>
      <p>Acá van a ir los CRUD de servicios y cursos.</p>
      <LogoutButton />
    </div>
  );
}
