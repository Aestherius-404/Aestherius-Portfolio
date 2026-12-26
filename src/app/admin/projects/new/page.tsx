import { requireAdmin } from "@/lib/auth";
import AdminNewProjectPageContent from "@/components/pages/AdminNewProjectPageContent";

export default async function NewProjectPage() {
  await requireAdmin();
  return <AdminNewProjectPageContent />;
}
