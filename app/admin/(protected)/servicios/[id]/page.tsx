import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import ServiceForm from "../ServiceForm";
import { updateService } from "../actions";

export const dynamic = "force-dynamic";

export default async function EditarServicioPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = createAdminClient();
  const [{ data: service }, { data: categories }] = await Promise.all([
    supabase
      .from("services")
      .select(
        "id, name, price, description, whatsapp_message, category_id, sort_order, active, image_url"
      )
      .eq("id", id)
      .single(),
    supabase.from("categories").select("id, name").order("sort_order"),
  ]);

  if (!service) {
    notFound();
  }

  return (
    <div>
      <h1>Editar servicio</h1>
      <ServiceForm
        action={updateService}
        categories={categories ?? []}
        defaultValues={service}
      />
    </div>
  );
}
