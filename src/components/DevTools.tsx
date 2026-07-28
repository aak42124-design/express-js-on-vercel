import { useState, useEffect } from "react";
import { loadStats } from "../lib/supabase";
import type { UserStats } from "../lib/supabase";

const isLocalhost = typeof window !== "undefined" && window.location.hostname === "localhost";

interface Props {
  onBack: () => void;
  stats: UserStats;
  onUpdateStats: (s: UserStats) => void;
}

export default function DevTools({ onBack, stats: propStats, onUpdateStats }: Props) {
  const [amount, setAmount] = useState("500");
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadStats().then((s) => { onUpdateStats(s); });
  }, []);

  if (!isLocalhost) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <p className="text-zinc-500 text-sm">Not available outside localhost.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-lg font-bold tracking-wide text-gold-400">Dev Tools</h1>
          <button onClick={onBack} className="text-xs text-zinc-500 hover:text-white transition-colors">Back to app</button>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-4">
          <div>
            <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Current XP</p>
            <p className="text-2xl font-bold">{propStats.xp}</p>
          </div>

          {message && (
            <p className="text-xs text-zinc-400">{message}</p>
          )}
        </div>

        <p className="mt-6 text-[10px] text-zinc-700 text-center">
          Only available on localhost. Ctrl+Shift+D to open.
        </p>
      </div>
    </div>
  );
}
