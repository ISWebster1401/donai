// Calls a Supabase Edge Function with a timeout. Returns null on failure so the app keeps working without AI.
import { t } from "@/lib/i18n";

const TIMEOUT_MS = 8000;
const LINK_PLACEHOLDER = "{{LINK}}";

export async function invokeFunction<T>(name: string, body: unknown): Promise<T | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${url}/functions/v1/${name}`, {
      method: "POST",
      signal: controller.signal,
      headers: { "Content-Type": "application/json", apikey: key, Authorization: `Bearer ${key}` },
      body: JSON.stringify(body),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch (err) {
    console.error(`AI function ${name} failed`, err);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export type ExtractedCampaign = {
  first_name: string;
  hospital: string;
  goal: number;
  deadline: string | null;
  blood_type: string | null;
  whatsapp_message: string;
};

export const extractCampaign = (text: string) =>
  invokeFunction<{ campaign: ExtractedCampaign }>("extract-campaign", { text }).then((r) => r?.campaign ?? null);

export type ChatMessage = { role: "user" | "assistant"; content: string };

const CHAT_FALLBACK = `${t.ai.chatFallback}\n\n${t.common.medicalDisclaimer}`;

export const askCanIDonate = (messages: ChatMessage[]) =>
  invokeFunction<{ answer: string }>("can-i-donate", { messages }).then((r) => r?.answer ?? CHAT_FALLBACK);

export function fillShareMessage(template: string, link: string): string {
  return template.includes(LINK_PLACEHOLDER) ? template.replaceAll(LINK_PLACEHOLDER, link) : `${template}\n${link}`;
}

export const whatsappUrl = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`;
