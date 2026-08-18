"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdminUser } from "@/lib/supabase/require-admin";
import {
  uploadOptimizedImage,
  deleteStorageImage,
} from "@/lib/supabase/storage-images";

function readServiceFields(formData: FormData) {
  return {
    name: String(formData.get("name") ?? "").trim(),
    price: String(formData.get("price") ?? "").trim(),
    description: String(formData.get("description") ?? "").trim(),
    whatsapp_message: String(formData.get("whatsapp_message") ?? "").trim() || null,
    category_id: String(formData.get("category_id") ?? "").trim() || null,
    sort_order: Number(formData.get("sort_order") ?? 0),
    active: formData.get("active") === "on",
  };
}

export async function createService(formData: FormData) {
  await requireAdminUser();
  const supabase = createAdminClient();
  const fields: Record<string, unknown> = readServiceFields(formData);

  const image = formData.get("image");
  if (image instanceof File && image.size > 0) {
    fields.image_url = await uploadOptimizedImage(supabase, image, "services");
  }

  const { error } = await supabase.from("services").insert(fields);

  if (error) throw new Error(error.message);

  revalidatePath("/admin/servicios");
  revalidatePath("/");
  redirect("/admin/servicios");
}

export async function updateService(formData: FormData) {
  await requireAdminUser();
  const id = String(formData.get("id"));
  const supabase = createAdminClient();
  const fields: Record<string, unknown> = readServiceFields(formData);

  const image = formData.get("image");
  const removeImage = formData.get("remove_image") === "on";

  if (image instanceof File && image.size > 0) {
    const { data: existing } = await supabase
      .from("services")
      .select("image_url")
      .eq("id", id)
      .single();
    fields.image_url = await uploadOptimizedImage(supabase, image, "services");
    await deleteStorageImage(supabase, existing?.image_url);
  } else if (removeImage) {
    const { data: existing } = await supabase
      .from("services")
      .select("image_url")
      .eq("id", id)
      .single();
    await deleteStorageImage(supabase, existing?.image_url);
    fields.image_url = null;
  }

  const { error } = await supabase
    .from("services")
    .update(fields)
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

  const { data: existing } = await supabase
    .from("services")
    .select("image_url")
    .eq("id", id)
    .single();

  const { error } = await supabase.from("services").delete().eq("id", id);

  if (error) throw new Error(error.message);

  await deleteStorageImage(supabase, existing?.image_url);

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
