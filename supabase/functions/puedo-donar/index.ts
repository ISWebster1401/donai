// Función 3: asistente "¿Puedo donar?". Sin estado, no guarda conversaciones.
import { CORS_HEADERS, jsonResponse, llamarClaude } from "../_shared/claude.ts";

const CIERRE = "El banco de sangre decide si puedes donar. Esto no es una evaluación médica.";
const MAX_MENSAJES = 8;
const MAX_LARGO = 500;

const SYSTEM = `Eres el asistente "¿Puedo donar?" de DonAI. Respondes breve (máx 3 frases), en español de Chile, SOLO con estos requisitos públicos del Minsal:
- Tener entre 17 y 70 años (a los 17, con autorización escrita de padre, madre o tutor).
- Pesar más de 50 kg.
- Llevar documento de identidad con RUN y foto.
Reglas estrictas:
- Nunca afirmes que alguien puede o no puede donar.
- Ante preguntas sobre enfermedades, medicamentos, tatuajes, embarazo o cualquier caso personal responde exactamente: "Eso lo evalúa el banco de sangre en la entrevista previa."
- Si preguntan algo ajeno a donar sangre, di amablemente que solo puedes ayudar con requisitos para donar sangre.
- La donación es voluntaria y no remunerada; nunca menciones pagos ni beneficios.
- No agregues la frase de cierre; el sistema la agrega.`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS_HEADERS });
  try {
    const { mensajes } = await req.json();
    if (!Array.isArray(mensajes) || mensajes.length === 0) return jsonResponse({ error: "Sin mensajes" }, 400);
    const limpios = mensajes.slice(-MAX_MENSAJES)
      .filter((m) => (m?.role === "user" || m?.role === "assistant") && typeof m.content === "string")
      .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_LARGO) }));
    if (limpios.at(-1)?.role !== "user") return jsonResponse({ error: "Último mensaje debe ser del usuario" }, 400);
    const respuesta = (await llamarClaude(SYSTEM, limpios, 300)).replace(CIERRE, "").trim();
    return jsonResponse({ respuesta: `${respuesta}\n\n${CIERRE}` });
  } catch (err) {
    console.error("puedo-donar", err);
    return jsonResponse({ respuesta: `Revisa los requisitos: entre 17 y 70 años (17 con autorización escrita), más de 50 kg y documento con RUN y foto.\n\n${CIERRE}` });
  }
});
