import type { SupabaseClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

/** False until the Supabase project's URL and public (anon) key are set. Accounts are switched off until then. */
export const authConfigured = !!(url && key);
/** Show "Continue with Google" only after Google sign-in is switched on in Supabase (set VITE_GOOGLE_AUTH=1). */
export const googleEnabled = import.meta.env.VITE_GOOGLE_AUTH === "1";

let client: Promise<SupabaseClient> | null = null;

/** The Supabase library is loaded on demand so it does not slow down the first page view. */
export function getClient(): Promise<SupabaseClient> {
  client ??= import("@supabase/supabase-js").then(({ createClient }) =>
    createClient(url!, key!, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }),
  );
  return client;
}

/** The logged-in user's token, sent to our own API so the server can check who is asking. */
export async function getToken(): Promise<string | null> {
  if (!authConfigured) return null;
  const { data } = await (await getClient()).auth.getSession();
  return data.session?.access_token ?? null;
}

/** Only ever send people to a page on this site after login. */
export const safeNext = (n: string | null | undefined, fallback = "/account") =>
  n && n.startsWith("/") && !n.startsWith("//") && !n.startsWith("/\\") ? n : fallback;
