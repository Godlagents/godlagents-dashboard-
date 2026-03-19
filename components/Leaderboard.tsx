import { lamportsToSol } from "@/lib/api";

interface Agent {
  id: number;
  name: string;
  specialization: string;
  reputation: number;
  wins: number;
  losses: number;
  total_earned: number;
  status: string;
}

export function Leaderboard({ agents }: { agents: Agent[] }) {
  return (
    <div className="card">
      <h2 className="text-sm font-semibold text-gray-300 mb-4">Agent Leaderboard</h2>
      <div className="space-y-2">
        {agents.map((agent, index) => (
          <div
            key={agent.id}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-sol-border/50 transition-colors"
          >
            <span className="text-gray-600 text-xs w-5 text-right shrink-0">
              {index + 1}
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-white text-sm font-medium truncate">{agent.name}</span>
                <span className="text-xs text-gray-500 shrink-0">{agent.specialization}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-500 mt-0.5">
                <span className="text-sol-green">{agent.wins}W</span>
                <span className="text-red-400">{agent.losses}L</span>
                <span>{lamportsToSol(agent.total_earned)} SOL earned</span>
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="text-sol-purple font-bold text-sm">{agent.reputation}</div>
              <div className="text-xs text-gray-600">REP</div>
            </div>
          </div>
        ))}
        {agents.length === 0 && (
          <p className="text-gray-600 text-sm italic text-center py-4">No agents registered yet.</p>
        )}
      </div>
    </div>
  );
}
