import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { authConfigured, getClient } from "./supabase";

export type AuthResult = { ok: true; needsConfirmation?: boolean } | { ok: false; message: string; code?: string };

interface AuthState {
  configured: boolean;
  loading: boolean;
  session: Session | null;
  user: { id: string; email: string } | null;
  /** True after the visitor opens a password-reset link from their email. */
  recovery: boolean;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signUp: (email: string, password: string) => Promise<AuthResult>;
  signInWithGoogle: (next: string) => Promise<AuthResult>;
  resendConfirmation: (email: string) => Promise<AuthResult>;
  requestPasswordReset: (email: string) => Promise<AuthResult>;
  updatePassword: (password: string) => Promise<AuthResult>;
  signOut: () => Promise<void>;
}

const Ctx = createContext<AuthState | null>(null);

/** Supabase's messages are technical; these are what a student should read. */
function friendly(e: { message?: string; code?: string; status?: number } | null): AuthResult {
  const code = e?.code ?? "";
  const msg = (e?.message ?? "").toLowerCase();
  let message = "Something went wrong. Please try again.";
  if (code === "invalid_credentials" || msg.includes("invalid login")) message = "The email or password is incorrect.";
  else if (code === "email_not_confirmed" || msg.includes("not confirmed")) message = "Please confirm your email first. Open the message we sent you (check spam too), then log in.";
  else if (code === "user_already_exists" || msg.includes("already registered")) message = "An account with this email already exists. Try logging in instead.";
  else if (code === "weak_password" || msg.includes("password should")) message = "That password is too weak. Use at least 8 characters.";
  else if (code.includes("rate_limit") || e?.status === 429) message = "Too many attempts. Please wait a minute and try again.";
  else if (code === "same_password") message = "Choose a password you have not used before.";
  else if (code === "validation_failed" || msg.includes("valid email")) message = "Enter a valid email address.";
  return { ok: false, message, code };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(authConfigured);
  const [recovery, setRecovery] = useState(false);

  useEffect(() => {
    if (!authConfigured) return;
    let unsub: (() => void) | undefined;
    let alive = true;
    (async () => {
      const sb = await getClient();
      const { data } = await sb.auth.getSession();
      if (!alive) return;
      setSession(data.session);
      setLoading(false);
      const sub = sb.auth.onAuthStateChange((event, s) => {
        setSession(s);
        if (event === "PASSWORD_RECOVERY") setRecovery(true);
        if (event === "SIGNED_OUT") setRecovery(false);
      });
      unsub = () => sub.data.subscription.unsubscribe();
    })().catch(() => setLoading(false));
    return () => { alive = false; unsub?.(); };
  }, []);

  const wrap = useCallback(async (fn: (sb: Awaited<ReturnType<typeof getClient>>) => Promise<{ error: any; data?: any }>) => {
    try {
      const r = await fn(await getClient());
      return r.error ? friendly(r.error) : ({ ok: true } as AuthResult);
    } catch {
      return { ok: false, message: "Could not reach the server. Check your connection and try again." } as AuthResult;
    }
  }, []);

  const value = useMemo<AuthState>(() => ({
    configured: authConfigured,
    loading,
    session,
    user: session?.user ? { id: session.user.id, email: session.user.email ?? "" } : null,
    recovery,
    signIn: (email, password) => wrap((sb) => sb.auth.signInWithPassword({ email, password })),
    signUp: async (email, password) => {
      try {
        const sb = await getClient();
        const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: `${location.origin}/account` } });
        if (error) return friendly(error);
        // With email confirmation on, an address that already has an account comes back with no identities.
        if (data.user && data.user.identities?.length === 0) return friendly({ code: "user_already_exists" });
        return { ok: true, needsConfirmation: !data.session };
      } catch {
        return { ok: false, message: "Could not reach the server. Check your connection and try again." };
      }
    },
    signInWithGoogle: (next) => wrap((sb) => sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${location.origin}${next}` } })),
    resendConfirmation: (email) => wrap((sb) => sb.auth.resend({ type: "signup", email, options: { emailRedirectTo: `${location.origin}/account` } })),
    requestPasswordReset: (email) => wrap((sb) => sb.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/reset-password` })),
    updatePassword: (password) => wrap((sb) => sb.auth.updateUser({ password })),
    signOut: async () => {
      try { await (await getClient()).auth.signOut(); } catch { /* already signed out */ }
      try { await fetch("/api/signout", { method: "POST", credentials: "same-origin" }); } catch { /* offline */ }
    },
  }), [loading, session, recovery, wrap]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth(): AuthState {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAuth must be used inside <AuthProvider>");
  return v;
}
