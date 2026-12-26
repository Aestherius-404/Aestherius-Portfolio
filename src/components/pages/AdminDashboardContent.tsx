import Link from "next/link";

export default function AdminDashboardContent({
  email,
  projectCount,
  messageCount,
  totalViews,
  subscriberCount,
}: {
  email?: string | null;
  projectCount: number;
  messageCount: number;
  totalViews: number;
  subscriberCount: number;
}) {
  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      <p className="mb-8 text-brand-muted">Logged in: {email}</p>

      <div className="grid grid-cols-1 gap-6 mb-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-brand-border bg-brand-card p-6">
          <p className="text-brand-muted">Total Projects</p>
          <p className="text-3xl font-bold text-brand-dark">{projectCount}</p>
        </div>
        <div className="rounded-2xl border border-brand-border bg-brand-card p-6">
          <p className="text-brand-muted">Messages</p>
          <p className="text-3xl font-bold text-brand-dark">{messageCount}</p>
        </div>
        <div className="rounded-2xl border border-brand-border bg-brand-card p-6">
          <p className="text-brand-muted">Page Views</p>
          <p className="text-3xl font-bold text-brand-dark">{totalViews}</p>
        </div>
        <div className="rounded-2xl border border-brand-border bg-brand-card p-6">
          <p className="text-brand-muted">Active Subscribers</p>
          <p className="text-3xl font-bold text-brand-dark">{subscriberCount}</p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Link href="/admin/projects/new" className="w-fit rounded-full bg-brand-teal px-5 py-3 font-semibold text-brand-dark transition-colors hover:bg-brand-teal-soft">
          Create New Project
        </Link>
        <Link href="/admin/projects" className="w-fit rounded-full border border-brand-border px-5 py-3 font-semibold text-brand-dark transition-colors hover:border-brand-teal">
          Manage Projects
        </Link>
        <Link href="/admin/messages" className="w-fit rounded-full border border-brand-border px-5 py-3 font-semibold text-brand-dark transition-colors hover:border-brand-teal">
          View Messages
        </Link>
        <Link href="/admin/subscribers" className="w-fit rounded-full border border-brand-border px-5 py-3 font-semibold text-brand-dark transition-colors hover:border-brand-teal">
          View Early-Access Subscribers
        </Link>
      </div>
    </div>
  );
}
