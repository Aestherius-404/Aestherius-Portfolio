'use server'
import prisma from '@/lib/prisma'
import { requireAdmin } from '@/lib/auth'

export async function incrementVisitor() {
  // public, no admin guard
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  await prisma.visitorStat.upsert({
    where: { date: today },
    create: { date: today, count: 1 },
    update: { count: { increment: 1 } },
  })
}

export async function getTotalVisitors() {
  await requireAdmin()
  const sum = await prisma.visitorStat.aggregate({ _sum: { count: true } })
  return sum._sum.count ?? 0
}
