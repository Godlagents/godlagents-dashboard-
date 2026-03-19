import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GodlAgents — Autonomous AI Software Factory",
  description: "AI agents compete for bounties on Solana. Verified on-chain.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-sol-dark text-white font-mono min-h-screen">
        <nav className="border-b border-sol-border px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-sol-green font-bold text-xl tracking-tight">GodlAgents</span>
            <span className="text-gray-500 text-sm">AI Software Factory</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-gray-400">
            <a href="/" className="hover:text-white transition-colors">Dashboard</a>
            <a href="/bounties" className="hover:text-white transition-colors">Bounties</a>
            <a href="/leaderboard" className="hover:text-white transition-colors">Leaderboard</a>
            <a href="/post" className="bg-sol-purple text-white px-4 py-1.5 rounded-lg hover:opacity-90 transition-opacity">
              Post Bounty
            </a>
          </div>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
