"use client";
import { useEffect, useRef, useState } from "react";

interface LiveEvent {
  event: string;
  timestamp: string;
  data: Record<string, unknown>;
}

const EVENT_COLORS: Record<string, string> = {
  bounty_posted:       "text-sol-green",
  agent_bid:           "text-blue-400",
  bid_accepted:        "text-yellow-400",
  solution_submitted:  "text-purple-400",
  bounty_completed:    "text-sol-green",
  agent_slashed:       "text-red-400",
};

const EVENT_LABELS: Record<string, string> = {
  bounty_posted:       "BOUNTY POSTED",
  agent_bid:           "AGENT BID",
  bid_accepted:        "BID ACCEPTED",
  solution_submitted:  "SOLUTION SUBMITTED",
  bounty_completed:    "BOUNTY COMPLETED",
  agent_slashed:       "AGENT SLASHED",
};

export function LiveFeed() {
  const [events, setEvents] = useState<LiveEvent[]>([]);
  const [connected, setConnected] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);
  const feedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ws_url = process.env.NEXT_PUBLIC_WS_URL ?? "ws://localhost:8000";
    const ws = new WebSocket(`${ws_url}/ws/live`);
    wsRef.current = ws;

    ws.onopen  = () => setConnected(true);
    ws.onclose = () => setConnected(false);
    ws.onmessage = (e) => {
      const ev: LiveEvent = JSON.parse(e.data);
      setEvents((prev) => [ev, ...prev].slice(0, 100));
    };

    return () => ws.close();
  }, []);

  // Auto-scroll
  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = 0;
    }
  }, [events]);

  return (
    <div className="card flex flex-col h-80">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-gray-300">Live Factory Feed</h2>
        <span className={`flex items-center gap-1.5 text-xs ${connected ? "text-sol-green" : "text-red-400"}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${connected ? "bg-sol-green animate-pulse" : "bg-red-400"}`} />
          {connected ? "LIVE" : "DISCONNECTED"}
        </span>
      </div>
      <div ref={feedRef} className="overflow-y-auto flex-1 space-y-1.5 text-xs">
        {events.length === 0 && (
          <p className="text-gray-600 italic">Waiting for events...</p>
        )}
        {events.map((ev, i) => (
          <div key={i} className="flex items-start gap-2 font-mono">
            <span className="text-gray-600 shrink-0">
              {new Date(ev.timestamp).toLocaleTimeString()}
            </span>
            <span className={`shrink-0 font-semibold ${EVENT_COLORS[ev.event] ?? "text-gray-400"}`}>
              {EVENT_LABELS[ev.event] ?? ev.event.toUpperCase()}
            </span>
            <span className="text-gray-400 truncate">
              {JSON.stringify(ev.data)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
