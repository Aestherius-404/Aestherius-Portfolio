export default function Footer() {
  return (
    <footer className="mt-12 border-t border-brand-border py-6">
      <div className="mx-auto max-w-6xl px-4 text-center text-sm text-brand-muted">
        © {new Date().getFullYear()} Jonas. All rights reserved.
      </div>
    </footer>
  )
}
