// Tipos y acceso a datos de campañas y compromisos.
import { getSupabase } from "@/lib/supabase";

export type Campana = {
  id: string;
  slug: string;
  owner: string;
  nombre_pila: string;
  hospital: string;
  tipo_sangre: string | null;
  meta: number;
  fecha_limite: string | null;
};

export type EstadoCompromiso = "comprometido" | "dono";

export type Compromiso = {
  id: string;
  campana_id: string;
  nombre_pila: string;
  estado: EstadoCompromiso;
  created_at: string;
  verificado_ia?: boolean | null;
};

export type NuevaCampana = {
  nombre_pila: string;
  hospital: string;
  meta: number;
  fecha_limite: string | null;
  tipo_sangre: string | null;
};

const SUFIJO_LARGO = 4;
const MAX_NOMBRE = 40;
const MAX_HOSPITAL = 120;
const MAX_META = 500;

function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 24);
}

export function generarSlug(nombre: string): string {
  const sufijo = crypto.randomUUID().replace(/-/g, "").slice(0, SUFIJO_LARGO);
  return `${normalizar(nombre) || "campana"}-${sufijo}`;
}

export function primerNombre(texto: string): string {
  return texto.trim().split(/\s+/)[0]?.slice(0, MAX_NOMBRE) ?? "";
}

export function validarCampana(c: NuevaCampana): string | null {
  if (!primerNombre(c.nombre_pila)) return "Escribe el nombre de pila del paciente.";
  if (!c.hospital.trim()) return "Escribe el hospital.";
  if (!Number.isInteger(c.meta) || c.meta < 1 || c.meta > MAX_META) return `La meta debe ser entre 1 y ${MAX_META}.`;
  return null;
}

export async function crearCampana(c: NuevaCampana): Promise<string> {
  const slug = generarSlug(c.nombre_pila);
  const { error } = await getSupabase().from("campanas").insert({
    slug,
    nombre_pila: primerNombre(c.nombre_pila),
    hospital: c.hospital.trim().slice(0, MAX_HOSPITAL),
    meta: c.meta,
    fecha_limite: c.fecha_limite || null,
    tipo_sangre: c.tipo_sangre?.trim() || null,
  });
  if (error) throw new Error(error.message);
  return slug;
}

export async function obtenerCampana(slug: string): Promise<Campana | null> {
  const { data, error } = await getSupabase().from("campanas").select("*").eq("slug", slug).maybeSingle();
  if (error) throw new Error(error.message);
  return data as Campana | null;
}

export async function listarCompromisos(campanaId: string): Promise<Compromiso[]> {
  const { data, error } = await getSupabase()
    .from("compromisos")
    .select("*")
    .eq("campana_id", campanaId)
    .order("created_at", { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as Compromiso[];
}

export async function comprometerse(campanaId: string, nombre: string, telefono: string): Promise<void> {
  const supabase = getSupabase();
  const id = crypto.randomUUID();
  const { error } = await supabase
    .from("compromisos")
    .insert({ id, campana_id: campanaId, nombre_pila: primerNombre(nombre) });
  if (error) throw new Error(error.message);
  const { error: errorContacto } = await supabase.from("contactos").insert({ compromiso_id: id, telefono: telefono.trim() });
  if (errorContacto) throw new Error(errorContacto.message);
}

// Mensaje de WhatsApp generado por IA: vive solo en esta pestaña, nunca en la base.
const claveMensaje = (slug: string) => `donai:wa:${slug}`;

export function guardarMensajeLocal(slug: string, mensaje: string): void {
  try {
    sessionStorage.setItem(claveMensaje(slug), mensaje);
  } catch {
    // sessionStorage no disponible: se usa el mensaje por defecto.
  }
}

export function leerMensajeLocal(slug: string): string | null {
  try {
    return sessionStorage.getItem(claveMensaje(slug));
  } catch {
    return null;
  }
}
