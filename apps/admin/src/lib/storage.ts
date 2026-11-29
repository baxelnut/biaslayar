// Utils
import { supabase } from "@/lib/supabase";

export const IMAGE_ACCEPT = "image/jpeg,image/png,image/webp,image/avif";
export const IMAGE_MAX_BYTES = 10 * 1024 * 1024;

const IMAGE_EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

type Bucket = "media" | "press";

export function publicUrl(bucket: Bucket, path: string) {
  return supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl;
}

export function validateImageFile(file: File) {
  if (!(file.type in IMAGE_EXTENSIONS))
    return "Format gambar harus JPG, PNG, WebP, atau AVIF.";
  if (file.size > IMAGE_MAX_BYTES) return "Ukuran gambar maksimal 10 MB.";
  return undefined;
}

export async function uploadImage(file: File, folder: string) {
  const extension = IMAGE_EXTENSIONS[file.type];
  if (!extension) throw new Error("Format gambar tidak didukung.");

  const path = `${folder}/${crypto.randomUUID()}.${extension}`;
  const { error } = await supabase.storage
    .from("media")
    .upload(path, file, { contentType: file.type, cacheControl: "31536000" });

  if (error) throw error;
  return path;
}

export async function removeFiles(
  paths: ReadonlyArray<string>,
  bucket: Bucket = "media",
) {
  if (paths.length === 0) return;
  await supabase.storage.from(bucket).remove([...paths]);
}
