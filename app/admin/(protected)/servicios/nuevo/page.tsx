import { createAdminClient } from "@/lib/supabase/admin";
import ServiceForm from "../ServiceForm";
import { createService } from "../actions";

export const dynamic = "force-dynamic";

export default async function NuevoServicioPage() {
  const supabase = createAdminClient();
  const { data: categories } = await supabase
    .from("categories")
    .select("id, name")
    .order("sort_order");

  return (
    <div>
      <h1>Nuevo servicio</h1>
      <ServiceForm action={createService} categories={categories ?? []} />
    </div>
  );
}
