import Link from "next/link";
import { CrearCampana } from "@/components/campana/CrearCampana";

export const metadata = { title: "Crear campaña · DonAI" };

export default function CrearPage() {
  return (
    <main className="mx-auto flex max-w-xl flex-col gap-8 px-6 py-12">
      <Link href="/" className="font-semibold text-red-600">DonAI</Link>
      <h1 className="text-4xl font-bold tracking-tight">Crea tu campaña</h1>
      <CrearCampana />
    </main>
  );
}
