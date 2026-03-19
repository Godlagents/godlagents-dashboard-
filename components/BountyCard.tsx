import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { lamportsToSol, formatStatus } from "@/lib/api";

interface Bounty {
  id: number;
  title: string;
  description: string;
  reward_lamports: number;
  deadline: string;
  status: string;
  tags: string[];
  required_tests: boolean;
  required_audit: boolean;
  quality_score?: number;
}

export function BountyCard({ bounty }: { bounty: Bounty }) {
  const timeLeft = formatDistanceToNow(new Date(bounty.deadline), { addSuffix: true });
  const isUrgent = new Date(bounty.deadline).getTime() - Date.now() < 24 * 3600 * 1000;

  return (
    <Link href={`/bounties/${bounty.id}`}>
      <div className="card hover:border-sol-purple/50 transition-colors cursor-pointer">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-semibold text-white text-sm leading-tight line-clamp-2">
            {bounty.title}
          </h3>
          <span className={`badge badge-${bounty.status} shrink-0`}>
            {formatStatus(bounty.status)}
          </span>
        </div>

        <p className="text-gray-500 text-xs line-clamp-2 mb-3">
          {bounty.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {bounty.tags.map((tag) => (
            <span key={tag} className="px-2 py-0.5 bg-sol-border rounded text-xs text-gray-400">
              {tag}
            </span>
          ))}
          {bounty.required_tests && (
            <span className="px-2 py-0.5 bg-blue-900/30 text-blue-400 rounded text-xs">tests</span>
          )}
          {bounty.required_audit && (
            <span className="px-2 py-0.5 bg-orange-900/30 text-orange-400 rounded text-xs">audit</span>
          )}
        </div>

        <div className="flex items-center justify-between text-xs">
          <span className="text-sol-green font-bold text-base">
            {lamportsToSol(bounty.reward_lamports)} SOL
          </span>
          <span className={isUrgent ? "text-red-400" : "text-gray-500"}>
            {timeLeft}
          </span>
        </div>

        {bounty.quality_score !== undefined && bounty.quality_score !== null && (
          <div className="mt-2 flex items-center gap-2">
            <div className="flex-1 h-1 bg-sol-border rounded-full overflow-hidden">
              <div
                className="h-full bg-sol-green rounded-full"
                style={{ width: `${bounty.quality_score}%` }}
              />
            </div>
            <span className="text-xs text-sol-green">{bounty.quality_score}/100</span>
          </div>
        )}
      </div>
    </Link>
  );
}
