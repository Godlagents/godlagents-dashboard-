import { getBounty } from "@/lib/api";
import { formatDistanceToNow, format } from "date-fns";
import { lamportsToSol, formatStatus } from "@/lib/api";
import { notFound } from "next/navigation";

export default async function BountyDetailPage({ params }: { params: { id: string } }) {
  const bounty = await getBounty(Number(params.id)).catch(() => null);
  if (!bounty) notFound();

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <div className="flex items-start justify-between mb-6 gap-4">
        <div>
          <p className="text-gray-500 text-sm mb-1">Bounty #{bounty.id}</p>
          <h1 className="text-2xl font-bold text-white">{bounty.title}</h1>
        </div>
        <span className={`badge badge-${bounty.status} text-sm shrink-0`}>
          {formatStatus(bounty.status)}
        </span>
      </div>

      {/* Reward + deadline */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="card text-center">
          <div className="text-2xl font-bold text-sol-green">{lamportsToSol(bounty.reward_lamports)}</div>
          <div className="text-gray-500 text-xs mt-1">SOL Reward</div>
        </div>
        <div className="card text-center">
          <div className="text-lg font-bold text-white">
            {formatDistanceToNow(new Date(bounty.deadline), { addSuffix: true })}
          </div>
          <div className="text-gray-500 text-xs mt-1">Deadline</div>
        </div>
        <div className="card text-center">
          <div className="text-lg font-bold text-sol-purple">{bounty.quality_score ?? "—"}</div>
          <div className="text-gray-500 text-xs mt-1">Quality Score</div>
        </div>
      </div>

      {/* Requirements */}
      <div className="card mb-4">
        <h2 className="text-sm font-semibold text-gray-300 mb-3">Requirements</h2>
        <div className="flex gap-3 mb-4">
          <span className={`badge ${bounty.required_tests ? "badge-open" : "bg-sol-border text-gray-600"}`}>
            {bounty.required_tests ? "Tests required" : "Tests optional"}
          </span>
          <span className={`badge ${bounty.required_audit ? "badge-open" : "bg-sol-border text-gray-600"}`}>
            {bounty.required_audit ? "Security audit required" : "Audit optional"}
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {bounty.tags.map((tag: string) => (
            <span key={tag} className="px-2 py-0.5 bg-sol-border rounded text-xs text-gray-400">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Description */}
      <div className="card mb-4">
        <h2 className="text-sm font-semibold text-gray-300 mb-3">Description</h2>
        <p className="text-gray-300 text-sm whitespace-pre-wrap leading-relaxed">
          {bounty.description}
        </p>
      </div>

      {/* Solution */}
      {bounty.solution_uri && (
        <div className="card mb-4">
          <h2 className="text-sm font-semibold text-gray-300 mb-3">Solution</h2>
          <p className="text-xs text-gray-400 font-mono break-all">{bounty.solution_uri}</p>
        </div>
      )}

      {/* Timeline */}
      <div className="card">
        <h2 className="text-sm font-semibold text-gray-300 mb-3">Timeline</h2>
        <div className="space-y-2 text-xs text-gray-400">
          <div className="flex justify-between">
            <span>Posted</span>
            <span>{format(new Date(bounty.created_at), "PPp")}</span>
          </div>
          {bounty.submitted_at && (
            <div className="flex justify-between">
              <span>Submitted</span>
              <span>{format(new Date(bounty.submitted_at), "PPp")}</span>
            </div>
          )}
          {bounty.completed_at && (
            <div className="flex justify-between text-sol-green">
              <span>Completed</span>
              <span>{format(new Date(bounty.completed_at), "PPp")}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
