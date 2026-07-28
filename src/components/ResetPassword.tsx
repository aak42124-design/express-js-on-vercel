import { useState, useEffect, FormEvent } from "react";
import { supabase } from "../lib/supabase";
import { useI18n } from "../lib/I18nContext";
import Logo from "./Logo";

interface Props {
  onDone: () => void;
}

export default function ResetPassword({ onDone }: Props) {
  const { t } = useI18n();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [sessionReady, setSessionReady] = useState(false);

  // Ensure the session is established before allowing password update.
  // Supabase processes the recovery token from the URL and creates a
  // temporary session — we need to confirm that happened.
  useEffect(() => {
    const checkSession = async () => {
      try {
        const { data: { session: s }, error } = await supabase.auth.getSession();
        console.log("[ResetPassword] getSession:", s ? "has session" : "no session", error?.message ?? "");
        if (s) {
          setSessionReady(true);
        } else {
          // Wait briefly and retry — onAuthStateChange may not have fired yet
          const timer = setTimeout(async () => {
            const { data: { session: s2 } } = await supabase.auth.getSession();
            console.log("[ResetPassword] retry getSession:", s2 ? "has session" : "no session");
            setSessionReady(!!s2);
          }, 2000);
          return () => clearTimeout(timer);
        }
      } catch (err) {
        console.error("[ResetPassword] session check error:", err);
      }
    };
    checkSession();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }

    setSaving(true);
    const { error } = await supabase.auth.updateUser({ password });
    setSaving(false);

    if (error) {
      console.error("[ResetPassword] updateUser error:", error.message);
      setError(error.message);
    } else {
      console.log("[ResetPassword] password updated successfully");
      setDone(true);
      setTimeout(onDone, 2000);
    }
  };

  if (done) {
    return (
      <div className="min-h-dvh flex items-center justify-center px-6" style={{ background: "#050505" }}>
        <div className="w-full max-w-sm text-center">
          <Logo size={48} withText={false} className="mx-auto mb-6" />
          <h2 className="text-xl font-bold mb-2" style={{ color: "#F0EDE8" }}>Password updated</h2>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
            Redirecting you to login…
          </p>
        </div>
      </div>
    );
  }

  if (!sessionReady) {
    return (
      <div className="min-h-dvh flex items-center justify-center px-6" style={{ background: "#050505" }}>
        <div className="w-full max-w-sm text-center">
          <Logo size={48} withText={false} className="mx-auto mb-6" />
          <div className="w-10 h-10 rounded-full border-2 border-purple-400 border-t-transparent animate-spin mx-auto mb-4" />
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
            Verifying reset link…
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh flex items-center justify-center px-6" style={{ background: "#050505" }}>
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Logo size={48} withText={false} className="mx-auto mb-6" />
          <h1 className="text-xl font-bold mb-2" style={{ color: "#F0EDE8" }}>Set new password</h1>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
            Enter your new password below.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.35)" }}>
              New Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoFocus
              className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "#F0EDE8",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "rgba(184,169,232,0.4)";
                e.currentTarget.style.background = "rgba(255,255,255,0.06)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                e.currentTarget.style.background = "rgba(255,255,255,0.04)";
              }}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.35)" }}>
              Confirm Password
            </label>
            <input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "#F0EDE8",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "rgba(184,169,232,0.4)";
                e.currentTarget.style.background = "rgba(255,255,255,0.06)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                e.currentTarget.style.background = "rgba(255,255,255,0.04)";
              }}
            />
          </div>

          {error && (
            <p className="text-xs text-center" style={{ color: "#EF4444" }}>{error}</p>
          )}

          <button
            type="submit"
            disabled={saving || !password || !confirm}
            className="w-full py-3 rounded-xl font-bold text-sm transition-all active:scale-[0.98] disabled:opacity-40"
            style={{
              background: "linear-gradient(135deg, #B8A9E8, #9B87E8)",
              color: "#050505",
              boxShadow: "0 4px 20px rgba(184,169,232,0.25)",
            }}
          >
            {saving ? "Saving…" : "Update password"}
          </button>
        </form>
      </div>
    </div>
  );
}
