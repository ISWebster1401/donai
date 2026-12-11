// Shared input rules for campaign and pledge forms. The database enforces the same limits.

export const BLOOD_TYPES = ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"] as const;
export type BloodType = (typeof BLOOD_TYPES)[number];

export const MAX_DEADLINE_DAYS = 180;
const MS_PER_DAY = 86_400_000;
const NAME_PATTERN = /^[\p{L}][\p{L}'\-]{0,39}$/u;
// Chilean mobile: optional +56, then 9 and eight digits; spaces allowed.
const CHILEAN_MOBILE = /^(\+?56)?9\d{8}$/;

// Major Chilean hospitals and clinics with transfusion services, offered as suggestions (free text still allowed).
export const HOSPITAL_SUGGESTIONS = [
  "Hospital de ejemplo",
  "Hospital del Salvador",
  "Hospital San Juan de Dios",
  "Hospital Barros Luco Trudeau",
  "Hospital Dr. Sótero del Río",
  "Hospital Padre Hurtado",
  "Hospital El Pino",
  "Hospital San José",
  "Hospital Clínico San Borja Arriarán",
  "Hospital Clínico Félix Bulnes",
  "Hospital Clínico Universidad de Chile",
  "Hospital Clínico UC Christus",
  "Hospital Dr. Luis Tisné Brousse",
  "Instituto Nacional del Tórax",
  "Hospital de Niños Dr. Luis Calvo Mackenna",
  "Hospital de Niños Dr. Roberto del Río",
  "Hospital Dr. Exequiel González Cortés",
  "Hospital Militar de Santiago",
  "Hospital del Trabajador",
  "Clínica Alemana",
  "Clínica Las Condes",
  "Clínica Santa María",
  "Clínica Dávila",
  "Hospital Carlos Van Buren (Valparaíso)",
  "Hospital Dr. Gustavo Fricke (Viña del Mar)",
  "Hospital Regional de Antofagasta",
  "Hospital Guillermo Grant Benavente (Concepción)",
  "Hospital Dr. Hernán Henríquez Aravena (Temuco)",
  "Hospital Base de Valdivia",
  "Hospital de Puerto Montt",
] as const;

export function normalizeBloodType(value: string | null | undefined): BloodType | null {
  if (!value) return null;
  const compact = value.toUpperCase().replace(/\s|RH/g, "").replace("0", "O").replace("POSITIVO", "+").replace("NEGATIVO", "-");
  return (BLOOD_TYPES as readonly string[]).includes(compact) ? (compact as BloodType) : null;
}

export const isValidFirstName = (name: string) => NAME_PATTERN.test(name.trim());

export const normalizePhone = (phone: string) => phone.replace(/[\s\-()]/g, "");
export const isValidChileanMobile = (phone: string) => CHILEAN_MOBILE.test(normalizePhone(phone));

const isoDate = (date: Date) => date.toISOString().slice(0, 10);
export const todayIso = () => isoDate(new Date());
export const maxDeadlineIso = () => isoDate(new Date(Date.now() + MAX_DEADLINE_DAYS * MS_PER_DAY));

export function isValidDeadline(deadline: string | null): boolean {
  if (!deadline) return true;
  return deadline >= todayIso() && deadline <= maxDeadlineIso();
}
