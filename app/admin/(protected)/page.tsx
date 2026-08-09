import { createClient } from "@/lib/supabase/server";

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div>
      <h1>Hola, {user?.email}</h1>
      <p>Elegí una sección del menú para empezar a editar.</p>
    </div>
  );
}
