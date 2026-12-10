// Función 1+2: frase libre -> campos de campaña + mensaje de WhatsApp. No guarda nada.
import { CORS_HEADERS, jsonResponse, llamarClaude } from "../_shared/claude.ts";

const MAX_TEXTO = 600;

const SYSTEM = `Extraes datos para una campaña de donación de sangre en Chile. Responde SOLO un objeto JSON válido, sin texto extra, con estas claves:
{"nombre_pila": string, "hospital": string, "meta": number entero > 0, "fecha_limite": "YYYY-MM-DD" o null, "tipo_sangre": string o null, "mensaje_whatsapp": string}
Reglas:
- nombre_pila: solo el primer nombre del paciente, nunca apellidos.
- NUNCA extraigas ni menciones diagnósticos, enfermedades, tipo de cirugía ni detalles médicos.
- fecha_limite: resuelve fechas relativas usando la fecha de hoy que se indica. Si no hay, null.
- meta: si no se indica, usa 10.
- mensaje_whatsapp: corto (máx 300 caracteres), cálido, en español de Chile, invita a donar sangre por el paciente (solo nombre de pila) en el hospital, e incluye el marcador {{LINK}} donde va el link. Sin diagnósticos, sin apellidos, sin prometer pagos ni beneficios. Menciona que la donación es voluntaria.`;

function validar(o: Record<string, unknown>) {
  const meta = Number(o.meta);
  const fecha = typeof o.fecha_limite === "string" && /^\d{4}-\d{2}-\d{2}$/.test(o.fecha_limite) ? o.fecha_limite : null;
  return {
    nombre_pila: String(o.nombre_pila ?? "").trim().split(/\s+/)[0].slice(0, 40),
    hospital: String(o.hospital ?? "").trim().slice(0, 120),
    meta: Number.isInteger(meta) && meta > 0 && meta <= 500 ? meta : 10,
    fecha_limite: fecha,
    tipo_sangre: typeof o.tipo_sangre === "string" && o.tipo_sangre.trim() ? o.tipo_sangre.trim().slice(0, 8) : null,
    mensaje_whatsapp: String(o.mensaje_whatsapp ?? "").slice(0, 400),
  };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS_HEADERS });
  try {
    const { texto } = await req.json();
    if (typeof texto !== "string" || !texto.trim() || texto.length > MAX_TEXTO) {
      return jsonResponse({ error: "Texto inválido" }, 400);
    }
    const hoy = new Date().toISOString().slice(0, 10);
    const salida = await llamarClaude(SYSTEM, [{ role: "user", content: `Hoy es ${hoy}.\nTexto: ${texto}` }]);
    const json = salida.slice(salida.indexOf("{"), salida.lastIndexOf("}") + 1);
    return jsonResponse({ campana: validar(JSON.parse(json)) });
  } catch (err) {
    console.error("extraer-campana", err);
    return jsonResponse({ error: "No pudimos leer el texto. Completa el formulario a mano." }, 502);
  }
});
