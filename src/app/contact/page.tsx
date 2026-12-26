import { connection } from "next/server";
import ContactPageContent from "@/components/pages/ContactPageContent";

function getRenderedAt() {
  return Date.now();
}

export default async function ContactPage() {
  // Generate a fresh timestamp per request, not once during static prerendering.
  await connection();
  const renderedAt = getRenderedAt();
  return <ContactPageContent renderedAt={renderedAt} />;
}
