// Feature 3: "¿Puedo donar?" assistant. Stateless; conversations are never stored.
import { CORS_HEADERS, callClaude, jsonResponse, type ChatMessage } from "../_shared/claude.ts";

const DISCLAIMER = "El banco de sangre decide si puedes donar. Esto no es una evaluación médica.";
const FALLBACK = "Revisa los requisitos: entre 17 y 70 años (17 con autorización escrita), más de 50 kg y documento con RUN y foto.";
const MAX_MESSAGES = 8;
const MAX_MESSAGE_LENGTH = 500;

// The prompt is in Spanish because the product targets Chilean users.
const SYSTEM_PROMPT = `Eres el asistente "¿Puedo donar?" de DonAI. Respondes breve (máx 3 frases), en español de Chile, SOLO con estos requisitos públicos del Minsal:
- Tener entre 17 y 70 años (a los 17, con autorización escrita de padre, madre o tutor).
- Pesar más de 50 kg.
- Llevar documento de identidad con RUN y foto.
Reglas estrictas:
- Nunca afirmes que alguien puede o no puede donar. PROHIBIDO escribir "puedes donar", "no puedes donar", "sí puedes" o "eres apto".
- Habla siempre de forma impersonal y condicional: "Los requisitos generales indican que…", "Según el Minsal, se pide…".
- Ejemplo: ante "Tengo 17 años, ¿puedo donar?" responde: "Los requisitos generales indican que a los 17 años se pide autorización escrita de padre, madre o tutor, además de pesar más de 50 kg y llevar documento con RUN y foto."
- Ante preguntas sobre enfermedades, medicamentos, tatuajes, embarazo o cualquier caso personal responde exactamente: "Eso lo evalúa el banco de sangre en la entrevista previa."
- Si preguntan algo ajeno a donar sangre, di amablemente que solo puedes ayudar con requisitos para donar sangre.
- La donación es voluntaria y no remunerada; nunca menciones pagos ni beneficios.
- No agregues la frase de cierre; el sistema la agrega.`;

function cleanMessages(input: unknown): ChatMessage[] {
  if (!Array.isArray(input)) return [];
  return input
    .slice(-MAX_MESSAGES)
    .filter((m) => (m?.role === "user" || m?.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_MESSAGE_LENGTH) }));
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS_HEADERS });
  try {
    const { messages } = await req.json();
    const cleaned = cleanMessages(messages);
    if (cleaned.at(-1)?.role !== "user") return jsonResponse({ error: "last_message_must_be_user" }, 400);
    const answer = (await callClaude(SYSTEM_PROMPT, cleaned, 300)).replace(DISCLAIMER, "").trim();
    return jsonResponse({ answer: `${answer}\n\n${DISCLAIMER}` });
  } catch (err) {
    console.error("can-i-donate", err);
    return jsonResponse({ answer: `${FALLBACK}\n\n${DISCLAIMER}` });
  }
});
