import prisma from '@/lib/prisma'
import { createServerClient } from '@/lib/supabase'
import AdminDashboardContent from "@/components/pages/AdminDashboardContent";

export default async function AdminDashboard() {
  const supabase = await createServerClient()
  const { data: { user } } = await supabase.auth.getUser()

  const [projectCount, messageCount, visitorCount, subscriberCount] = await Promise.all([
    prisma.project.count(),
    prisma.contactMessage.count(),
    prisma.visitorStat.aggregate({ _sum: { count: true } }),
    prisma.emailSubscription.count({ where: { status: "ACTIVE" } }),
  ])
  const totalViews = visitorCount._sum.count ?? 0

  return (
    <AdminDashboardContent
      email={user?.email}
      projectCount={projectCount}
      messageCount={messageCount}
      totalViews={totalViews}
      subscriberCount={subscriberCount}
    />
  );
}
