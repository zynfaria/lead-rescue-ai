import { Suspense } from "react";
import LeadDetail from "@/components/leads/LeadDetail";

type LeadPageProps = {
  params: Promise<{
    id: string;
  }>;
};

async function LeadPageContent({ params }: LeadPageProps) {
  const { id } = await params;

  return <LeadDetail id={id} />;
}

export default function LeadPage({ params }: LeadPageProps) {
  return (
    <Suspense fallback={<div>Loading customer details...</div>}>
      <LeadPageContent params={params} />
    </Suspense>
  );
}