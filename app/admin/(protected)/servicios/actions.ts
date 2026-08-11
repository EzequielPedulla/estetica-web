"use server";

import sharp from "sharp";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdminUser } from "@/lib/supabase/require-admin";

const IMAGE_BUCKET = "images";
const IMAGE_MAX_WIDTH = 1600;
const IMAGE_QUALITY = 80;

function readServiceFields(formData: FormData) {
  return {
    name: String(formData.get("name") ?? "").trim(),
    price: String(formData.get("price") ?? "").trim(),
    description: String(formData.get("description") ?? "").trim(),
    sort_order: Number(formData.get("sort_order") ?? 0),
    active: formData.get("active") === "on",
  };
}

function extractStoragePath(imageUrl: string) {
  const marker = `/storage/v1/object/public/${IMAGE_BUCKET}/`;
  const idx = imageUrl.indexOf(marker);
  return idx === -1 ? null : imageUrl.slice(idx + marker.length);
}

async function uploadServiceImage(
  supabase: ReturnType<typeof createAdminClient>,
  file: File
) {
  const original = Buffer.from(await file.arrayBuffer());
  const optimized = await sharp(original)
    .rotate()
    .resize({ width: IMAGE_MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: IMAGE_QUALITY })
    .toBuffer();

  const path = `services/${crypto.randomUUID()}.webp`;

  const { error } = await supabase.storage
    .from(IMAGE_BUCKET)
    .upload(path, optimized, { contentType: "image/webp" });

  if (error) throw new Error(error.message);

  const {
    data: { publicUrl },
  } = supabase.storage.from(IMAGE_BUCKET).getPublicUrl(path);

  return publicUrl;
}

async function deleteServiceImage(
  supabase: ReturnType<typeof createAdminClient>,
  imageUrl: string | null | undefined
) {
  if (!imageUrl) return;
  const path = extractStoragePath(imageUrl);
  if (!path) return;
  await supabase.storage.from(IMAGE_BUCKET).remove([path]);
}

export async function createService(formData: FormData) {
  await requireAdminUser();
  const supabase = createAdminClient();
  const fields: Record<string, unknown> = readServiceFields(formData);

  const image = formData.get("image");
  if (image instanceof File && image.size > 0) {
    fields.image_url = await uploadServiceImage(supabase, image);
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
    fields.image_url = await uploadServiceImage(supabase, image);
    await deleteServiceImage(supabase, existing?.image_url);
  } else if (removeImage) {
    const { data: existing } = await supabase
      .from("services")
      .select("image_url")
      .eq("id", id)
      .single();
    await deleteServiceImage(supabase, existing?.image_url);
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

  await deleteServiceImage(supabase, existing?.image_url);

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
