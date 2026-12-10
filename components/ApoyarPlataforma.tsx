// Aporte voluntario a la plataforma vía Stripe Payment Link (modo test). Se oculta si no hay link.
export function ApoyarPlataforma() {
  const link = process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK;
  if (!link || !link.startsWith("https://")) return null;
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <a href={link} target="_blank" rel="noopener noreferrer"
        className="rounded-full border border-stone-300 px-5 py-2 font-medium text-stone-700">
        Apoyar la plataforma
      </a>
      <p className="text-xs text-stone-500">Aporte voluntario a DonAI. No va a donantes. Modo de prueba: no se cobra.</p>
    </div>
  );
}
