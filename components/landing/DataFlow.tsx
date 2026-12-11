// Diagram of how data moves through DonAI. Horizontal on desktop, vertical on mobile; dashed lines animate.
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { t } from "@/lib/i18n";

const STAGGER_SECONDS = 0.08;

function Connector() {
  return (
    <svg aria-hidden className="mx-auto h-10 w-6 shrink-0 text-red-500 lg:h-6 lg:w-10" viewBox="0 0 24 24" preserveAspectRatio="none">
      <line className="flow-line hidden lg:block" x1="0" y1="12" x2="24" y2="12" stroke="currentColor" strokeWidth="2" />
      <line className="flow-line lg:hidden" x1="12" y1="0" x2="12" y2="24" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function DataFlow() {
  const nodes = t.landing.flowNodes;
  return (
    <section className="bg-black px-4 py-24 text-white sm:px-6">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <h2 className="text-[clamp(2.75rem,7vw,5.5rem)] font-black uppercase leading-[0.95] tracking-tight">{t.landing.flowTitle}</h2>
          <p className="mt-6 text-2xl text-stone-400">{t.landing.flowSubtitle}</p>
        </ScrollReveal>
        <ol className="mt-16 flex flex-col items-stretch lg:flex-row lg:items-center">
          {nodes.map((node, i) => (
            <li key={node.title} className="flex flex-col items-stretch lg:flex-1 lg:flex-row lg:items-center">
              <ScrollReveal delay={i * STAGGER_SECONDS} className="flex-1">
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <p className="text-sm font-semibold tabular-nums text-red-500">0{i + 1}</p>
                  <p className="mt-1 text-xl font-bold">{node.title}</p>
                  <p className="mt-2 text-base leading-snug text-stone-400">{node.body}</p>
                </div>
              </ScrollReveal>
              {i < nodes.length - 1 && <Connector />}
            </li>
          ))}
        </ol>
        <ScrollReveal>
          <div className="mt-10 flex flex-col gap-3 rounded-2xl border border-red-500/40 bg-red-500/10 p-6 sm:flex-row sm:items-center sm:gap-6">
            <svg aria-hidden viewBox="0 0 24 24" className="h-10 w-10 shrink-0 text-red-500" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            <div>
              <p className="text-2xl font-bold">{t.landing.flowPrivacyTitle}</p>
              <p className="mt-1 text-lg text-stone-300">{t.landing.flowPrivacyBody}</p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
