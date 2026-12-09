export function isAdminUserId(userId: string): boolean {
  const adminUserIds = process.env.SUPABASE_ADMIN_USER_IDS
    ?.split(',')
    .map((id) => id.trim())
    .filter(Boolean)

  if (!adminUserIds?.length) {
    throw new Error('SUPABASE_ADMIN_USER_IDS must contain at least one Supabase Auth user ID')
  }

  return adminUserIds.includes(userId)
}
