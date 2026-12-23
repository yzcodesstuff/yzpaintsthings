
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AdminLogin from "./login-form";
import { ADMIN_COOKIE, verifyAdminToken } from "@/lib/admin-auth";

export default function AdminPage() {
  const token = cookies().get(ADMIN_COOKIE)?.value;

  if (verifyAdminToken(token)) {
    redirect("/admin/upload");
  }

  return <AdminLogin />;
}
