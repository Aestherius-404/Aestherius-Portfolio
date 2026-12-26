type Subscriber = {
  id: string;
  email: string;
  subscribedAt: Date;
  source: string;
  contactMessageCount: number;
};

export default function AdminSubscribersPageContent({
  subscribers,
}: {
  subscribers: Subscriber[];
}) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="mb-2 text-2xl font-bold text-brand-dark">
        Early-access subscribers
      </h1>
      <p className="mb-6 text-brand-muted">
        Contact-message matches use a case-insensitive, trimmed email address.
        Sending a contact message does not subscribe someone.
      </p>
      {subscribers.length === 0 ? (
        <p className="rounded-2xl border border-brand-border bg-brand-card p-5 text-brand-muted">
          No active subscribers yet.
        </p>
      ) : (
        <div className="space-y-3">
          {subscribers.map((subscriber) => (
            <div
              key={subscriber.id}
              className="flex flex-col gap-2 rounded-2xl border border-brand-border bg-brand-card p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-semibold text-brand-dark">
                  {subscriber.email}
                </p>
                <p className="text-sm text-brand-muted">
                  Joined {subscriber.subscribedAt.toLocaleDateString()} via{" "}
                  {subscriber.source}
                </p>
              </div>
              <p className="text-sm text-brand-muted">
                {subscriber.contactMessageCount} contact message
                {subscriber.contactMessageCount === 1 ? "" : "s"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
