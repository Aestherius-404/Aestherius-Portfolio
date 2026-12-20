'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  {label: 'Admin', href: '/admin' }
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="border-b border-brand-border py-4">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight text-brand-dark">
          Jonas<span aria-hidden="true" className="ml-1 inline-block h-2 w-2 rounded-full bg-brand-teal align-middle" />
        </Link>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? 'page' : undefined}
              className={`${
                pathname === link.href
                  ? 'font-semibold text-brand-dark underline decoration-brand-teal decoration-2 underline-offset-8'
                  : 'text-brand-muted underline decoration-transparent underline-offset-8 transition-colors hover:text-brand-dark hover:decoration-brand-teal'
              }`}
            >
              {link.label}
            </Link>
          ))}
          {pathname.startsWith('/admin') && (
            <Link
              href="/admin"
              aria-current={pathname === '/admin' ? 'page' : undefined}
              className="text-brand-muted underline decoration-brand-teal underline-offset-8 transition-colors hover:text-brand-dark"
            >
              Dashboard
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
