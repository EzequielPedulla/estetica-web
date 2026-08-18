"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdminUser } from "@/lib/supabase/require-admin";

function readCategoryFields(formData: FormData) {
  return {
    name: String(formData.get("name") ?? "").trim(),
    sort_order: Number(formData.get("sort_order") ?? 0),
  };
}

export async function createCategory(formData: FormData) {
  await requireAdminUser();
  const supabase = createAdminClient();
  const fields = readCategoryFields(formData);

  if (!fields.name) return;

  const { error } = await supabase.from("categories").insert(fields);

  if (error) throw new Error(error.message);

  revalidatePath("/admin/categorias");
  revalidatePath("/admin/servicios");
  revalidatePath("/");
}

export async function updateCategory(formData: FormData) {
  await requireAdminUser();
  const id = String(formData.get("id"));
  const supabase = createAdminClient();
  const fields = readCategoryFields(formData);

  const { error } = await supabase
    .from("categories")
    .update(fields)
    .eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/admin/categorias");
  revalidatePath("/admin/servicios");
  revalidatePath("/");
}

export async function deleteCategory(formData: FormData) {
  await requireAdminUser();
  const id = String(formData.get("id"));
  const supabase = createAdminClient();

  const { error } = await supabase.from("categories").delete().eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/admin/categorias");
  revalidatePath("/admin/servicios");
  revalidatePath("/");
}
