import { createContext, useContext, useEffect, useState, useRef, ReactNode } from "react";
import { Session, User } from "@supabase/supabase-js";
import { supabase } from "./supabase";
import type { UILang } from "./i18n";

export interface UserProfile {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  target_language: "french" | "arabic" | "german" | "spanish" | "english" | null;
  ui_language: UILang;
  created_at: string;
}

interface AuthContextValue {
  session: Session | null;
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  isPasswordRecovery: boolean;
  signUp: (email: string, password: string, displayName: string) => Promise<{ error: string | null; needsConfirmation: boolean }>;
  signIn: (email: string, password: string) => Promise<string | null>;
  signInWithGoogle: () => Promise<string | null>;
  signOut: () => Promise<void>;
  sendPasswordReset: (email: string) => Promise<string | null>;
  resendVerification: (email: string) => Promise<string | null>;
  updateProfile: (updates: Partial<Pick<UserProfile, "display_name" | "target_language" | "ui_language">>) => Promise<string | null>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isPasswordRecovery, setIsPasswordRecovery] = useState(false);
  const fetchingRef = useRef<string | null>(null);

  const fetchProfile = async (uid: string) => {
    if (fetchingRef.current === uid) return;
    fetchingRef.current = uid;

    try {
      const { data, error } = await supabase
        .from("user_profiles")
        .select("*")
        .eq("id", uid)
        .maybeSingle();

      if (error) {
        console.error("fetchProfile select:", error.message);
        return;
      }

      if (data) {
        setProfile(data as UserProfile);
      } else {
        const { data: created, error: upsertErr } = await supabase
          .from("user_profiles")
          .upsert(
            { id: uid, ui_language: "en" },
            { onConflict: "id" }
          )
          .select()
          .maybeSingle();
        if (upsertErr) {
          console.error("fetchProfile upsert:", upsertErr.message);
        } else if (created) {
          setProfile(created as UserProfile);
        }
      }
    } finally {
      fetchingRef.current = null;
    }
  };

  useEffect(() => {
    let initialised = false;

    // ── Detect password recovery from URL hash or query params ──
    // Supabase may fire PASSWORD_RECOVERY before our listener is registered,
    // so we check the URL directly as a fallback.
    const checkUrlForRecovery = () => {
      try {
        const url = new URL(window.location.href);
        const hashParams = new URLSearchParams(url.hash.slice(1));
        const searchParams = url.searchParams;

        const hasRecovery =
          hashParams.get("type") === "recovery" ||
          searchParams.get("type") === "recovery";

        console.log("[Auth] URL recovery check:", {
          hashType: hashParams.get("type"),
          searchType: searchParams.get("type"),
          hasRecovery,
          hash: url.hash.slice(0, 80),
        });

        if (hasRecovery) {
          setIsPasswordRecovery(true);
        }
      } catch { /* ignore */ }
    };
    checkUrlForRecovery();

    // ── onAuthStateChange listener ──
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, s) => {
      (async () => {
        try {
          console.log("[Auth] onAuthStateChange:", event, s ? `user=${s.user?.id}` : "no session");

          if (event === "PASSWORD_RECOVERY") {
            setIsPasswordRecovery(true);
          }

          setSession(s);
          setUser(s?.user ?? null);

          if (s?.user) {
            await fetchProfile(s.user.id);
          } else {
            setProfile(null);
          }
        } catch (err) {
          console.error("[onAuthStateChange]", err);
        } finally {
          if (!initialised) {
            initialised = true;
            setLoading(false);
          }
        }
      })();
    });

    // ── Explicit getSession() as safety net ──
    // After an OAuth redirect or password recovery, onAuthStateChange may not
    // fire immediately (or at all in some browsers). An explicit getSession()
    // ensures we detect an existing session in localStorage / URL fragment.
    supabase.auth.getSession().then(({ data: { session: s }, error }) => {
      console.log("[Auth] getSession() result:", s ? `user=${s.user?.id}` : "no session", error?.message ?? "");
      if (s && !initialised) {
        initialised = true;
        setLoading(false);
        setSession(s);
        setUser(s.user ?? null);
        fetchProfile(s.user.id);
      }
    }).catch((err) => {
      console.error("[Auth] getSession() error:", err);
    });

    // ── Safety timeout ──
    const safetyTimer = setTimeout(() => {
      if (!initialised) {
        initialised = true;
        setLoading(false);
      }
    }, 4000);

    return () => {
      subscription.unsubscribe();
      clearTimeout(safetyTimer);
    };
  }, []);

  const signUp = async (email: string, password: string, displayName: string): Promise<{ error: string | null; needsConfirmation: boolean }> => {
    const cleanName = displayName.trim().slice(0, 60);

    console.log("[signUp] REQUEST:", { email, passwordLength: password.length });

    const { data, error } = await supabase.auth.signUp({ email, password });

    console.log("[signUp] RAW RESPONSE:", JSON.stringify({ data, error }, null, 2));

    if (error) {
      console.error("[signUp] error.code:", error.code);
      console.error("[signUp] error.message:", error.message);
      return { error: error.message, needsConfirmation: false };
    }

    const needsConfirmation = !data.session && !!data.user;

    if (data.user) {
      const { error: upsertErr } = await supabase.from("user_profiles").upsert(
        { id: data.user.id, display_name: cleanName || null, ui_language: "en" },
        { onConflict: "id" }
      );
      if (upsertErr) console.error("signUp profile upsert:", upsertErr.message);
    }
    return { error: null, needsConfirmation };
  };

  const signIn = async (email: string, password: string): Promise<string | null> => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return error.message;
    return null;
  };

  const signInWithGoogle = async (): Promise<string | null> => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
        skipBrowserRedirect: false,
      },
    });
    if (error) {
      console.error("[signInWithGoogle] error:", error.message);
      return error.message;
    }
    // If a URL is returned, redirect the browser there
    if (data?.url) {
      console.log("[signInWithGoogle] redirecting to:", data.url);
      window.location.href = data.url;
    }
    return null;
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setProfile(null);
  };

  const sendPasswordReset = async (email: string): Promise<string | null> => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin,
    });
    if (error) return error.message;
    return null;
  };

  const resendVerification = async (email: string): Promise<string | null> => {
    const { error } = await supabase.auth.resend({ type: "signup", email });
    if (error) return error.message;
    return null;
  };

  const updateProfile = async (
    updates: Partial<Pick<UserProfile, "display_name" | "target_language" | "ui_language">>
  ): Promise<string | null> => {
    if (!user) return "Not logged in";
    const { data, error } = await supabase
      .from("user_profiles")
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq("id", user.id)
      .select()
      .maybeSingle();
    if (error) {
      console.error("updateProfile:", error.message, error);
      return error.message;
    }
    if (data) setProfile(data as UserProfile);
    return null;
  };

  const refreshProfile = async () => {
    if (user) {
      fetchingRef.current = null;
      await fetchProfile(user.id);
    }
  };

  return (
    <AuthContext.Provider value={{
      session, user, profile, loading, isPasswordRecovery,
      signUp, signIn, signInWithGoogle, signOut, sendPasswordReset, resendVerification,
      updateProfile, refreshProfile,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
