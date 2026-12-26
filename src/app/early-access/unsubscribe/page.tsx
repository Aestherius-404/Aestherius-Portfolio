import EarlyAccessUnsubscribePageContent from "@/components/pages/EarlyAccessUnsubscribePageContent";

type Props = {
  searchParams: Promise<{
    id?: string | string[];
    token?: string | string[];
  }>;
};

export default async function EarlyAccessUnsubscribePage({
  searchParams,
}: Props) {
  const { id, token } = await searchParams;
  return (
    <EarlyAccessUnsubscribePageContent
      id={typeof id === "string" ? id : undefined}
      token={typeof token === "string" ? token : undefined}
    />
  );
}
