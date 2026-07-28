import { ArrowLeft } from "lucide-react";

interface Props {
  onBack: () => void;
}

export default function PrivacyPolicy({ onBack }: Props) {
  return (
    <div className="min-h-screen" style={{ background: "var(--surface-0)" }}>
      <header
        className="sticky top-0 z-20 flex items-center gap-3 px-4 py-3"
        style={{ background: "var(--surface-1)", borderBottom: "1px solid rgba(184,169,232,0.08)" }}
      >
        <button onClick={onBack} className="text-ink-300 hover:text-ink-100 transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="heading-display text-lg text-ink-50">Privacy Policy</h1>
      </header>

      <main className="max-w-2xl mx-auto px-5 py-8 text-ink-200 text-sm leading-relaxed space-y-6">
        <p className="text-ink-400 text-xs">Last updated: July 2026</p>

        <section>
          <h2 className="text-ink-100 font-semibold text-base mb-2">1. What we collect</h2>
          <p className="mb-2">
            When you create an account, we collect:
          </p>
          <ul className="list-disc list-inside space-y-1 text-ink-300">
            <li>Your email address (used for login and account recovery)</li>
            <li>Your chosen display name</li>
            <li>Your preferred UI language (English or Arabic)</li>
          </ul>
          <p className="mt-2">
            As you use the app, we also store your learning progress (words learned,
            sentences reviewed, stage scores), and badges unlocked.
          </p>
        </section>

        <section>
          <h2 className="text-ink-100 font-semibold text-base mb-2">2. How we store it</h2>
          <p>
            All data is stored securely via Supabase, a cloud database service.
            Your password is encrypted and never stored in plain text — only
            Supabase can verify it during login.
          </p>
        </section>

        <section>
          <h2 className="text-ink-100 font-semibold text-base mb-2">3. What we don't do</h2>
          <p className="mb-2">
            We want to be clear about what we do <em>not</em> do with your data:
          </p>
          <ul className="list-disc list-inside space-y-1 text-ink-300">
            <li>We do not sell your personal information to anyone.</li>
            <li>We do not share your data with third parties for advertising.</li>
            <li>We do not use tracking cookies or analytics to profile you.</li>
            <li>We do not send you marketing emails.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-ink-100 font-semibold text-base mb-2">4. Your data, your choice</h2>
          <p>
            You can delete your account at any time from the profile page. When you
            do, all your data (progress, stats, badges) is permanently removed from
            our servers. We don't keep copies after deletion.
          </p>
        </section>

        <section>
          <h2 className="text-ink-100 font-semibold text-base mb-2">5. Children's privacy</h2>
          <p>
            Rixora is not directed at children under 13. We don't knowingly collect
            data from children. If you're a parent and believe your child has
            provided us with personal information, contact us and we'll delete it.
          </p>
        </section>

        <section>
          <h2 className="text-ink-100 font-semibold text-base mb-2">6. Changes to this policy</h2>
          <p>
            If we update this privacy policy, we'll notify you through the app.
            The "Last updated" date at the top will always reflect the latest version.
          </p>
        </section>

        <section>
          <h2 className="text-ink-100 font-semibold text-base mb-2">7. Contact</h2>
          <p>
            Questions about your privacy? Reach out through the app's support
            channel or email us directly.
          </p>
        </section>
      </main>
    </div>
  );
}
