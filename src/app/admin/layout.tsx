import type { ReactNode } from 'react'
import { redirect } from 'next/navigation'
import { isAuthSessionMissingError } from '@supabase/supabase-js'
import { createServerClient } from '@/lib/supabase'
import { isAdminUserId } from '@/lib/admin'
import { requireAdmin } from '@/lib/auth'

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const supabase = await createServerClient()
  const { data: { user }, error } = await supabase.auth.getUser()

  try{
    await requireAdmin();
  } catch (error) {
    if (error && !isAuthSessionMissingError(error)) throw error
    if (!user) redirect('/login')
    if (!isAdminUserId(user.id)) redirect('/') 
  }

  return children
}
