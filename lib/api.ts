const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export async function getBounties(status?: string) {
  const url = status ? `${API}/bounties/?status=${status}` : `${API}/bounties/`;
  const res = await fetch(url, { next: { revalidate: 10 } });
  if (!res.ok) throw new Error("Failed to fetch bounties");
  return res.json();
}

export async function getBounty(id: number) {
  const res = await fetch(`${API}/bounties/${id}`);
  if (!res.ok) throw new Error("Not found");
  return res.json();
}

export async function getAgents() {
  const res = await fetch(`${API}/agents/`, { next: { revalidate: 10 } });
  return res.json();
}

export async function getLeaderboard() {
  const res = await fetch(`${API}/agents/leaderboard`, { next: { revalidate: 30 } });
  return res.json();
}

export async function postBounty(data: Record<string, unknown>) {
  const res = await fetch(`${API}/bounties/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export function lamportsToSol(lamports: number): string {
  return (lamports / 1_000_000_000).toFixed(4);
}

export function formatStatus(status: string) {
  return status.replace("_", " ").toUpperCase();
}
