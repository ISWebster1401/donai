// Passwordless magic-link auth. Anonymous users are upgraded in place, keeping the same uid,
// so their campaigns stay theirs. supabase-js picks up the session from the URL on return.
import { getSupabase } from "@/lib/supabase";
import type { Campaign } from "@/lib/campaigns";

export type SessionInfo = { userId: string; email: string | null; isAnonymous: boolean };

// Google stays hidden until the provider is configured in Supabase and this flag is set in Vercel.
export const isGoogleAuthEnabled = process.env.NEXT_PUBLIC_GOOGLE_AUTH_ENABLED === "true";

const VALID_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return VALID_EMAIL.test(email.trim());
}

function throwOnError(error: { message: string } | null): void {
  if (error) throw new Error(error.message);
}

export async function getSessionInfo(): Promise<SessionInfo | null> {
  const { data } = await getSupabase().auth.getSession();
  const user = data.session?.user;
  if (!user) return null;
  return { userId: user.id, email: user.email ?? null, isAnonymous: Boolean(user.is_anonymous) };
}

// Anonymous → permanent: attaches the email to the current user; the link confirms it.
export async function sendSaveCampaignLink(email: string, redirectTo: string): Promise<void> {
  const { error } = await getSupabase().auth.updateUser({ email: email.trim() }, { emailRedirectTo: redirectTo });
  throwOnError(error);
}

// Sign in or create an account. An anonymous session is upgraded first so its campaigns carry over;
// if that email already belongs to an account, fall back to a regular sign-in link.
export async function sendLoginLink(email: string, redirectTo: string): Promise<void> {
  const session = await getSessionInfo();
  if (session?.isAnonymous) {
    const upgraded = await sendSaveCampaignLink(email, redirectTo).then(() => true, () => false);
    if (upgraded) return;
  }
  const { error } = await getSupabase().auth.signInWithOtp({
    email: email.trim(),
    options: { shouldCreateUser: true, emailRedirectTo: redirectTo },
  });
  throwOnError(error);
}

// Google is the primary method. An anonymous session links the Google identity (same uid, campaigns kept);
// otherwise, or if linking is rejected up front, it is a plain OAuth sign-in. Both redirect the browser.
export async function continueWithGoogle(redirectTo: string): Promise<void> {
  const supabase = getSupabase();
  const session = await getSessionInfo();
  if (session?.isAnonymous) {
    const { error } = await supabase.auth.linkIdentity({ provider: "google", options: { redirectTo } });
    if (!error) return;
    console.error("google link failed, falling back to sign-in", error);
  }
  const { error } = await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo } });
  throwOnError(error);
}

const IDENTITY_EXISTS = "identity_already_exists";

// Linking can also fail after the redirect (that Google account already has a DonAI user).
// In that case the error comes back in the URL and we sign in to the existing account instead.
export async function resumeGoogleIfIdentityExists(redirectTo: string): Promise<boolean> {
  const params = `${window.location.search}&${window.location.hash.replace(/^#/, "")}`;
  if (!params.includes(IDENTITY_EXISTS)) return false;
  const { error } = await getSupabase().auth.signInWithOAuth({ provider: "google", options: { redirectTo } });
  throwOnError(error);
  return true;
}

export async function signOut(): Promise<void> {
  const { error } = await getSupabase().auth.signOut();
  throwOnError(error);
}

export async function listMyCampaigns(userId: string): Promise<Campaign[]> {
  const { data, error } = await getSupabase()
    .from("campaigns")
    .select("*")
    .eq("owner", userId)
    .order("created_at", { ascending: false });
  throwOnError(error);
  return (data ?? []) as Campaign[];
}
