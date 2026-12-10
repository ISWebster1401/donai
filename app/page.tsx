export default function Home() {
  return (
    <main className="mx-auto flex min-h-[80vh] max-w-2xl flex-col justify-center gap-8 px-6 py-12">
      <p className="text-lg font-semibold text-accent">DonAI</p>
      <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
        Consigue donantes de sangre en minutos
      </h1>
      <p className="text-xl text-stone-600">
        Crea una campaña con una frase, comparte el link y mira en vivo cómo se
        suman los donantes.
      </p>
      <a
        href="#crear"
        className="w-fit rounded-full bg-accent px-8 py-4 text-lg font-semibold text-white"
      >
        Crear campaña
      </a>
    </main>
  );
}
