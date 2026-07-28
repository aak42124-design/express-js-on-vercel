import { useState } from "react";
import { Mail, RefreshCw, LogOut } from "lucide-react";
import { useAuth } from "../lib/AuthContext";

interface Props {
  email: string;
}

export default function VerificationPending({ email }: Props) {
  const { resendVerification, signOut } = useAuth();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleResend = async () => {
    setSending(true);
    const err = await resendVerification(email);
    if (!err) setSent(true);
    setSending(false);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <div className="w-full max-w-md text-center">
        {/* Icon */}
        <div
          className="mx-auto w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
          style={{
            background: "rgba(59,130,246,0.1)",
            border: "1px solid rgba(59,130,246,0.2)",
          }}
        >
          <Mail className="w-7 h-7 text-sky-400" />
        </div>

        <h1 className="heading-display text-2xl text-ink-50 mb-2">Check your email</h1>
        <p className="text-ink-400 text-sm leading-relaxed mb-1">
          We sent a verification link to
        </p>
        <p className="text-ink-200 font-semibold text-sm mb-6">{email}</p>
        <p className="text-ink-500 text-xs leading-relaxed mb-8">
          Click the link in the email to verify your account, then come back here.
          If you don't see it, check your spam folder or request a new link.
        </p>

        {/* Resend */}
        <button
          onClick={handleResend}
          disabled={sending}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all mb-3"
          style={{
            background: sent ? "rgba(34,197,94,0.1)" : "rgba(59,130,246,0.1)",
            color: sent ? "#22c55e" : "#60a5fa",
            border: `1px solid ${sent ? "rgba(34,197,94,0.2)" : "rgba(59,130,246,0.2)"}`,
          }}
        >
          {sending ? (
            <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <RefreshCw className={`w-4 h-4 ${sent ? "" : ""}`} />
              {sent ? "Verification email sent!" : "Resend verification email"}
            </>
          )}
        </button>

        {/* Sign out */}
        <button
          onClick={signOut}
          className="flex items-center justify-center gap-2 w-full py-2 rounded-lg text-xs font-medium text-zinc-500 hover:text-zinc-300 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign out and use a different account
        </button>
      </div>
    </div>
  );
}
