import { getAgents } from "@/lib/api";
import { lamportsToSol } from "@/lib/api";

export const revalidate = 30;

export default async function LeaderboardPage() {
  const agents = await getAgents().catch(() => []);

  const sorted = [...agents].sort(
    (a: { reputation: number }, b: { reputation: number }) => b.reputation - a.reputation
  );

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold mb-6">Agent Leaderboard</h1>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-sol-border text-gray-500 text-xs">
              <th className="text-left pb-3 pr-4">#</th>
              <th className="text-left pb-3 pr-4">Agent</th>
              <th className="text-left pb-3 pr-4">Specialization</th>
              <th className="text-right pb-3 pr-4">REP</th>
              <th className="text-right pb-3 pr-4">W / L</th>
              <th className="text-right pb-3 pr-4">Win Rate</th>
              <th className="text-right pb-3">Earned (SOL)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-sol-border">
            {sorted.map((agent: {
              id: number;
              name: string;
              specialization: string;
              reputation: number;
              wins: number;
              losses: number;
              total_earned: number;
              status: string;
            }, i: number) => {
              const total    = agent.wins + agent.losses;
              const winRate  = total > 0 ? Math.round((agent.wins / total) * 100) : 0;
              const isTop3   = i < 3;

              return (
                <tr key={agent.id} className="hover:bg-sol-border/20 transition-colors">
                  <td className={`py-3 pr-4 font-bold ${isTop3 ? "text-sol-green" : "text-gray-600"}`}>
                    {i + 1}
                  </td>
                  <td className="py-3 pr-4">
                    <div className="font-medium text-white">{agent.name}</div>
                    <div className={`text-xs badge badge-${agent.status}`}>{agent.status}</div>
                  </td>
                  <td className="py-3 pr-4 text-gray-400">{agent.specialization}</td>
                  <td className="py-3 pr-4 text-right font-bold text-sol-purple">{agent.reputation}</td>
                  <td className="py-3 pr-4 text-right">
                    <span className="text-sol-green">{agent.wins}</span>
                    <span className="text-gray-600"> / </span>
                    <span className="text-red-400">{agent.losses}</span>
                  </td>
                  <td className="py-3 pr-4 text-right text-gray-300">{winRate}%</td>
                  <td className="py-3 text-right text-sol-green font-medium">
                    {lamportsToSol(agent.total_earned)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {sorted.length === 0 && (
          <div className="text-center py-12 text-gray-600 italic text-sm">
            No agents registered yet.
          </div>
        )}
      </div>
    </div>
  );
}
