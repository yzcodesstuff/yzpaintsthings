import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, verifyAdminToken } from "@/lib/admin-auth";
import UploadForm from "./upload-form";

export default function UploadPage() {
  const token = cookies().get(ADMIN_COOKIE)?.value;

  if (!verifyAdminToken(token)) {
    redirect("/admin");
  }

  return <UploadForm />;
}
