import sharp from "sharp";
import { createAdminClient } from "@/lib/supabase/admin";

const IMAGE_BUCKET = "images";
const IMAGE_MAX_WIDTH = 1600;
const IMAGE_QUALITY = 80;

type AdminClient = ReturnType<typeof createAdminClient>;

function extractStoragePath(imageUrl: string) {
  const marker = `/storage/v1/object/public/${IMAGE_BUCKET}/`;
  const idx = imageUrl.indexOf(marker);
  return idx === -1 ? null : imageUrl.slice(idx + marker.length);
}

export async function uploadOptimizedImage(
  supabase: AdminClient,
  file: File,
  folder: string
) {
  const original = Buffer.from(await file.arrayBuffer());
  const optimized = await sharp(original)
    .rotate()
    .resize({ width: IMAGE_MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: IMAGE_QUALITY })
    .toBuffer();

  const path = `${folder}/${crypto.randomUUID()}.webp`;

  const { error } = await supabase.storage
    .from(IMAGE_BUCKET)
    .upload(path, optimized, { contentType: "image/webp" });

  if (error) throw new Error(error.message);

  const {
    data: { publicUrl },
  } = supabase.storage.from(IMAGE_BUCKET).getPublicUrl(path);

  return publicUrl;
}

export async function deleteStorageImage(
  supabase: AdminClient,
  imageUrl: string | null | undefined
) {
  if (!imageUrl) return;
  const path = extractStoragePath(imageUrl);
  if (!path) return;
  await supabase.storage.from(IMAGE_BUCKET).remove([path]);
}
