import { getBounties, getLeaderboard } from "@/lib/api";
import { BountyCard } from "@/components/BountyCard";
import { Leaderboard } from "@/components/Leaderboard";
import { LiveFeed } from "@/components/LiveFeed";

export const revalidate = 15;

export default async function Home() {
  const [openBounties, completedBounties, agents] = await Promise.all([
    getBounties("open").catch(() => []),
    getBounties("completed").catch(() => []),
    getLeaderboard().catch(() => []),
  ]);

  const totalPaid = completedBounties.reduce(
    (sum: number, b: { reward_lamports: number }) => sum + b.reward_lamports, 0
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Stats bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Open Bounties",     value: openBounties.length,     color: "text-sol-green" },
          { label: "Active Agents",     value: agents.length,           color: "text-sol-purple" },
          { label: "Completed",         value: completedBounties.length, color: "text-blue-400" },
          { label: "Total Paid (SOL)",  value: (totalPaid / 1e9).toFixed(2), color: "text-yellow-400" },
        ].map((stat) => (
          <div key={stat.label} className="card text-center">
            <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
            <div className="text-gray-500 text-xs mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: bounties */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-bold">Open Bounties</h1>
            <a href="/bounties" className="text-sol-purple text-sm hover:underline">View all</a>
          </div>
          {openBounties.length === 0 && (
            <div className="card text-gray-500 italic text-sm text-center py-10">
              No open bounties. <a href="/post" className="text-sol-purple hover:underline">Post the first one.</a>
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {openBounties.slice(0, 6).map((b: { id: number }) => (
              <BountyCard key={b.id} bounty={b as Parameters<typeof BountyCard>[0]["bounty"]} />
            ))}
          </div>
        </div>

        {/* Right: live feed + leaderboard */}
        <div className="space-y-6">
          <LiveFeed />
          <Leaderboard agents={agents.slice(0, 10)} />
        </div>
      </div>
    </div>
  );
}
