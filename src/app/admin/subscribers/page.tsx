import { requireAdmin } from "@/lib/auth";
import prisma from "@/lib/prisma";
import AdminSubscribersPageContent from "@/components/pages/AdminSubscribersPageContent";

export default async function AdminSubscribersPage() {
  await requireAdmin();

  const [subscribers, contactCounts] = await Promise.all([
    prisma.emailSubscription.findMany({
      where: { status: "ACTIVE" },
      orderBy: { subscribedAt: "desc" },
      select: {
        id: true,
        email: true,
        subscribedAt: true,
        source: true,
      },
    }),
    prisma.$queryRaw<{ email: string; count: number }[]>`
      SELECT LOWER(BTRIM("email")) AS "email", COUNT(*)::int AS "count"
      FROM "ContactMessage"
      GROUP BY LOWER(BTRIM("email"))
    `,
  ]);

  const contactCountByEmail = new Map(
    contactCounts.map(({ email, count }) => [email, count])
  );

  return (
    <AdminSubscribersPageContent
      subscribers={subscribers.map((subscriber) => ({
        ...subscriber,
        contactMessageCount:
          contactCountByEmail.get(subscriber.email) ?? 0,
      }))}
    />
  );
}
