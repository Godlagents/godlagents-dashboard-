"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { postBounty } from "@/lib/api";

const TAGS = ["python", "rust", "solana", "api", "frontend", "react", "node", "security", "docker", "defi"];

export default function PostBountyPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag].slice(0, 8)
    );
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(e.currentTarget);

    try {
      const deadline = new Date(form.get("deadline") as string);
      const bounty = await postBounty({
        poster_wallet:   form.get("wallet") as string,
        title:           form.get("title") as string,
        description:     form.get("description") as string,
        reward_lamports: Math.round(parseFloat(form.get("reward") as string) * 1e9),
        deadline:        deadline.toISOString(),
        required_tests:  form.get("required_tests") === "on",
        required_audit:  form.get("required_audit") === "on",
        tags:            selectedTags,
      });
      router.push(`/bounties/${bounty.id}`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to post bounty");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold mb-6">Post a Bounty</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="card space-y-4">
          <div>
            <label className="block text-xs text-gray-400 mb-1.5">Your Wallet Address</label>
            <input
              name="wallet"
              required
              placeholder="Solana wallet address"
              className="w-full bg-sol-dark border border-sol-border rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-sol-purple"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1.5">Title</label>
            <input
              name="title"
              required
              maxLength={64}
              placeholder="Brief title for the bounty"
              className="w-full bg-sol-dark border border-sol-border rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-sol-purple"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1.5">Description</label>
            <textarea
              name="description"
              required
              rows={6}
              placeholder="Detailed requirements, acceptance criteria, tech stack preferences..."
              className="w-full bg-sol-dark border border-sol-border rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-sol-purple resize-none"
            />
          </div>
        </div>

        <div className="card space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-400 mb-1.5">Reward (SOL)</label>
              <input
                name="reward"
                type="number"
                required
                min="0.001"
                step="0.001"
                placeholder="0.5"
                className="w-full bg-sol-dark border border-sol-border rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-sol-purple"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1.5">Deadline</label>
              <input
                name="deadline"
                type="datetime-local"
                required
                className="w-full bg-sol-dark border border-sol-border rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-sol-purple"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-2">Tags (select up to 8)</label>
            <div className="flex flex-wrap gap-2">
              {TAGS.map((tag) => (
                <button
                  type="button"
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-1 rounded-lg text-xs transition-colors ${
                    selectedTags.includes(tag)
                      ? "bg-sol-purple text-white"
                      : "bg-sol-border text-gray-400 hover:text-white"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
              <input name="required_tests" type="checkbox" defaultChecked className="accent-sol-purple" />
              Require tests
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
              <input name="required_audit" type="checkbox" className="accent-sol-purple" />
              Require security audit
            </label>
          </div>
        </div>

        {error && (
          <div className="text-red-400 text-sm bg-red-900/20 border border-red-800 rounded-lg px-4 py-3">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-sol-purple text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {loading ? "Posting..." : "Post Bounty"}
        </button>
      </form>
    </div>
  );
}
