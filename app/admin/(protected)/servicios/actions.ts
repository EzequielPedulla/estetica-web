"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdminUser } from "@/lib/supabase/require-admin";

function readServiceFields(formData: FormData) {
  return {
    name: String(formData.get("name") ?? "").trim(),
    price: String(formData.get("price") ?? "").trim(),
    description: String(formData.get("description") ?? "").trim(),
    sort_order: Number(formData.get("sort_order") ?? 0),
    active: formData.get("active") === "on",
  };
}

export async function createService(formData: FormData) {
  await requireAdminUser();
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("services")
    .insert(readServiceFields(formData));

  if (error) throw new Error(error.message);

  revalidatePath("/admin/servicios");
  revalidatePath("/");
  redirect("/admin/servicios");
}

export async function updateService(formData: FormData) {
  await requireAdminUser();
  const id = String(formData.get("id"));
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("services")
    .update(readServiceFields(formData))
    .eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/admin/servicios");
  revalidatePath("/");
  redirect("/admin/servicios");
}

export async function deleteService(formData: FormData) {
  await requireAdminUser();
  const id = String(formData.get("id"));
  const supabase = createAdminClient();
  const { error } = await supabase.from("services").delete().eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/admin/servicios");
  revalidatePath("/");
}

export async function toggleServiceActive(formData: FormData) {
  await requireAdminUser();
  const id = String(formData.get("id"));
  const current = formData.get("active") === "true";
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("services")
    .update({ active: !current })
    .eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/admin/servicios");
  revalidatePath("/");
}
