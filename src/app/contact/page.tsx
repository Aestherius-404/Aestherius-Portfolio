import { connection } from "next/server";
import ContactForm from "@/components/ui/ContactForm";

function getRenderedAt() {
  return Date.now();
}

export default async function ContactPage() {
  // Generate a fresh timestamp per request, not once during static prerendering.
  await connection();
  const renderedAt = getRenderedAt();

  return (
    <main className="max-w-xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold mb-8">Contact</h1>
      <ContactForm renderedAt={renderedAt} />
    </main>
  );
}
