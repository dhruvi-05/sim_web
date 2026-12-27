import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useAuth } from "./auth";
import { getToken } from "./supabase";

/**
 * Whether the logged-in account may open paid simulations. The answer comes from the server
 * (/api/access), which checks the account's purchases and, if there is an active pass, sets the
 * signed cookie that the simulation files require. The browser cannot read or forge that cookie.
 */
interface AccessState {
  loading: boolean;
  access: boolean;
  /** Unix seconds when the pass ends; null for owner accounts and when there is no pass. */
  expires: number | null;
  admin: boolean;
  /** False until the Razorpay keys and secrets are set on the server. */
  paymentsReady: boolean;
  /** One-off message shown after a successful unlock. */
  notice: string | null;
  setNotice: (m: string | null) => void;
  /** Re-checks the account with the server. Resolves to whether the account now has access. */
  refresh: () => Promise<boolean>;
}

const Ctx = createContext<AccessState | null>(null);

// Local development only: `vite dev` has no /api, so VITE_UNLOCK_ALL=1 shows paid pages as unlocked.
// Never active in a production build.
const DEV_UNLOCK = import.meta.env.DEV && import.meta.env.VITE_UNLOCK_ALL === "1";

const NONE = { access: false, expires: null as number | null, admin: false, paymentsReady: false };

async function load() {
  try {
    const token = await getToken();
    const r = await fetch("/api/access", { cache: "no-store", credentials: "same-origin", headers: token ? { Authorization: `Bearer ${token}` } : {} });
    if (!r.ok) throw new Error(String(r.status));
    const j = await r.json();
    return { access: !!j.access, expires: (j.expires as number | null) ?? null, admin: !!j.admin, paymentsReady: !!j.payments };
  } catch {
    return NONE;
  }
}

export function AccessProvider({ children }: { children: ReactNode }) {
  const auth = useAuth();
  const [s, setS] = useState({ loading: true, ...NONE });
  const [notice, setNotice] = useState<string | null>(null);
  const last = useRef(0);
  const userId = auth.user?.id ?? null;

  const refresh = useCallback(async () => {
    last.current = Date.now();
    if (!auth.configured || !userId) { setS({ loading: false, ...NONE }); return false; }
    setS((x) => ({ ...x, loading: true }));
    const r = await load();
    setS({ loading: false, ...r });
    return r.access;
  }, [auth.configured, userId]);

  // Re-check whenever the account changes (log in, log out, switch account).
  useEffect(() => {
    if (auth.loading) return;
    void refresh();
  }, [auth.loading, refresh]);

  // The server's proof of access lasts about half a day, so renew it while the site is open.
  useEffect(() => {
    if (!userId) return;
    const renew = () => { if (Date.now() - last.current > 30 * 60_000) void refresh(); };
    const timer = window.setInterval(renew, 30 * 60_000);
    document.addEventListener("visibilitychange", renew);
    return () => { window.clearInterval(timer); document.removeEventListener("visibilitychange", renew); };
  }, [userId, refresh]);

  const value = useMemo<AccessState>(
    () => (DEV_UNLOCK ? { loading: false, access: true, expires: null, admin: false, paymentsReady: true, notice, setNotice, refresh } : { ...s, loading: s.loading || auth.loading, notice, setNotice, refresh }),
    [s, auth.loading, notice, refresh],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAccess(): AccessState {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAccess must be used inside <AccessProvider>");
  return v;
}
