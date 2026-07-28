import React, { useState, useCallback } from 'react';
import { useAuth } from '../lib/AuthContext';
import Logo from './Logo';
import VerificationPending from './VerificationPending';

type UILang = 'en' | 'ar' | 'pt' | 'es' | 'tr' | 'ru' | 'de';

// ── Rate limiting (sessionStorage-backed) ──────────────────────────────────
// Persisted across component unmounts to survive page navigation / mode toggle.
// An attacker can still bypass this via incognito or direct API calls, but it
// stops casual brute-force from the same browser session.

const LOGIN_MAX = 5;
const LOGIN_LOCKOUT_MS = 60_000; // 60 seconds
const RESET_MAX = 3;
const RESET_LOCKOUT_MS = 120_000; // 2 minutes
const SIGNUP_MAX = 3;
const SIGNUP_LOCKOUT_MS = 60_000;

type RateBucket = 'login' | 'reset' | 'signup';

function readBucket(key: string): { attempts: number; lockedUntil: number } {
  try {
    const raw = sessionStorage.getItem(key);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return { attempts: 0, lockedUntil: 0 };
}

function writeBucket(key: string, data: { attempts: number; lockedUntil: number }) {
  try { sessionStorage.setItem(key, JSON.stringify(data)); } catch { /* ignore */ }
}

function useRateLimit(bucket: RateBucket) {
  const storageKey = `rl_${bucket}`;
  const max = bucket === 'reset' ? RESET_MAX : bucket === 'signup' ? SIGNUP_MAX : LOGIN_MAX;
  const lockMs = bucket === 'reset' ? RESET_LOCKOUT_MS : bucket === 'signup' ? SIGNUP_LOCKOUT_MS : LOGIN_LOCKOUT_MS;

  const check = useCallback((): string | null => {
    const now = Date.now();
    const data = readBucket(storageKey);
    if (now < data.lockedUntil) {
      const secs = Math.ceil((data.lockedUntil - now) / 1000);
      return `Too many attempts. Try again in ${secs}s.`;
    }
    return null;
  }, [storageKey]);

  const recordFailure = useCallback(() => {
    const data = readBucket(storageKey);
    data.attempts += 1;
    if (data.attempts >= max) {
      data.lockedUntil = Date.now() + lockMs;
      data.attempts = 0;
    }
    writeBucket(storageKey, data);
  }, [storageKey, max, lockMs]);

  const reset = useCallback(() => {
    writeBucket(storageKey, { attempts: 0, lockedUntil: 0 });
  }, [storageKey]);

  return { check, recordFailure, reset };
}

const AUTH_COPY: Record<UILang, {
  title: string;
  subtitle: string;
  nameLabel: string;
  emailLabel: string;
  passLabel: string;
  signUpBtn: string;
  logInBtn: string;
  toggleText: string;
  hero: string;
  heroSub: string;
  google: string;
  divider: string;
  footer: string;
  passReqTitle: string;
  passReqLen: string;
  passReqNum: string;
  passReqSpec: string;
  langTitle: string;
  langSub: string;
  langEn: string;
  langAr: string;
  langPt: string;
  langEs: string;
  langTr: string;
  langRu: string;
  langDe: string;
  langContinue: string;
  learnTitle: string;
  learnSub: string;
  learnFr: string;
  learnDe: string;
  learnEs: string;
  learnEn: string;
  learnContinue: string;
  agreePrefix: string;
  agreeTerms: string;
  agreeAnd: string;
  agreePrivacy: string;
  forgotPass: string;
  forgotTitle: string;
  forgotSub: string;
  forgotBtn: string;
  forgotSent: string;
  forgotBack: string;
}> = {
  en: {
    title:      'One app. Every language.',
    subtitle:   'Log in or create an account to save progress on all your devices.',
    nameLabel:  'Full Name',
    emailLabel: 'Email',
    passLabel:  'Password',
    signUpBtn:  'Create account',
    logInBtn:   'Log in',
    toggleText: 'Already have an account?',
    hero:       'Master languages\nwith real conversations',
    heroSub:    'Structured lessons. Grammar deep-dives. Pronunciation coaching. One habit that changes everything.',
    google:     'Continue with Google',
    divider:    'or',
    footer:     'By continuing, you agree to Rixora\'s Terms of Service and Privacy Policy.',
    passReqTitle: 'Password must have:',
    passReqLen:   'At least 8 characters',
    passReqNum:   'At least 1 number',
    passReqSpec:  'At least 1 special character (!@#$...)',
    langTitle:    'Choose your language',
    langSub:      'Pick the language you\'ll see in the app.',
    langEn:       'English',
    langAr:       'Arabic',
    langPt:       'Português',
    langEs:       'Español',
    langTr:       'Türkçe',
    langRu:       'Русский',
    langDe:       'Deutsch',
    langContinue: 'Get started',
    learnTitle:   'What do you want to learn?',
    learnSub:     'Pick the language you want to master.',
    learnFr:      'French',
    learnDe:      'German',
    learnEs:      'Spanish',
    learnEn:      'English',
    learnContinue: 'Start learning',
    agreePrefix:  'I agree to the',
    agreeTerms:   'Terms of Service',
    agreeAnd:     'and',
    agreePrivacy: 'Privacy Policy',
    forgotPass:   'Forgot Password?',
    forgotTitle:  'Reset your password',
    forgotSub:    'Enter the email you signed up with and we\'ll send you a reset link.',
    forgotBtn:    'Send reset link',
    forgotSent:   'Check your email for the password reset link.',
    forgotBack:   'Back to login',
  },
  ar: {
    title:      'تطبيق واحد. كل اللغات.',
    subtitle:   'سجّل الدخول أو أنشئ حفظًا لحفظ تقدمك على جميع أجهزتك.',
    nameLabel:  'الاسم الكامل',
    emailLabel: 'البريد الإلكتروني',
    passLabel:  'كلمة المرور',
    signUpBtn:  'إنشاء حساب',
    logInBtn:   'تسجيل الدخول',
    toggleText: 'لديك حساب بالفعل؟',
    hero:       'أتقن اللغات\nبمحادثات حقيقية',
    heroSub:    'دروس منظمة. تعمق في القواعد. تدريب على النطق.',
    google:     'المتابعة مع Google',
    divider:    'أو',
    footer:    'بالمتابعة، أنت توافق على شروط الخدمة وسياسة الخصوصية.',
    passReqTitle: 'يجب أن تحتوي كلمة المرور على:',
    passReqLen:   '8 أحرف على الأقل',
    passReqNum:   'رقم واحد على الأقل',
    passReqSpec:  'حرف خاص واحد على الأقل (!@#$...)',
    langTitle:    'اختر لغتك',
    langSub:      'اختر اللغة التي سترىها في التطبيق.',
    langEn:       'الإنجليزية',
    langAr:       'العربية',
    langPt:       'البرتغالية',
    langEs:       'الإسبانية',
    langTr:       'التركية',
    langRu:       'الروسية',
    langDe:       'الألمانية',
    langContinue: 'ابدأ الآن',
    learnTitle:   'ماذا تريد أن تتعلم؟',
    learnSub:     'اختر اللغة التي تريد إتقانها.',
    learnFr:      'الفرنسية',
    learnDe:      'الألمانية',
    learnEs:      'الإسبانية',
    learnEn:      'الإنجليزية',
    learnContinue: 'ابدأ التعلم',
    agreePrefix:  'أوافق على',
    agreeTerms:   'شروط الخدمة',
    agreeAnd:     'و',
    agreePrivacy: 'سياسة الخصوصية',
    forgotPass:   'نسيت كلمة المرور؟',
    forgotTitle:  'إعادة تعيين كلمة المرور',
    forgotSub:    'أدخل البريد الإلكتروني الذي سجلت به وسنرسل لك رابط إعادة التعيين.',
    forgotBtn:    'إرسال رابط إعادة التعيين',
    forgotSent:   'تحقق من بريدك الإلكتروني للحصول على رابط إعادة تعيين كلمة المرور.',
    forgotBack:   'العودة لتسجيل الدخول',
  },
};

function validatePassword(p: string) {
  return {
    len: p.length >= 8,
    num: /\d/.test(p),
    spec: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?`~]/.test(p),
  };
}

export default function AuthPage({ onGoTerms, onGoPrivacy }: { onGoTerms: () => void; onGoPrivacy: () => void }) {
  const { signUp, signIn, signInWithGoogle, updateProfile, sendPasswordReset, resendVerification } = useAuth();
  const [mode, setMode]         = useState<'login' | 'signup'>('login');
  const [step, setStep]         = useState<'form' | 'lang' | 'learn' | 'forgot' | 'verify'>('form');
  const [name, setName]         = useState('');
  const [email, setEmail]       = useState('');
  const [pass, setPass]         = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [uiLang, setUiLang]     = useState<UILang>('en');
  const [targetLang, setTargetLang] = useState<'french' | 'german' | 'spanish' | 'english'>('french');
  const [err, setErr]           = useState('');
  const [loading, setLoading]   = useState(false);
  const [forgotSent, setForgotSent] = useState(false);
  const [resendStatus, setResendStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const rateLimit = useRateLimit('login');
  const resetRateLimit = useRateLimit('reset');
  const signupRateLimit = useRateLimit('signup');

  const t = AUTH_COPY[uiLang];
  const pw = validatePassword(pass);
  const pwValid = pw.len && pw.num && pw.spec;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');

    // Rate limit check
    const lockoutMsg = rateLimit.check();
    if (lockoutMsg) { setErr(lockoutMsg); return; }

    setLoading(true);
    try {
      if (mode === 'signup') {
        // Rate limit check for signup
        const signupLockoutMsg = signupRateLimit.check();
        if (signupLockoutMsg) { setErr(signupLockoutMsg); setLoading(false); return; }

        if (!name.trim()) { setErr('Please enter your name'); setLoading(false); return; }
        if (!pwValid) { setErr(t.passReqTitle); setLoading(false); return; }
        if (!agreedToTerms) { setErr(uiLang === 'ar' ? 'يجب الموافقة على شروط الخدمة' : 'You must agree to the Terms of Service'); setLoading(false); return; }
        const result = await signUp(email, pass, name.trim());
        if (result.error) { setErr(result.error); signupRateLimit.recordFailure(); setLoading(false); return; }
        signupRateLimit.reset();
        if (result.needsConfirmation) {
          setStep('verify');
          setLoading(false);
          return;
        }
        setStep('lang');
        setLoading(false);
        return;
      } else {
        const error = await signIn(email, pass);
        if (error) {
          rateLimit.recordFailure();
          // Provide a helpful message for email-not-confirmed errors
          const msg = error.toLowerCase().includes('email not confirmed') || error.toLowerCase().includes('email_not_confirmed')
            ? (uiLang === 'ar' ? 'يرجى تأكيد بريدك الإلكتروني أولاً. تحقق من صندوق الوارد أو أعد الإرسال.' : 'Please confirm your email first. Check your inbox or resend the verification email.')
            : error;
          throw new Error(msg);
        }
        rateLimit.reset();
      }
    } catch (err: any) {
      setErr(err?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleLangConfirm = async () => {
    await updateProfile({ ui_language: uiLang });
    setStep('learn');
  };

  const handleTargetLangConfirm = async () => {
    console.log("[AuthPage] Saving target_language:", targetLang);
    const err = await updateProfile({ target_language: targetLang });
    if (err) {
      console.error("[AuthPage] Save failed:", err);
    } else {
      console.log("[AuthPage] Save succeeded:", targetLang);
    }
    window.location.reload();
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');

    const lockoutMsg = resetRateLimit.check();
    if (lockoutMsg) { setErr(lockoutMsg); return; }

    setLoading(true);
    try {
      const error = await sendPasswordReset(email);
      if (error) { setErr(error); resetRateLimit.recordFailure(); setLoading(false); return; }
      resetRateLimit.reset();
      setForgotSent(true);
    } catch {
      setErr('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    setResendStatus('sending');
    const error = await resendVerification(email);
    setResendStatus(error ? 'idle' : 'sent');
    if (error) setErr(error);
  };

  const handleGoogleSignIn = async () => {
    setErr('');
    setLoading(true);
    try {
      const error = await signInWithGoogle();
      if (error) setErr(error);
    } catch (err: any) {
      setErr(err?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setMode(mode === 'login' ? 'signup' : 'login');
    setStep('form');
    setErr('');
    setName('');
    setEmail('');
    setPass('');
  };

  // ── Language selection step (after signup) ──
  if (step === 'lang') {
    return (
      <div className="min-h-dvh bg-surface-50 flex flex-col items-center justify-center px-6">
        <div className="w-full max-w-[380px] text-center">
          <Logo size={56} withText={false} className="mx-auto mb-6" />
          <h2 className="heading-display text-2xl text-white mb-2">{t.langTitle}</h2>
          <p className="text-sm text-white/40 mb-8">{t.langSub}</p>

          <div className="flex gap-3 mb-6">
            <button
              onClick={() => setUiLang('en')}
              className={`flex-1 py-4 rounded-xl text-lg font-semibold transition-all ${
                uiLang === 'en'
                  ? 'text-black shadow-lg shadow-gold-500/20'
                  : 'bg-white/[0.06] text-white/60 border border-white/[0.08] hover:bg-white/[0.1]'
              }`}
              style={uiLang === 'en' ? { background: 'linear-gradient(135deg, #B8A9E8, #9B87E8)' } : undefined}
            >
              {t.langEn}
            </button>
            <button
              onClick={() => setUiLang('ar')}
              className={`flex-1 py-4 rounded-xl text-lg font-semibold transition-all ${
                uiLang === 'ar'
                  ? 'text-black shadow-lg shadow-gold-500/20'
                  : 'bg-white/[0.06] text-white/60 border border-white/[0.08] hover:bg-white/[0.1]'
              }`}
              style={uiLang === 'ar' ? { background: 'linear-gradient(135deg, #B8A9E8, #9B87E8)' } : undefined}
            >
              {t.langAr}
            </button>
            <button
              onClick={() => setUiLang('pt')}
              className={`flex-1 py-4 rounded-xl text-lg font-semibold transition-all ${
                uiLang === 'pt'
                  ? 'text-black shadow-lg shadow-gold-500/20'
                  : 'bg-white/[0.06] text-white/60 border border-white/[0.08] hover:bg-white/[0.1]'
              }`}
              style={uiLang === 'pt' ? { background: 'linear-gradient(135deg, #B8A9E8, #9B87E8)' } : undefined}
            >
              {t.langPt}
            </button>
            <button
              onClick={() => setUiLang('es')}
              className={`flex-1 py-4 rounded-xl text-lg font-semibold transition-all ${
                uiLang === 'es'
                  ? 'text-black shadow-lg shadow-gold-500/20'
                  : 'bg-white/[0.06] text-white/60 border border-white/[0.08] hover:bg-white/[0.1]'
              }`}
              style={uiLang === 'es' ? { background: 'linear-gradient(135deg, #B8A9E8, #9B87E8)' } : undefined}
            >
              {t.langEs}
            </button>
            <button
              onClick={() => setUiLang('tr')}
              className={`flex-1 py-4 rounded-xl text-lg font-semibold transition-all ${
                uiLang === 'tr'
                  ? 'text-black shadow-lg shadow-gold-500/20'
                  : 'bg-white/[0.06] text-white/60 border border-white/[0.08] hover:bg-white/[0.1]'
              }`}
              style={uiLang === 'tr' ? { background: 'linear-gradient(135deg, #B8A9E8, #9B87E8)' } : undefined}
            >
              {t.langTr}
            </button>
            <button
              onClick={() => setUiLang('ru')}
              className={`flex-1 py-4 rounded-xl text-lg font-semibold transition-all ${
                uiLang === 'ru'
                  ? 'text-black shadow-lg shadow-gold-500/20'
                  : 'bg-white/[0.06] text-white/60 border border-white/[0.08] hover:bg-white/[0.1]'
              }`}
              style={uiLang === 'ru' ? { background: 'linear-gradient(135deg, #B8A9E8, #9B87E8)' } : undefined}
            >
              {t.langRu}
            </button>
            <button
              onClick={() => setUiLang('de')}
              className={`flex-1 py-4 rounded-xl text-lg font-semibold transition-all ${
                uiLang === 'de'
                  ? 'text-black shadow-lg shadow-gold-500/20'
                  : 'bg-white/[0.06] text-white/60 border border-white/[0.08] hover:bg-white/[0.1]'
              }`}
              style={uiLang === 'de' ? { background: 'linear-gradient(135deg, #B8A9E8, #9B87E8)' } : undefined}
            >
              {t.langDe}
            </button>
          </div>

          <button onClick={handleLangConfirm} className="btn-primary w-full">
            {t.langContinue}
          </button>
        </div>
      </div>
    );
  }

  // ── Target language selection step (after UI lang) ──
  if (step === 'learn') {
    return (
      <div className="min-h-dvh bg-surface-50 flex flex-col items-center justify-center px-6">
        <div className="w-full max-w-[380px] text-center">
          <Logo size={56} withText={false} className="mx-auto mb-6" />
          <h2 className="heading-display text-2xl text-white mb-2">{t.learnTitle}</h2>
          <p className="text-sm text-white/40 mb-8">{t.learnSub}</p>

          <div className="flex gap-3 mb-6">
            <button
              onClick={() => setTargetLang('french')}
              className={`flex-1 py-4 rounded-xl text-lg font-semibold transition-all ${
                targetLang === 'french'
                  ? 'text-black shadow-lg shadow-gold-500/20'
                  : 'bg-white/[0.06] text-white/60 border border-white/[0.08] hover:bg-white/[0.1]'
              }`}
              style={targetLang === 'french' ? { background: 'linear-gradient(135deg, #B8A9E8, #9B87E8)' } : undefined}
            >
              {t.learnFr}
            </button>
            <button
              onClick={() => setTargetLang('german')}
              className={`flex-1 py-4 rounded-xl text-lg font-semibold transition-all ${
                targetLang === 'german'
                  ? 'text-black shadow-lg shadow-gold-500/20'
                  : 'bg-white/[0.06] text-white/60 border border-white/[0.08] hover:bg-white/[0.1]'
              }`}
              style={targetLang === 'german' ? { background: 'linear-gradient(135deg, #B8A9E8, #9B87E8)' } : undefined}
            >
              {t.learnDe}
            </button>
            <button
              onClick={() => setTargetLang('spanish')}
              className={`flex-1 py-4 rounded-xl text-lg font-semibold transition-all ${
                targetLang === 'spanish'
                  ? 'text-black shadow-lg shadow-gold-500/20'
                  : 'bg-white/[0.06] text-white/60 border border-white/[0.08] hover:bg-white/[0.1]'
              }`}
              style={targetLang === 'spanish' ? { background: 'linear-gradient(135deg, #B8A9E8, #9B87E8)' } : undefined}
            >
              {t.learnEs}
            </button>
            <button
              onClick={() => setTargetLang('english')}
              className={`flex-1 py-4 rounded-xl text-lg font-semibold transition-all ${
                targetLang === 'english'
                  ? 'text-black shadow-lg shadow-gold-500/20'
                  : 'bg-white/[0.06] text-white/60 border border-white/[0.08] hover:bg-white/[0.1]'
              }`}
              style={targetLang === 'english' ? { background: 'linear-gradient(135deg, #B8A9E8, #9B87E8)' } : undefined}
            >
              {t.learnEn}
            </button>
          </div>

          <button onClick={handleTargetLangConfirm} className="btn-primary w-full">
            {t.learnContinue}
          </button>
        </div>
      </div>
    );
  }

  // ── Forgot password step ──
  if (step === 'forgot') {
    return (
      <div className="min-h-dvh bg-surface-50 flex flex-col items-center justify-center px-6">
        <div className="w-full max-w-[380px] text-center">
          <Logo size={56} withText={false} className="mx-auto mb-6" />
          <h2 className="heading-display text-2xl text-white mb-2">{t.forgotTitle}</h2>
          <p className="text-sm text-white/40 mb-8">{t.forgotSub}</p>

          {forgotSent ? (
            <div className="space-y-6">
              <div className="text-sm text-white/70 bg-white/[0.04] border border-white/[0.08] px-4 py-3 rounded-xl">
                {t.forgotSent}
              </div>
              <button
                onClick={() => { setStep('form'); setForgotSent(false); setEmail(''); setErr(''); }}
                className="btn-primary w-full"
              >
                {t.forgotBack}
              </button>
            </div>
          ) : (
            <form onSubmit={handleForgotPassword} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-white/40 uppercase tracking-wide mb-1.5 pl-0.5">{t.emailLabel}</label>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="input-base"
                  placeholder="you@example.com"
                  autoFocus
                />
              </div>

              {err && (
                <div className="text-sm text-white/70 bg-white/[0.04] border border-white/[0.08] px-4 py-3 rounded-xl text-center">
                  {err}
                </div>
              )}

              <button type="submit" disabled={loading} className="btn-primary w-full mt-2">
                {loading ? '...' : t.forgotBtn}
              </button>

              <button
                type="button"
                onClick={() => { setStep('form'); setErr(''); setEmail(''); }}
                className="w-full text-center text-sm font-semibold text-white/40 hover:text-white/70 transition py-2 cursor-pointer"
              >
                {t.forgotBack}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  // ── Email verification pending step ──
  if (step === 'verify') {
    return (
      <div className="min-h-dvh bg-surface-50 flex flex-col items-center justify-center px-6">
        <div className="w-full max-w-[380px]">
          <VerificationPending email={email} />
          <div className="mt-6 text-center">
            <button
              onClick={() => { setStep('form'); setErr(''); setEmail(''); setPass(''); setName(''); }}
              className="text-sm font-semibold text-white/40 hover:text-white/70 transition cursor-pointer"
            >
              {t.forgotBack}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Main auth form ──
  return (
    <div className="min-h-dvh bg-surface-50 flex flex-col lg:flex-row items-stretch justify-center">
      {/* Left panel: hero */}
      <div className="relative hidden lg:flex flex-col items-center justify-center w-1/2 overflow-hidden">
        <div className="absolute inset-0 bg-surface-50" />
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(255,255,255,0.06) 0%, transparent 70%)',
        }} />
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(circle 200px at 30% 70%, rgba(255,255,255,0.04) 0%, transparent 70%)',
        }} />
        <div className="relative z-10 flex flex-col items-center text-center px-12 max-w-md">
          <Logo size={72} withText={false} className="mb-8 animate-float" />
          <h1 className="heading-display text-4xl leading-tight text-white whitespace-pre-line mb-4 tracking-tight animate-pop-in-slow">
            {t.hero}
          </h1>
          <p className="text-[1.05rem] leading-relaxed text-white/50 max-w-xs mb-12 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            {t.heroSub}
          </p>
          <div className="text-sm font-semibold text-white/70 tracking-wide uppercase animate-fade-in" style={{ animationDelay: '0.4s' }}>
            {t.footer}
          </div>
        </div>
        <div className="absolute bottom-8 left-0 right-0 flex justify-center animate-fade-in" style={{ animationDelay: '0.5s' }}>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.07]">
            <Logo size={18} withText={false} />
            <span className="text-xs font-semibold text-white/30 tracking-wide uppercase">Rixora</span>
          </div>
        </div>
      </div>

      {/* Right panel: form */}
      <div className="relative flex-1 flex items-center justify-center px-6 py-12 sm:px-12 lg:w-1/2">
        <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-white/[0.08] to-transparent hidden lg:block" />
        <div className="w-full max-w-[400px]">
          <div className="lg:hidden flex justify-center mb-8">
            <Logo size={56} withText={false} />
          </div>
          <h2 className="heading-display text-2xl text-white text-center mb-2">{t.title}</h2>
          <p className="text-center text-sm text-white/40 mb-8 max-w-xs mx-auto leading-relaxed">{t.subtitle}</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-semibold text-white/40 uppercase tracking-wide mb-1.5 pl-0.5">{t.nameLabel}</label>
                <input
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="input-base"
                  placeholder={uiLang === 'ar' ? 'محمد أحمد' : 'John Doe'}
                  maxLength={60}
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-white/40 uppercase tracking-wide mb-1.5 pl-0.5">{t.emailLabel}</label>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="input-base"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-white/40 uppercase tracking-wide mb-1.5 pl-0.5">{t.passLabel}</label>
              <input
                type="password"
                required
                autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                value={pass}
                onChange={e => setPass(e.target.value)}
                className="input-base"
                placeholder="••••••••"
              />
              {mode === 'login' && (
                <div className="text-right mt-1.5">
                  <button
                    type="button"
                    onClick={() => { setStep('forgot'); setErr(''); setForgotSent(false); }}
                    className="text-xs font-semibold text-[#B8A9E8]/70 hover:text-[#B8A9E8] transition"
                  >
                    {t.forgotPass}
                  </button>
                </div>
              )}
              {mode === 'signup' && pass.length > 0 && (
                <div className="mt-2 space-y-1">
                  <p className="text-xs font-semibold text-white/30">{t.passReqTitle}</p>
                  <div className={`text-xs flex items-center gap-1.5 ${pw.len ? 'text-green-400' : 'text-white/30'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${pw.len ? 'bg-green-400' : 'bg-white/20'}`} />
                    {t.passReqLen}
                  </div>
                  <div className={`text-xs flex items-center gap-1.5 ${pw.num ? 'text-green-400' : 'text-white/30'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${pw.num ? 'bg-green-400' : 'bg-white/20'}`} />
                    {t.passReqNum}
                  </div>
                  <div className={`text-xs flex items-center gap-1.5 ${pw.spec ? 'text-green-400' : 'text-white/30'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${pw.spec ? 'bg-green-400' : 'bg-white/20'}`} />
                    {t.passReqSpec}
                  </div>
                </div>
              )}
            </div>

            {mode === 'signup' && (
              <label className="flex items-start gap-3 cursor-pointer select-none group">
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={e => setAgreedToTerms(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-white/20 bg-white/[0.06] text-[#B8A9E8] focus:ring-[#B8A9E8]/40 cursor-pointer"
                />
                <span className="text-xs text-white/40 leading-relaxed">
                  {t.agreePrefix}{' '}
                  <button type="button" onClick={onGoTerms} className="text-[#B8A9E8]/80 hover:text-[#B8A9E8] underline underline-offset-2 transition">{t.agreeTerms}</button>
                  {' '}{t.agreeAnd}{' '}
                  <button type="button" onClick={onGoPrivacy} className="text-[#B8A9E8]/80 hover:text-[#B8A9E8] underline underline-offset-2 transition">{t.agreePrivacy}</button>
                </span>
              </label>
            )}

            {err && (
              <div className="text-sm text-white/70 bg-white/[0.04] border border-white/[0.08] px-4 py-3 rounded-xl text-center space-y-2">
                {err}
                {err.toLowerCase().includes('confirm') && mode === 'login' && (
                  <button
                    type="button"
                    onClick={handleResendVerification}
                    disabled={resendStatus === 'sending' || resendStatus === 'sent'}
                    className="block w-full text-xs font-semibold text-[#B8A9E8]/80 hover:text-[#B8A9E8] transition disabled:opacity-50 cursor-pointer"
                  >
                    {resendStatus === 'sent'
                      ? (uiLang === 'ar' ? 'تم الإرسال!' : 'Verification email sent!')
                      : (uiLang === 'ar' ? 'إعادة إرسال بريد التأكيد' : 'Resend verification email')
                    }
                  </button>
                )}
              </div>
            )}

            <button type="submit" disabled={loading || (mode === 'signup' && !agreedToTerms)} className="btn-primary w-full mt-2">
              {loading ? '...' : mode === 'signup' ? t.signUpBtn : t.logInBtn}
            </button>
          </form>

          <div className="my-6"><div className="divider-text">{t.divider}</div></div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl font-semibold text-sm transition-all disabled:opacity-50 cursor-pointer"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            {t.google}
          </button>

          <button
            onClick={toggleMode}
            className="w-full text-center text-sm font-semibold text-white/40 hover:text-white/70 transition py-2 cursor-pointer"
          >
            {t.toggleText}
          </button>

          <div className="mt-8 text-center text-xs text-white/20 leading-relaxed">
            {t.footer}
          </div>
        </div>
      </div>
    </div>
  );
}
