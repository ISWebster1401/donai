# DonAI

Find blood donors in minutes. When someone in Chile has surgery, their family must find blood donors — today they do it through scattered WhatsApp messages. DonAI lets the family create a campaign from a single sentence, share a link or QR code, and watch pledges arrive on a live counter.

Built at Supabase Builder Day Santiago.

> The UI is in Spanish (the product targets Chile). All code, identifiers and docs are in English, and UI copy lives in locale dictionaries (`lib/i18n/`) so new languages can be added without touching components.

## Features

- **Campaign from one sentence** — an AI Edge Function extracts first name, hospital, goal and deadline (never medical details); the family always confirms before anything is created.
- **Live counter** — Supabase Realtime updates the pledge count and donor list without reloading; readable from across a room when projected.
- **Share** — AI-drafted, editable WhatsApp message plus a QR code.
- **"¿Puedo donar?" assistant** — answers only with public Minsal requirements and never decides eligibility.
- **Public campaign directory** — families can opt in (unticked by default) to list their campaign; donors browse "María needs 20 donors · 5 so far" cards that update live.
- **Sign in with Google or email** — optional accounts so families keep campaigns across devices; anonymous campaigns are preserved when signing in (identity linking).
- **Thank-you screen** — after pledging, donors see requirements again and can invite others via WhatsApp.
- **Owner panel** — only the campaign owner sees phone numbers, marks donations and deletes pledges (enforced by Row Level Security).
- **Graceful fallback** — every AI feature times out after 8 s and the app keeps working manually.

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS · Supabase (Postgres, Auth anonymous sign-in, Realtime, Edge Functions) · Motion · Vercel.

## Project structure

```
app/                     routes: / (landing), /campaigns, /create, /login, /my-campaigns, /c/[slug], /c/[slug]/panel
components/ai/           AI-powered UI (phrase campaign, WhatsApp share, chat)
components/campaign/     campaign creation, public page, owner panel
components/landing/      landing sections
lib/i18n/                locale config and dictionaries (es)
lib/ai/                  Edge Function client with timeout and fallback
supabase/migrations/     database schema and RLS policies
supabase/functions/      extract-campaign, can-i-donate
```

## Running locally

```bash
cp .env.example .env.local   # fill in your Supabase URL and publishable key
npm install
npm run dev
```

Environment variables (browser-safe only):

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key |
| `NEXT_PUBLIC_STRIPE_PAYMENT_LINK` | Optional test-mode Payment Link; the button hides when unset |

The model API key is a Supabase secret (`ANTHROPIC_API_KEY`) used only by Edge Functions — never shipped to the browser.

```bash
supabase db push
supabase secrets set ANTHROPIC_API_KEY=...
supabase functions deploy extract-campaign can-i-donate --no-verify-jwt
```

## Adding a language

1. Add the locale to `LOCALES` in `lib/i18n/config.ts`.
2. Copy `lib/i18n/es/` to `lib/i18n/<locale>/` and translate.
3. Register it in `DICTIONARIES` in `lib/i18n/index.ts`.

## How data flows

```
Family sentence ──▶ extract-campaign (AI, nothing stored) ──▶ family confirms ──▶ campaigns
                                                                                    │
                         WhatsApp link / QR  ◀──────────────────────────────────────┘
                                │
Donor ──▶ pledges (first name, public) ──▶ Realtime ──▶ live counter
      └─▶ contacts (phone, RLS: campaign owner only)
```

## Roadmap

- **Registered donors and reminders** — opt-in reminder when the general waiting period between donations has passed (the blood bank always decides eligibility).
- **Automated WhatsApp messages** — via the WhatsApp Business API with approved templates.
- **Donation receipt check with vision** — AI returns only `{ is_receipt: boolean }`, the photo is deleted right after.
- **More languages** — the i18n layer is ready; add a dictionary.

## Data sources

- Minsal, *Informe de donación de sangre 2023–2025* (ORD C21 N°631, 2026): 38% altruistic donations in the public network in 2025, ~19 donations per 1,000 inhabitants, national goal of 30 per 1,000 by 2030.
- WHO, *Blood safety and availability*: median of 28.9 donations per 1,000 people in high-income countries.

## Ethics and legal

- Blood donation in Chile is voluntary and unpaid. DonAI never offers, promises or brokers payments or benefits to donors.
- No diagnoses or medical data are requested or stored — only the patient's first name. No donor health data or blood type is stored.
- Donors give explicit, unticked-by-default consent to show their first name publicly and share their phone only with the family.
- Text sent to the AI and assistant conversations are never stored.
- DonAI is not affiliated with the Chilean Ministry of Health or any hospital. Demo prototype.
