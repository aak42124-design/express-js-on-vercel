import { ArrowLeft } from "lucide-react";

interface Props {
  onBack: () => void;
}

export default function TermsOfService({ onBack }: Props) {
  return (
    <div className="min-h-screen" style={{ background: "var(--surface-0)" }}>
      <header
        className="sticky top-0 z-20 flex items-center gap-3 px-4 py-3"
        style={{ background: "var(--surface-1)", borderBottom: "1px solid rgba(184,169,232,0.08)" }}
      >
        <button onClick={onBack} className="text-ink-300 hover:text-ink-100 transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="heading-display text-lg text-ink-50">Terms of Service</h1>
      </header>

      <main className="max-w-2xl mx-auto px-5 py-8 text-ink-200 text-sm leading-relaxed space-y-6">
        <p className="text-ink-400 text-xs">Last updated: July 2026</p>

        <section>
          <h2 className="text-ink-100 font-semibold text-base mb-2">1. Using Rixora</h2>
          <p>
            Rixora is a free language-learning app. You're welcome to use it for personal,
            non-commercial learning. By creating an account, you agree to these terms.
          </p>
        </section>

        <section>
          <h2 className="text-ink-100 font-semibold text-base mb-2">2. Fair play</h2>
          <p className="mb-2">
            Please use the app as intended. Specifically, you must not:
          </p>
          <ul className="list-disc list-inside space-y-1 text-ink-300">
            <li>Exploit bugs or glitches to gain unfair XP or progress.</li>
            <li>Use automated tools, scripts, or bots to interact with the app.</li>
            <li>Attempt to access other users' accounts or data.</li>
            <li>Interfere with the app's servers, databases, or infrastructure.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-ink-100 font-semibold text-base mb-2">3. Your account</h2>
          <p>
            You're responsible for keeping your password secure. If you notice
            unauthorized use of your account, let us know right away. We reserve
            the right to suspend accounts that violate these terms.
          </p>
        </section>

        <section>
          <h2 className="text-ink-100 font-semibold text-base mb-2">4. Intellectual property</h2>
          <p>
            The app's design, code, content, and exercises are owned by Rixora.
            You may not copy, redistribute, or reverse-engineer any part of the app
            without permission.
          </p>
        </section>

        <section>
          <h2 className="text-ink-100 font-semibold text-base mb-2">5. Disclaimer</h2>
          <p>
            Rixora is provided "as is" and "as available" without warranties of any
            kind. We don't guarantee that the app will always work perfectly, be
            error-free, or meet your specific needs. We're not liable for any damages
            arising from your use of the app.
          </p>
        </section>

        <section>
          <h2 className="text-ink-100 font-semibold text-base mb-2">6. Changes</h2>
          <p>
            We may update these terms from time to time. If we make significant
            changes, we'll let you know through the app. Continued use of Rixora
            after changes means you accept the updated terms.
          </p>
        </section>

        <section>
          <h2 className="text-ink-100 font-semibold text-base mb-2">7. Contact</h2>
          <p>
            Questions about these terms? Reach out through the app's support channel
            or email us directly.
          </p>
        </section>
      </main>
    </div>
  );
}
