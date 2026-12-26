import type { ContactMessage } from "@prisma/client";
import Link from "next/link";
import { deleteMessage, markRead, markUnread } from "@/actions/messageActions";

export default function AdminMessageInboxPageContent({
  messages,
}: {
  messages: ContactMessage[];
}) {
  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 className="text-2xl font-bold mb-6">Contact Messages</h1>
      <div className="space-y-4">
        {messages.map((message) => (
          <div key={message.id} className="rounded-2xl border border-brand-border bg-brand-card p-5">
            <p className="font-semibold text-brand-dark">
              {message.name} — {message.email}
            </p>
            <p className="mt-2 text-brand-text">{message.message.slice(0, 120)}...</p>
            <p className="mt-2 text-sm text-brand-muted">{message.read ? "Read" : "Unread"}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                href={`/admin/messages/${message.id}`}
                className="rounded-full bg-brand-teal px-3 py-1.5 font-medium text-brand-dark transition-colors hover:bg-brand-teal-soft"
              >
                View
              </Link>
              <form action={markRead.bind(null, message.id)}>
                <button type="submit" className="rounded-full border border-brand-border px-3 py-1.5 font-medium text-brand-dark transition-colors hover:border-brand-teal">
                  Mark Read
                </button>
              </form>
              <form action={markUnread.bind(null, message.id)}>
                <button type="submit" className="rounded-full border border-brand-border px-3 py-1.5 font-medium text-brand-dark transition-colors hover:border-brand-teal">
                  Mark Unread
                </button>
              </form>
              <a
                href={`mailto:${message.email}?subject=Re: Your message&body=Hello ${message.name},`}
                className="rounded-full border border-brand-border px-3 py-1.5 font-medium text-brand-dark transition-colors hover:border-brand-teal"
              >
                Reply Email
              </a>
              <form action={deleteMessage.bind(null, message.id)}>
                <button type="submit" className="rounded-full border border-red-300 px-3 py-1.5 font-medium text-red-700 transition-colors hover:bg-red-50">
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
