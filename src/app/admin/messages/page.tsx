import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export default async function MessageInboxPage() {
  await requireAdmin();
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 className="text-2xl font-bold mb-6">Contact Messages</h1>
      <div className="space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className="border p-4 rounded-lg">
            <p className="font-semibold">
              {msg.name} — {msg.email}
            </p>
            <p className="text-gray-700 mt-2">{msg.message}</p>
            <p className="text-sm mt-2">{msg.read ? "✅ Read" : "🔴 Unread"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
