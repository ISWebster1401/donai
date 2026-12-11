// Campaign and pledge types plus data access.
import { getSupabase } from "@/lib/supabase";
import { MAX_DEADLINE_DAYS, isValidDeadline, isValidFirstName, normalizeBloodType } from "@/lib/validation";
import { t } from "@/lib/i18n";

export type Campaign = {
  id: string;
  slug: string;
  owner: string;
  first_name: string;
  hospital: string;
  blood_type: string | null;
  goal: number;
  deadline: string | null;
  is_public: boolean;
};

export type PledgeStatus = "pledged" | "donated";

export type Pledge = {
  id: string;
  campaign_id: string;
  first_name: string;
  status: PledgeStatus;
  created_at: string;
  ai_verified?: boolean | null;
};

export type NewCampaign = {
  first_name: string;
  hospital: string;
  goal: number;
  deadline: string | null;
  blood_type: string | null;
  is_public: boolean;
};

const SLUG_SUFFIX_LENGTH = 4;
const SLUG_BASE_LENGTH = 24;
const MAX_NAME = 40;
const MAX_HOSPITAL = 120;
export const MAX_GOAL = 500;

function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, SLUG_BASE_LENGTH);
}

export function generateSlug(name: string): string {
  const suffix = crypto.randomUUID().replace(/-/g, "").slice(0, SLUG_SUFFIX_LENGTH);
  return `${slugify(name) || "campaign"}-${suffix}`;
}

export function firstNameOnly(text: string): string {
  return text.trim().split(/\s+/)[0]?.slice(0, MAX_NAME) ?? "";
}

export function validateCampaign(c: NewCampaign): string | null {
  if (!isValidFirstName(firstNameOnly(c.first_name))) return t.campaign.validation.firstName;
  if (!c.hospital.trim()) return t.campaign.validation.hospital;
  if (!Number.isInteger(c.goal) || c.goal < 1 || c.goal > MAX_GOAL) return t.campaign.validation.goal(MAX_GOAL);
  if (c.blood_type && !normalizeBloodType(c.blood_type)) return t.campaign.validation.bloodType;
  if (!isValidDeadline(c.deadline)) return t.campaign.validation.deadline(MAX_DEADLINE_DAYS);
  return null;
}

export async function createCampaign(c: NewCampaign): Promise<string> {
  const slug = generateSlug(c.first_name);
  const { error } = await getSupabase().from("campaigns").insert({
    slug,
    first_name: firstNameOnly(c.first_name),
    hospital: c.hospital.trim().slice(0, MAX_HOSPITAL),
    goal: c.goal,
    deadline: c.deadline || null,
    blood_type: normalizeBloodType(c.blood_type),
    is_public: c.is_public,
  });
  if (error) throw new Error(error.message);
  return slug;
}

export async function getCampaign(slug: string): Promise<Campaign | null> {
  const { data, error } = await getSupabase().from("campaigns").select("*").eq("slug", slug).maybeSingle();
  if (error) throw new Error(error.message);
  return data as Campaign | null;
}

export async function listPledges(campaignId: string): Promise<Pledge[]> {
  const { data, error } = await getSupabase()
    .from("pledges")
    .select("*")
    .eq("campaign_id", campaignId)
    .order("created_at", { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as Pledge[];
}

// The pledge id is generated client-side so the contact can be inserted without reading back.
export async function createPledge(campaignId: string, name: string, phone: string): Promise<void> {
  const supabase = getSupabase();
  const id = crypto.randomUUID();
  const { error } = await supabase.from("pledges").insert({ id, campaign_id: campaignId, first_name: firstNameOnly(name) });
  if (error) throw new Error(error.message);
  const { error: contactError } = await supabase.from("contacts").insert({ pledge_id: id, phone: phone.trim() });
  if (contactError) throw new Error(contactError.message);
}

// AI-generated WhatsApp message lives only in this tab, never in the database.
const messageKey = (slug: string) => `donai:wa:${slug}`;

export function saveLocalMessage(slug: string, message: string): void {
  try {
    sessionStorage.setItem(messageKey(slug), message);
  } catch {
    // sessionStorage unavailable: the default message is used instead.
  }
}

export function readLocalMessage(slug: string): string | null {
  try {
    return sessionStorage.getItem(messageKey(slug));
  } catch {
    return null;
  }
}
