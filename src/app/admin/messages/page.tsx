import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import Link from "next/link";
import { markRead, markUnread, deleteMessage } from "@/actions/messageActions";

export default async function MessageInboxPage() {
  await requireAdmin();
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 className="text-2xl font-bold mb-6">Contact Messages</h1>
      <div className="space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className="border p-4 rounded-lg">
            <p className="font-semibold">
              {msg.name} — {msg.email}
            </p>
            <p className="text-gray-700 mt-2">{msg.message.slice(0, 120)}...</p>
            <p className="text-sm mt-2">{msg.read ? "✅ Read" : "🔴 Unread"}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                href={`/admin/messages/${msg.id}`}
                className="px-3 py-1 bg-blue-600 text-white rounded"
              >
                View
              </Link>
              <form action={markRead.bind(null, msg.id)}>
                <button type="submit" className="px-3 py-1 bg-green-600 text-white rounded">
                  Mark Read
                </button>
              </form>
              <form action={markUnread.bind(null, msg.id)}>
                <button type="submit" className="px-3 py-1 bg-amber-600 text-white rounded">
                  Mark Unread
                </button>
              </form>
              <a
                href={`mailto:${msg.email}?subject=Re: Your message&body=Hello ${msg.name},`}
                className="px-3 py-1 bg-sky-500 text-white rounded"
              >
                Reply Email
              </a>
              <form action={deleteMessage.bind(null, msg.id)}>
                <button type="submit" className="px-3 py-1 bg-red-600 text-white rounded">
                  Delete
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
