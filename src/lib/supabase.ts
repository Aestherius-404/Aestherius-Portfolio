import 'server-only'
import { randomUUID } from 'node:crypto'
import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import { createServerClient as createSupabaseServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

const PROJECT_IMAGE_BUCKET = 'project-images'
const MAX_PROJECT_IMAGE_SIZE = 4 * 1024 * 1024
const IMAGE_EXTENSIONS: Record<string, string> = {
  'image/gif': 'gif',
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp'
}

function getServiceSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const secretKey = process.env.SUPABASE_SECRET_KEY

  if (!supabaseUrl || !secretKey) {
    throw new Error('NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY are required for project images')
  }

  return createSupabaseClient(supabaseUrl, secretKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  })
}

function getManagedProjectImagePath(imageUrl: string, supabaseUrl: string): string | null {
  if (!URL.canParse(imageUrl)) return null
  const parsedImageUrl = new URL(imageUrl)

  const storageUrl = new URL(supabaseUrl)
  const publicPrefix = new URL(
    `/storage/v1/object/public/${PROJECT_IMAGE_BUCKET}/`,
    storageUrl
  )

  if (
    parsedImageUrl.origin !== storageUrl.origin ||
    !parsedImageUrl.pathname.startsWith(publicPrefix.pathname)
  ) {
    return null
  }

  const encodedPath = parsedImageUrl.pathname.slice(publicPrefix.pathname.length)
  const filePath = encodedPath
    .split('/')
    .map((segment) => decodeURIComponent(segment))
    .join('/')

  return filePath.startsWith('projects/') ? filePath : null
}

// Server Components / Server Actions
export async function createServerClient() {
  const cookieStore = await cookies()

  return createSupabaseServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          )
        },
      },
    }
  )
}

export async function uploadProjectImage(file: File) {
  const extension = IMAGE_EXTENSIONS[file.type]
  if (!extension) {
    throw new Error('Project images must be GIF, JPEG, PNG, or WebP files')
  }
  if (file.size === 0 || file.size > MAX_PROJECT_IMAGE_SIZE) {
    throw new Error('Project images must be 4 MB or smaller')
  }

  const supabase = getServiceSupabaseClient()
  const filePath = `projects/${randomUUID()}.${extension}`
  const { data, error } = await supabase.storage
    .from(PROJECT_IMAGE_BUCKET)
    .upload(filePath, file, { contentType: file.type, upsert: false })

  if (error) {
    throw new Error(`Could not upload project image: ${error.message}`)
  }

  return supabase.storage
    .from(PROJECT_IMAGE_BUCKET)
    .getPublicUrl(data.path).data.publicUrl
}

export async function deleteProjectImage(imageUrl: string) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  if (!supabaseUrl) {
    throw new Error('NEXT_PUBLIC_SUPABASE_URL is required to delete project images')
  }

  const filePath = getManagedProjectImagePath(imageUrl, supabaseUrl)
  if (!filePath) return

  const { error } = await getServiceSupabaseClient()
    .storage
    .from(PROJECT_IMAGE_BUCKET)
    .remove([filePath])

  if (error) {
    throw new Error(`Could not delete project image: ${error.message}`)
  }
}
