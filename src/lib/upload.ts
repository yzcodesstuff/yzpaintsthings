export async function uploadImage(file: File): Promise<string> {
  const prep = await fetch("/api/uploads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ filename: file.name.replace(/\.[^.]+$/, ""), contentType: file.type, size: file.size }) });
  const data = await prep.json();
  if (!prep.ok) throw new Error(data.error || "Could not prepare photo upload");
  const result = await fetch(data.uploadUrl, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
  if (!result.ok) throw new Error("Photo upload failed. Check your R2 bucket CORS settings.");
  return data.publicUrl;
}
