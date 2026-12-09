import { isAuthSessionMissingError } from '@supabase/supabase-js'
import { createServerClient } from './supabase'
import { isAdminUserId } from './admin'

export async function requireAdmin() {
  const supabase = await createServerClient()
  const { data: { user }, error } = await supabase.auth.getUser()

  if (error && !isAuthSessionMissingError(error)) throw error
  if (!user || !isAdminUserId(user.id)) throw new Error('Unauthorized')
  return user
}
