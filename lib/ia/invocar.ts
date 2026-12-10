// Llama una Edge Function con timeout. Si falla o tarda, devuelve null: la app sigue sin IA.
const TIMEOUT_MS = 8000;

export async function invocarFuncion<T>(nombre: string, body: unknown): Promise<T | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${url}/functions/v1/${nombre}`, {
      method: "POST",
      signal: controller.signal,
      headers: { "Content-Type": "application/json", apikey: key, Authorization: `Bearer ${key}` },
      body: JSON.stringify(body),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch (err) {
    console.error(`IA ${nombre} falló`, err);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export type CampanaExtraida = {
  nombre_pila: string;
  hospital: string;
  meta: number;
  fecha_limite: string | null;
  tipo_sangre: string | null;
  mensaje_whatsapp: string;
};

export const extraerCampana = (texto: string) =>
  invocarFuncion<{ campana: CampanaExtraida }>("extraer-campana", { texto }).then((r) => r?.campana ?? null);

export type MensajeChat = { role: "user" | "assistant"; content: string };

export const CIERRE_MEDICO = "El banco de sangre decide si puedes donar. Esto no es una evaluación médica.";

const RESPUESTA_RESPALDO = `Los requisitos generales son: tener entre 17 y 70 años (a los 17, con autorización escrita de padre, madre o tutor), pesar más de 50 kg y llevar documento con RUN y foto.\n\n${CIERRE_MEDICO}`;

export const preguntarPuedoDonar = (mensajes: MensajeChat[]) =>
  invocarFuncion<{ respuesta: string }>("puedo-donar", { mensajes }).then((r) => r?.respuesta ?? RESPUESTA_RESPALDO);

export function mensajeWhatsapp(plantilla: string, link: string): string {
  return plantilla.includes("{{LINK}}") ? plantilla.replaceAll("{{LINK}}", link) : `${plantilla}\n${link}`;
}

export const urlWhatsapp = (texto: string) => `https://wa.me/?text=${encodeURIComponent(texto)}`;
