import EarlyAccessConfirmPageContent from "@/components/pages/EarlyAccessConfirmPageContent";

type Props = {
  searchParams: Promise<{ token?: string | string[] }>;
};

export default async function EarlyAccessConfirmPage({ searchParams }: Props) {
  const { token } = await searchParams;
  return (
    <EarlyAccessConfirmPageContent
      token={typeof token === "string" ? token : undefined}
    />
  );
}
