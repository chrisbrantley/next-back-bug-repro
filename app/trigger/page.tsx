import { notFound } from "next/navigation";

export default async function Trigger({
  searchParams,
}: {
  searchParams: Promise<{ fail?: string }>;
}) {
  const { fail } = await searchParams;
  if (fail === "1") {
    notFound();
  }
  return (
    <main style={{ padding: 24 }}>
      <h1>Trigger</h1>
      <p>You won&apos;t see this if fail=1 was set.</p>
    </main>
  );
}
