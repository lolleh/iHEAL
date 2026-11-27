import ReferralForm from './ReferralForm';

export default async function NewReferralPage({ searchParams }: { searchParams: Promise<{ provider?: string }> }) {
  const { provider } = await searchParams;
  return <ReferralForm providerId={provider ? Number(provider) : undefined} />;
}
