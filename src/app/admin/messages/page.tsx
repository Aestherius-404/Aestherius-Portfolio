import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import AdminMessageInboxPageContent from "@/components/pages/AdminMessageInboxPageContent";

export default async function MessageInboxPage() {
  await requireAdmin();
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });

  return <AdminMessageInboxPageContent messages={messages} />;
}
