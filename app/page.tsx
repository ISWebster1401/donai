import Link from "next/link";
import { CampaignDirectory } from "@/components/campaigns/CampaignDirectory";
import { DemoCounter } from "@/components/landing/DemoCounter";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { t } from "@/lib/i18n";

const STAGGER_SECONDS = 0.12;

function CreateButton() {
  return (
    <Link href="/create" className="inline-flex items-center justify-center rounded-full bg-red-600 px-10 py-5 text-xl font-semibold text-white shadow-lg shadow-red-600/20 transition hover:bg-red-700 focus-visible:outline focus-visible:outline-4 focus-visible:outline-red-300">
      {t.common.createCampaign}
    </Link>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid min-h-[100svh] max-w-6xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-16">
      <div className="flex flex-col gap-6">
        <p className="flex items-center gap-2 text-lg font-bold text-red-600">
          <img src="/drop.svg" alt="" className="h-7 w-7" /> {t.common.brand}
        </p>
        <h1 className="text-[clamp(2.6rem,7vw,4.75rem)] font-bold leading-[1.02] tracking-tight">
          {t.landing.heroTitleStart} <span className="text-red-600">{t.landing.heroTitleHighlight}</span>
        </h1>
        <p className="max-w-xl text-2xl leading-relaxed text-stone-600">{t.landing.heroSubtitle}</p>
        <div className="flex flex-wrap items-center gap-4">
          <CreateButton />
          <Link href="/campaigns" className="px-2 py-4 text-xl font-semibold text-stone-700 hover:text-stone-900">{t.campaigns.navLabel} →</Link>
        </div>
      </div>
      <DemoCounter />
    </section>
  );
}

function Problem() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <ScrollReveal>
        <p className="text-[clamp(1.75rem,4vw,2.75rem)] font-semibold leading-snug">
          {t.landing.problemStrong}<span className="text-stone-400">{t.landing.problemSoft}</span>
        </p>
      </ScrollReveal>
    </section>
  );
}

function Stats() {
  return (
    <section className="bg-stone-900 px-4 py-24 text-white sm:px-6">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal><h2 className="mb-16 text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-tight tracking-tight">{t.landing.statsTitle}</h2></ScrollReveal>
        <div className="grid gap-12 md:grid-cols-3">
          {t.landing.stats.map((stat, i) => (
            <ScrollReveal key={stat.value} delay={i * STAGGER_SECONDS}>
              <p className="text-[clamp(4.5rem,11vw,8rem)] font-bold leading-none tracking-tight text-red-500 tabular-nums">{stat.value}</p>
              <p className="mt-4 text-xl leading-relaxed text-stone-300 sm:text-2xl">{stat.label}</p>
            </ScrollReveal>
          ))}
        </div>
        <p className="mt-16 text-sm text-stone-400">{t.landing.statsSource}</p>
      </div>
    </section>
  );
}

function OpenCampaigns() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <ScrollReveal><h2 className="mb-12 text-5xl font-bold tracking-tight sm:text-6xl">{t.campaigns.landingTitle}</h2></ScrollReveal>
      <CampaignDirectory limit={4} />
      <Link href="/campaigns" className="mt-10 inline-block text-2xl font-semibold text-red-700 underline-offset-4 hover:underline">{t.campaigns.landingCta}</Link>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-6xl scroll-mt-8 px-4 py-20 sm:px-6">
      <ScrollReveal><h2 className="mb-12 text-5xl font-bold tracking-tight sm:text-6xl">{t.landing.stepsTitle}</h2></ScrollReveal>
      <div className="grid gap-6 md:grid-cols-3">
        {t.landing.steps.map((step, i) => (
          <ScrollReveal key={step.title} delay={i * STAGGER_SECONDS}>
            <article className="h-full rounded-[2rem] bg-white p-8 ring-1 ring-stone-200/70">
              <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-xl font-bold text-red-600">{i + 1}</span>
              <h3 className="mb-3 text-3xl font-semibold">{step.title}</h3>
              <p className="text-xl leading-relaxed text-stone-600">{step.body}</p>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

function Example() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
      <ScrollReveal>
        <div className="rounded-[2rem] bg-red-600 p-8 text-white sm:p-12">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-red-100">{t.landing.exampleEyebrow}</p>
          <p className="text-3xl font-medium leading-snug sm:text-4xl">{t.landing.exampleQuote}</p>
          <p className="mt-6 text-xl text-red-100">{t.landing.exampleBody}</p>
        </div>
      </ScrollReveal>
    </section>
  );
}

function Principles() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <ScrollReveal><h2 className="mb-12 text-5xl font-bold tracking-tight sm:text-6xl">{t.landing.principlesTitle}</h2></ScrollReveal>
      <div className="grid gap-10 md:grid-cols-3">
        {t.landing.principles.map((p, i) => (
          <ScrollReveal key={p.title} delay={i * STAGGER_SECONDS}>
            <div className="border-t-2 border-red-600 pt-6">
              <h3 className="mb-3 text-2xl font-semibold">{p.title}</h3>
              <p className="text-xl leading-relaxed text-stone-600">{p.body}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

function Requirements() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <ScrollReveal>
        <div className="rounded-[2rem] bg-white p-8 ring-1 ring-stone-200/70 sm:p-10">
          <h2 className="mb-6 text-4xl font-bold">{t.landing.whoCanDonateTitle}</h2>
          <ul className="flex flex-col gap-4">
            {t.common.requirements.map((r) => (
              <li key={r} className="flex items-start gap-3 text-xl">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-50 text-sm font-bold text-red-600">✓</span>{r}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-stone-500">{t.landing.whoCanDonateSource} {t.common.medicalDisclaimer}</p>
        </div>
      </ScrollReveal>
    </section>
  );
}

export default function HomePage() {
  return (
    <main className="bg-[#fffaf5] text-stone-900">
      <Hero />
      <Problem />
      <Stats />
      <OpenCampaigns />
      <HowItWorks />
      <Example />
      <Principles />
      <Requirements />
      <section className="mx-auto max-w-3xl px-4 pb-24 pt-10 text-center sm:px-6">
        <ScrollReveal>
          <h2 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl">{t.landing.finalTitle}</h2>
          <CreateButton />
        </ScrollReveal>
      </section>
    </main>
  );
}
