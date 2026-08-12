import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import CourseForm from "../CourseForm";
import { updateCourse } from "../actions";

export const dynamic = "force-dynamic";

export default async function EditarCursoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = createAdminClient();
  const { data: curso } = await supabase
    .from("courses")
    .select(
      "id, name, price, next_date, description, whatsapp_message, sort_order, active, image_url"
    )
    .eq("id", id)
    .single();

  if (!curso) {
    notFound();
  }

  return (
    <div>
      <h1>Editar curso</h1>
      <CourseForm action={updateCourse} defaultValues={curso} />
    </div>
  );
}
