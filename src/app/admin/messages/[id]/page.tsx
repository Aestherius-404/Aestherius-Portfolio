import { requireAdmin } from "@/lib/auth";
import { getMessageById, markRead, markUnread, deleteMessage } from "@/actions/messageActions";
import Link from "next/link";

type Props = { params: Promise<{ id: string }> };

export default async function MessageDetailPage({ params }: Props) {
  await requireAdmin();
  const { id } = await params;
  const msg = await getMessageById(id);

  if (!msg) {
    return <p>Message not found</p>;
  }

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <Link href="/admin/messages" className="text-blue-600 mb-4 inline-block">
        ← Back to inbox
      </Link>
      <h1 className="text-2xl font-bold mb-2">Message from {msg.name}</h1>
      <p className="text-gray-500">{msg.email}</p>
      <p className="text-sm mt-1">{msg.read ? "✅ Read" : "🔴 Unread"}</p>
      <div className="my-6 border p-4 rounded-lg">
        <p>{msg.message}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <form action={markRead.bind(null, msg.id)}>
          <button className="px-3 py-1 bg-green-600 text-white rounded">Mark Read</button>
        </form>
        <form action={markUnread.bind(null, msg.id)}>
          <button className="px-3 py-1 bg-amber-600 text-white rounded">Mark Unread</button>
        </form>
        <a
          href={`mailto:${msg.email}?subject=Re: Your message&body=Hello ${msg.name},`}
          className="px-3 py-1 bg-sky-500 text-white rounded"
        >
          Reply by Email
        </a>
        <form action={deleteMessage.bind(null, msg.id)}>
          <button className="px-3 py-1 bg-red-600 text-white rounded">Delete</button>
        </form>
      </div>
    </div>
  );
}
