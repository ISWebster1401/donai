// Features 1+2: free-text sentence -> campaign fields + WhatsApp message. Stores nothing.
import { CORS_HEADERS, callClaude, jsonResponse } from "../_shared/claude.ts";

const MAX_INPUT_LENGTH = 600;
const DEFAULT_GOAL = 10;
const MAX_GOAL = 500;
const BLOOD_TYPES = ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"];

function normalizeBloodType(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const compact = value.toUpperCase().replace(/\s|RH/g, "").replace("0", "O");
  return BLOOD_TYPES.includes(compact) ? compact : null;
}

// The prompt is in Spanish because the product targets Chilean users.
const SYSTEM_PROMPT = `Extraes datos para una campaña de donación de sangre en Chile. Responde SOLO un objeto JSON válido, sin texto extra, con estas claves:
{"first_name": string, "hospital": string, "goal": number entero > 0, "deadline": "YYYY-MM-DD" o null, "blood_type": uno de O+, O-, A+, A-, B+, B-, AB+, AB- o null, "whatsapp_message": string}
Reglas:
- first_name: solo el primer nombre del paciente, nunca apellidos.
- NUNCA extraigas ni menciones diagnósticos, enfermedades, tipo de cirugía ni detalles médicos.
- deadline: resuelve fechas relativas usando la fecha de hoy indicada. Si no hay, null.
- goal: si no se indica, usa ${DEFAULT_GOAL}.
- whatsapp_message: corto (máx 300 caracteres), cálido, en español de Chile, invita a donar sangre por el paciente (solo nombre de pila) en el hospital, e incluye el marcador {{LINK}} donde va el link. Sin diagnósticos, sin apellidos, sin prometer pagos ni beneficios. Menciona que la donación es voluntaria.`;

function sanitize(raw: Record<string, unknown>) {
  const goal = Number(raw.goal);
  const deadline = typeof raw.deadline === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.deadline) ? raw.deadline : null;
  return {
    first_name: String(raw.first_name ?? "").trim().split(/\s+/)[0].slice(0, 40),
    hospital: String(raw.hospital ?? "").trim().slice(0, 120),
    goal: Number.isInteger(goal) && goal > 0 && goal <= MAX_GOAL ? goal : DEFAULT_GOAL,
    deadline,
    blood_type: normalizeBloodType(raw.blood_type),
    whatsapp_message: String(raw.whatsapp_message ?? "").slice(0, 400),
  };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS_HEADERS });
  try {
    const { text } = await req.json();
    if (typeof text !== "string" || !text.trim() || text.length > MAX_INPUT_LENGTH) {
      return jsonResponse({ error: "invalid_text" }, 400);
    }
    const today = new Date().toISOString().slice(0, 10);
    const output = await callClaude(SYSTEM_PROMPT, [{ role: "user", content: `Hoy es ${today}.\nTexto: ${text}` }]);
    const json = output.slice(output.indexOf("{"), output.lastIndexOf("}") + 1);
    return jsonResponse({ campaign: sanitize(JSON.parse(json)) });
  } catch (err) {
    console.error("extract-campaign", err);
    return jsonResponse({ error: "extraction_failed" }, 502);
  }
});
