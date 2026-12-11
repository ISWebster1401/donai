import Link from "next/link";
import { CampaignDirectory } from "@/components/campaigns/CampaignDirectory";
import { DataFlow } from "@/components/landing/DataFlow";
import { DemoCounter } from "@/components/landing/DemoCounter";
import { Marquee } from "@/components/ui/marquee";
import { NumberTicker } from "@/components/ui/number-ticker";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { t } from "@/lib/i18n";

const STAGGER_SECONDS = 0.12;
const DISPLAY = "font-black uppercase leading-[0.92] tracking-tight";

function CreateButton({ inverted = false }: { inverted?: boolean }) {
  const colors = inverted ? "bg-white text-black hover:bg-stone-200" : "bg-red-600 text-white hover:bg-red-500";
  return (
    <Link href="/create" className={`inline-flex items-center justify-center rounded-full px-10 py-5 text-xl font-bold transition focus-visible:outline focus-visible:outline-4 focus-visible:outline-red-300 ${colors}`}>
      {t.common.createCampaign}
    </Link>
  );
}

function Hero() {
  return (
    <section className="bg-black text-white">
      <div className="mx-auto grid min-h-[92svh] max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="flex flex-col gap-8">
          <p className="text-base font-semibold uppercase tracking-[0.2em] text-red-500">{t.landing.heroEyebrow}</p>
          <h1 className={`text-[clamp(3rem,8.5vw,6.5rem)] ${DISPLAY}`}>
            {t.landing.heroTitleStart} <span className="text-red-500">{t.landing.heroTitleHighlight}</span>
          </h1>
          <p className="max-w-xl text-2xl leading-relaxed text-stone-300">{t.landing.heroSubtitle}</p>
          <div className="flex flex-wrap items-center gap-6">
            <CreateButton />
            <Link href="/campaigns" className="text-xl font-semibold text-white underline-offset-8 hover:underline">{t.campaigns.navLabel} →</Link>
          </div>
        </div>
        <DemoCounter />
      </div>
    </section>
  );
}

function PrinciplesBand() {
  return (
    <div className="bg-red-600 py-5 text-white">
      <Marquee durationSeconds={28}>
        {t.landing.marquee.map((word) => (
          <span key={word} className="mx-8 flex items-center gap-8 text-2xl font-bold uppercase tracking-wide sm:text-3xl">
            {word}<span aria-hidden className="text-red-300">●</span>
          </span>
        ))}
      </Marquee>
    </div>
  );
}

function Problem() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-28 sm:px-6">
      <ScrollReveal>
        <p className="text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[1.1] tracking-tight">
          {t.landing.problemStrong}<span className="text-stone-400">{t.landing.problemSoft}</span>
        </p>
      </ScrollReveal>
    </section>
  );
}

function Stats() {
  return (
    <section className="bg-black px-4 py-28 text-white sm:px-6">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal><h2 className={`mb-20 text-[clamp(2.75rem,7vw,5.5rem)] ${DISPLAY}`}>{t.landing.statsTitle}</h2></ScrollReveal>
        <div className="grid gap-16 border-t border-white/15 pt-16 md:grid-cols-3 md:gap-10">
          {t.landing.stats.map((stat) => (
            <div key={stat.value}>
              <p className="text-[clamp(5rem,12vw,9rem)] font-black leading-none tracking-tighter text-red-500 tabular-nums">
                <NumberTicker target={stat.value} decimals={stat.decimals} />{stat.suffix}
              </p>
              <p className="mt-6 text-xl leading-relaxed text-stone-300 sm:text-2xl">{stat.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-16 text-sm text-stone-500">{t.landing.statsSource}</p>
      </div>
    </section>
  );
}

function OpenCampaigns() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6">
      <ScrollReveal><h2 className={`mb-14 text-[clamp(2.5rem,6vw,4.5rem)] ${DISPLAY}`}>{t.campaigns.landingTitle}</h2></ScrollReveal>
      <CampaignDirectory limit={4} />
      <Link href="/campaigns" className="mt-12 inline-block text-2xl font-bold text-red-700 underline-offset-8 hover:underline">{t.campaigns.landingCta}</Link>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-7xl scroll-mt-8 px-4 py-28 sm:px-6">
      <ScrollReveal><h2 className={`mb-16 text-[clamp(2.5rem,6vw,4.5rem)] ${DISPLAY}`}>{t.landing.stepsTitle}</h2></ScrollReveal>
      <div className="grid gap-px overflow-hidden rounded-3xl bg-stone-200 md:grid-cols-3">
        {t.landing.steps.map((step, i) => (
          <ScrollReveal key={step.title} delay={i * STAGGER_SECONDS} className="bg-[#fffaf5]">
            <article className="h-full p-10">
              <p className="text-7xl font-black text-red-600 tabular-nums">{i + 1}</p>
              <h3 className="mt-8 text-3xl font-bold">{step.title}</h3>
              <p className="mt-4 text-xl leading-relaxed text-stone-600">{step.body}</p>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

function Example() {
  return (
    <section className="mx-auto max-w-5xl px-4 pb-28 sm:px-6">
      <ScrollReveal>
        <div className="rounded-3xl bg-red-600 p-10 text-white sm:p-16">
          <p className="mb-6 text-base font-semibold uppercase tracking-[0.2em] text-red-100">{t.landing.exampleEyebrow}</p>
          <p className="text-3xl font-bold leading-snug sm:text-5xl">{t.landing.exampleQuote}</p>
          <p className="mt-8 text-xl text-red-100">{t.landing.exampleBody}</p>
        </div>
      </ScrollReveal>
    </section>
  );
}

function PrinciplesAndRequirements() {
  return (
    <section className="mx-auto grid max-w-7xl gap-16 px-4 py-28 sm:px-6 lg:grid-cols-2">
      <div>
        <ScrollReveal><h2 className={`mb-12 text-[clamp(2.5rem,5vw,4rem)] ${DISPLAY}`}>{t.landing.principlesTitle}</h2></ScrollReveal>
        <div className="flex flex-col gap-10">
          {t.landing.principles.map((p, i) => (
            <ScrollReveal key={p.title} delay={i * STAGGER_SECONDS}>
              <div className="border-l-4 border-red-600 pl-6">
                <h3 className="text-2xl font-bold">{p.title}</h3>
                <p className="mt-2 text-xl leading-relaxed text-stone-600">{p.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
      <ScrollReveal>
        <div className="rounded-3xl bg-white p-10 ring-1 ring-stone-200">
          <h2 className="text-4xl font-black">{t.landing.whoCanDonateTitle}</h2>
          <ul className="mt-8 flex flex-col gap-5">
            {t.common.requirements.map((r) => (
              <li key={r} className="flex items-start gap-4 text-xl">
                <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-600 text-sm font-bold text-white">✓</span>{r}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-base text-stone-500">{t.landing.whoCanDonateSource} {t.common.medicalDisclaimer}</p>
        </div>
      </ScrollReveal>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="bg-black px-4 py-32 text-center text-white sm:px-6">
      <ScrollReveal>
        <h2 className={`mx-auto mb-12 max-w-5xl text-[clamp(2.75rem,7vw,5.5rem)] ${DISPLAY}`}>{t.landing.finalTitle}</h2>
        <CreateButton inverted />
      </ScrollReveal>
    </section>
  );
}

export default function HomePage() {
  return (
    <main className="bg-[#fffaf5] text-stone-900">
      <Hero />
      <PrinciplesBand />
      <Problem />
      <Stats />
      <OpenCampaigns />
      <DataFlow />
      <HowItWorks />
      <Example />
      <PrinciplesAndRequirements />
      <FinalCta />
    </main>
  );
}
