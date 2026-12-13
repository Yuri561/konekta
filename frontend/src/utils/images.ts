export async function imageToDataUrl(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("Fichye sa a pa yon foto.");
  if (file.size > 10 * 1024 * 1024) throw new Error("Foto a pa dwe depase 10 MB.");

  const image = await createImageBitmap(file);
  const longest = Math.max(image.width, image.height);
  const scale = Math.min(1, 960 / longest);
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.width * scale));
  canvas.height = Math.max(1, Math.round(image.height * scale));
  canvas.getContext("2d")?.drawImage(image, 0, 0, canvas.width, canvas.height);
  image.close();
  return canvas.toDataURL("image/jpeg", 0.75);
}
