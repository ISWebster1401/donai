import Link from "next/link";
import { ContadorDemo } from "@/components/landing/ContadorDemo";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const PASOS = [
  { n: "1", titulo: "Cuéntanos qué pasa", texto: "Escribe una frase como se la dirías a un amigo. La IA arma la campaña y tú confirmas cada dato." },
  { n: "2", titulo: "Comparte el link", texto: "Te damos un mensaje listo para WhatsApp y un código QR para imprimir o proyectar." },
  { n: "3", titulo: "Mira cómo se suman", texto: "Cada persona que se compromete aparece al instante. Tú ves sus teléfonos para coordinar; nadie más." },
];

const PRINCIPIOS = [
  { titulo: "Voluntaria y no remunerada", texto: "DonAI nunca ofrece, promete ni intermedia pagos o beneficios para donantes." },
  { titulo: "Sin datos médicos", texto: "Solo pedimos el nombre de pila del paciente. Nada de diagnósticos ni tipo de sangre del donante." },
  { titulo: "Tu teléfono, solo para la familia", texto: "Públicamente se ve tu nombre de pila. El teléfono lo ve únicamente quien creó la campaña." },
];

const REQUISITOS = ["Tener entre 18 y 70 años (17 con autorización escrita)", "Pesar más de 50 kg", "Llevar documento con RUN y foto"];

function BotonCrear({ className = "" }: { className?: string }) {
  return (
    <Link href="/crear" className={`inline-flex items-center justify-center rounded-full bg-red-600 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-red-600/20 transition hover:bg-red-700 focus-visible:outline focus-visible:outline-4 focus-visible:outline-red-300 ${className}`}>
      Crear campaña
    </Link>
  );
}

export default function Home() {
  return (
    <main className="bg-[#fffaf5] text-stone-900">
      {/* Hero: se entiende en 5 segundos */}
      <section className="mx-auto grid min-h-[100svh] max-w-6xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-6">
          <p className="flex items-center gap-2 text-lg font-bold text-red-600">
            <img src="/gota.svg" alt="" className="h-7 w-7" /> DonAI
          </p>
          <h1 className="text-[clamp(2.6rem,7vw,4.75rem)] font-bold leading-[1.02] tracking-tight">
            Consigue donantes de sangre <span className="text-red-600">en minutos</span>
          </h1>
          <p className="max-w-xl text-xl leading-relaxed text-stone-600">
            Crea una campaña con una frase, comparte el link y mira en vivo cómo se suman los donantes.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <BotonCrear />
            <a href="#como-funciona" className="px-2 py-4 font-semibold text-stone-600 hover:text-stone-900">Cómo funciona ↓</a>
          </div>
        </div>
        <ContadorDemo />
      </section>

      {/* Problema */}
      <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <ScrollReveal>
          <p className="text-[clamp(1.75rem,4vw,2.75rem)] font-semibold leading-snug">
            Cuando alguien se opera, la familia sale a buscar donantes por WhatsApp.
            <span className="text-stone-400"> Mensajes reenviados, listas perdidas, nadie sabe cuántos van.</span>
          </p>
        </ScrollReveal>
      </section>

      {/* Cómo funciona */}
      <section id="como-funciona" className="mx-auto max-w-6xl scroll-mt-8 px-4 py-20 sm:px-6">
        <ScrollReveal><h2 className="mb-12 text-4xl font-bold tracking-tight sm:text-5xl">Tres pasos. Cero formularios de hospital.</h2></ScrollReveal>
        <div className="grid gap-6 md:grid-cols-3">
          {PASOS.map((p, i) => (
            <ScrollReveal key={p.n} delay={i * 0.12}>
              <article className="h-full rounded-[2rem] bg-white p-8 ring-1 ring-stone-200/70">
                <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-xl font-bold text-red-600">{p.n}</span>
                <h3 className="mb-3 text-2xl font-semibold">{p.titulo}</h3>
                <p className="text-lg leading-relaxed text-stone-600">{p.texto}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Frase de ejemplo */}
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <ScrollReveal>
          <div className="rounded-[2rem] bg-red-600 p-8 text-white sm:p-12">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-red-100">Así de simple</p>
            <p className="text-2xl font-medium leading-snug sm:text-3xl">
              “Operan a mi mamá María el viernes en el Hospital de ejemplo, necesitamos 8 donantes”
            </p>
            <p className="mt-6 text-lg text-red-100">Con esa frase armamos la campaña y el mensaje para compartir. Tú revisas antes de publicar.</p>
          </div>
        </ScrollReveal>
      </section>

      {/* Principios */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <ScrollReveal><h2 className="mb-12 text-4xl font-bold tracking-tight sm:text-5xl">Hecho con cuidado</h2></ScrollReveal>
        <div className="grid gap-10 md:grid-cols-3">
          {PRINCIPIOS.map((p, i) => (
            <ScrollReveal key={p.titulo} delay={i * 0.1}>
              <div className="border-t-2 border-red-600 pt-6">
                <h3 className="mb-3 text-xl font-semibold">{p.titulo}</h3>
                <p className="text-lg leading-relaxed text-stone-600">{p.texto}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Requisitos */}
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <ScrollReveal>
          <div className="rounded-[2rem] bg-white p-8 ring-1 ring-stone-200/70 sm:p-10">
            <h2 className="mb-6 text-3xl font-bold">¿Quién puede donar?</h2>
            <ul className="flex flex-col gap-4">
              {REQUISITOS.map((r) => (
                <li key={r} className="flex items-start gap-3 text-lg">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-50 text-sm font-bold text-red-600">✓</span>{r}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-stone-500">Fuente: Minsal. El banco de sangre decide si puedes donar. Esto no es una evaluación médica.</p>
          </div>
        </ScrollReveal>
      </section>

      {/* CTA final */}
      <section className="mx-auto max-w-3xl px-4 pb-24 pt-10 text-center sm:px-6">
        <ScrollReveal>
          <h2 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl">Una frase puede llenar la sala de donantes.</h2>
          <BotonCrear />
        </ScrollReveal>
      </section>
    </main>
  );
}
