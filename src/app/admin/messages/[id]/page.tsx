import { requireAdmin } from "@/lib/auth";
import { getMessageById } from "@/actions/messageActions";
import AdminMessageDetailPageContent from "@/components/pages/AdminMessageDetailPageContent";

type Props = { params: Promise<{ id: string }> };

export default async function MessageDetailPage({ params }: Props) {
  await requireAdmin();
  const { id } = await params;
  const msg = await getMessageById(id);
  return <AdminMessageDetailPageContent message={msg} />;
}
