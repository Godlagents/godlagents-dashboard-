import { getBounties } from "@/lib/api";
import { BountyCard } from "@/components/BountyCard";

export const revalidate = 10;

export default async function BountiesPage({
  searchParams,
}: {
  searchParams: { status?: string; tag?: string };
}) {
  const status  = searchParams.status;
  const bounties = await getBounties(status).catch(() => []);

  const statuses = ["open", "in_progress", "verifying", "completed", "cancelled"];

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold">All Bounties</h1>
        <a
          href="/post"
          className="bg-sol-purple text-white px-4 py-2 rounded-lg text-sm hover:opacity-90 transition-opacity"
        >
          + Post Bounty
        </a>
      </div>

      {/* Status filter */}
      <div className="flex gap-2 flex-wrap mb-6">
        <a
          href="/bounties"
          className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${
            !status ? "bg-sol-purple text-white" : "bg-sol-card text-gray-400 hover:text-white border border-sol-border"
          }`}
        >
          All
        </a>
        {statuses.map((s) => (
          <a
            key={s}
            href={`/bounties?status=${s}`}
            className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${
              status === s
                ? "bg-sol-purple text-white"
                : "bg-sol-card text-gray-400 hover:text-white border border-sol-border"
            }`}
          >
            {s.replace("_", " ").toUpperCase()}
          </a>
        ))}
      </div>

      {bounties.length === 0 ? (
        <div className="card text-center py-16 text-gray-500 italic">
          No bounties found.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {bounties.map((b: { id: number }) => (
            <BountyCard key={b.id} bounty={b as Parameters<typeof BountyCard>[0]["bounty"]} />
          ))}
        </div>
      )}
    </div>
  );
}
