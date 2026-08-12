"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdminUser } from "@/lib/supabase/require-admin";
import {
  uploadOptimizedImage,
  deleteStorageImage,
} from "@/lib/supabase/storage-images";

function readCourseFields(formData: FormData) {
  return {
    name: String(formData.get("name") ?? "").trim(),
    price: String(formData.get("price") ?? "").trim() || null,
    next_date: String(formData.get("next_date") ?? "").trim() || null,
    description: String(formData.get("description") ?? "").trim() || null,
    whatsapp_message: String(formData.get("whatsapp_message") ?? "").trim(),
    sort_order: Number(formData.get("sort_order") ?? 0),
    active: formData.get("active") === "on",
  };
}

export async function createCourse(formData: FormData) {
  await requireAdminUser();
  const supabase = createAdminClient();
  const fields: Record<string, unknown> = readCourseFields(formData);

  const image = formData.get("image");
  if (image instanceof File && image.size > 0) {
    fields.image_url = await uploadOptimizedImage(supabase, image, "courses");
  }

  const { error } = await supabase.from("courses").insert(fields);

  if (error) throw new Error(error.message);

  revalidatePath("/admin/cursos");
  revalidatePath("/");
  redirect("/admin/cursos");
}

export async function updateCourse(formData: FormData) {
  await requireAdminUser();
  const id = String(formData.get("id"));
  const supabase = createAdminClient();
  const fields: Record<string, unknown> = readCourseFields(formData);

  const image = formData.get("image");
  const removeImage = formData.get("remove_image") === "on";

  if (image instanceof File && image.size > 0) {
    const { data: existing } = await supabase
      .from("courses")
      .select("image_url")
      .eq("id", id)
      .single();
    fields.image_url = await uploadOptimizedImage(supabase, image, "courses");
    await deleteStorageImage(supabase, existing?.image_url);
  } else if (removeImage) {
    const { data: existing } = await supabase
      .from("courses")
      .select("image_url")
      .eq("id", id)
      .single();
    await deleteStorageImage(supabase, existing?.image_url);
    fields.image_url = null;
  }

  const { error } = await supabase
    .from("courses")
    .update(fields)
    .eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/admin/cursos");
  revalidatePath("/");
  redirect("/admin/cursos");
}

export async function deleteCourse(formData: FormData) {
  await requireAdminUser();
  const id = String(formData.get("id"));
  const supabase = createAdminClient();

  const { data: existing } = await supabase
    .from("courses")
    .select("image_url")
    .eq("id", id)
    .single();

  const { error } = await supabase.from("courses").delete().eq("id", id);

  if (error) throw new Error(error.message);

  await deleteStorageImage(supabase, existing?.image_url);

  revalidatePath("/admin/cursos");
  revalidatePath("/");
}

export async function toggleCourseActive(formData: FormData) {
  await requireAdminUser();
  const id = String(formData.get("id"));
  const current = formData.get("active") === "true";
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("courses")
    .update({ active: !current })
    .eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/admin/cursos");
  revalidatePath("/");
}
