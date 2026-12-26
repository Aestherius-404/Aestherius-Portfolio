import ContactForm from "@/components/ui/ContactForm";

export default function ContactPageContent({
  renderedAt,
}: {
  renderedAt: number;
}) {
  return (
    <main className="mx-auto max-w-xl px-6 py-20">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-brand-muted">Let’s talk</p>
      <h1 className="mb-8 text-4xl font-bold tracking-tight text-brand-dark">Contact</h1>
      <ContactForm renderedAt={renderedAt} />
    </main>
  );
}
