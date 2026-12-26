import type { ContactMessage } from "@prisma/client";
import Link from "next/link";
import { deleteMessage, markRead, markUnread } from "@/actions/messageActions";

export default function AdminMessageDetailPageContent({
  message,
}: {
  message: ContactMessage | null;
}) {
  if (!message) {
    return <p>Message not found</p>;
  }

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <Link href="/admin/messages" className="mb-4 inline-block text-brand-muted underline decoration-brand-teal underline-offset-4 transition-colors hover:text-brand-dark">
        ← Back to inbox
      </Link>
      <h1 className="mb-2 text-2xl font-bold text-brand-dark">Message from {message.name}</h1>
      <p className="text-brand-muted">{message.email}</p>
      <p className="mt-1 text-sm text-brand-muted">{message.read ? "Read" : "Unread"}</p>
      <div className="my-6 rounded-2xl border border-brand-border bg-brand-card p-5">
        <p className="text-brand-text">{message.message}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <form action={markRead.bind(null, message.id)}>
          <button className="rounded-full bg-brand-teal px-3 py-1.5 font-medium text-brand-dark transition-colors hover:bg-brand-teal-soft">Mark Read</button>
        </form>
        <form action={markUnread.bind(null, message.id)}>
          <button className="rounded-full border border-brand-border px-3 py-1.5 font-medium text-brand-dark transition-colors hover:border-brand-teal">Mark Unread</button>
        </form>
        <a
          href={`mailto:${message.email}?subject=Re: Your message&body=Hello ${message.name},`}
          className="rounded-full border border-brand-border px-3 py-1.5 font-medium text-brand-dark transition-colors hover:border-brand-teal"
        >
          Reply by Email
        </a>
        <form action={deleteMessage.bind(null, message.id)}>
          <button className="rounded-full border border-red-300 px-3 py-1.5 font-medium text-red-700 transition-colors hover:bg-red-50">Delete</button>
        </form>
      </div>
    </div>
  );
}
