import Link from "next/link";
import {
  ArrowRight,
  ChartNoAxesCombined,
  Download,
  SearchCheck,
  Sparkles,
} from "lucide-react";
import { productConfig } from "@/lib/config/product";
import { scannerPlatformConfig } from "@/lib/config/platform";
import { Badge } from "@/components/shared/badge";
import { Button } from "@/components/shared/button";
import { Card } from "@/components/shared/card";
import { NoiseBackdrop } from "@/components/shared/shell";
import { SectionHeading } from "@/components/shared/section-heading";

const featureIcons = [SearchCheck, ChartNoAxesCombined, Download, Sparkles];

export function LandingPage() {
  return (
    <NoiseBackdrop>
      <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 pb-16 pt-6 sm:px-8 lg:px-10">
        <header className="flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-xl">
          <div>
            <p className="text-sm font-semibold tracking-[0.24em] text-cyan-200/90 uppercase">
              Scanner Product #1
            </p>
            <p className="text-sm text-slate-300">{productConfig.productName}</p>
          </div>
          <div className="hidden items-center gap-3 sm:flex">
            <Badge>Beta pricing</Badge>
            <Link href="/app">
              <Button>{productConfig.primaryCta}</Button>
            </Link>
          </div>
        </header>

        <section className="grid flex-1 gap-8 py-16 lg:grid-cols-[1.25fr_0.85fr] lg:items-center">
          <div className="max-w-3xl">
            <Badge className="mb-5 border-cyan-300/30 bg-cyan-300/12 text-cyan-100">
              Built for agencies, freelancers, outbound teams, and niche operators
            </Badge>
            <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              {productConfig.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              {productConfig.subheadline}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/app">
                <Button icon={<ArrowRight className="h-4 w-4" />}>
                  {productConfig.primaryCta}
                </Button>
              </Link>
              <a href="#pricing">
                <Button variant="secondary">{productConfig.secondaryCta}</Button>
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {productConfig.heroStats.map((stat) => (
                <Card key={stat.label} className="p-5">
                  <p className="text-2xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
                </Card>
              ))}
            </div>
          </div>

          <Card className="overflow-hidden border-cyan-300/20 bg-slate-950/90">
            <div className="border-b border-white/10 px-6 py-5">
              <p className="text-sm font-semibold tracking-[0.18em] text-cyan-200 uppercase">
                Prospecting Snapshot
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-white">
                Scan roofers in Orlando and export a shortlist in minutes
              </h2>
            </div>
            <div className="space-y-4 p-6">
              {[
                "Choose city, niche, and visibility filters in one scan panel",
                "Spot businesses with missing websites, low reviews, or unclaimed profiles",
                "Save, tag, note, and export the strongest outreach targets",
                `Clone this structure across the ${scannerPlatformConfig.familyName}`,
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-white/8 bg-white/4 p-4">
                  <p className="text-sm leading-6 text-slate-200">{item}</p>
                </div>
              ))}
            </div>
          </Card>
        </section>

        <section className="grid gap-5 py-10 md:grid-cols-2 xl:grid-cols-4">
          {productConfig.features.map((feature, index) => {
            const Icon = featureIcons[index] ?? Sparkles;
            return (
              <Card key={feature.title} className="p-6">
                <div className="mb-4 inline-flex rounded-2xl border border-cyan-300/25 bg-cyan-300/12 p-3 text-cyan-100">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </section>

        <section className="grid gap-6 py-12 lg:grid-cols-[0.95fr_1.05fr]">
          <Card className="p-7">
            <SectionHeading
              eyebrow="Use Cases"
              title="Built for repeatable outbound and easy service pitches"
            />
            <div className="mt-5 space-y-4">
              {productConfig.useCases.map((useCase) => (
                <div key={useCase} className="rounded-2xl border border-white/8 bg-white/5 p-4">
                  <p className="text-sm text-slate-200">{useCase}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card id="pricing" className="p-7">
            <SectionHeading
              eyebrow="Pricing"
              title="Founding-user pricing to validate scanner #1"
              description="Shared card structure now, real billing later."
              action={<Badge>{productConfig.pricingLabel}</Badge>}
            />
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {productConfig.pricing.map((tier) => (
                <div
                  key={tier.name}
                  className={`rounded-3xl border p-5 ${
                    tier.featured
                      ? "border-cyan-300/40 bg-cyan-300/10"
                      : "border-white/10 bg-white/5"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-white">{tier.name}</h3>
                    {tier.featured ? <Badge className="text-cyan-100">Best fit</Badge> : null}
                  </div>
                  <p className="mt-3 text-4xl font-semibold text-white">{tier.price}</p>
                  <p className="mt-2 text-sm text-slate-400">{tier.blurb}</p>
                  <ul className="mt-5 space-y-2 text-sm text-slate-200">
                    {tier.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Card>
        </section>

        <section className="grid gap-4 py-12 lg:grid-cols-3">
          {productConfig.faq.map((item) => (
            <Card key={item.question} className="p-6">
              <h3 className="text-lg font-semibold text-white">{item.question}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{item.answer}</p>
            </Card>
          ))}
        </section>

        <footer className="mt-8 flex flex-col gap-4 border-t border-white/10 py-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-white">{productConfig.productName}</p>
            <p>{productConfig.shortDescription}</p>
          </div>
          <div className="text-left sm:text-right">
            <p>Domain placeholder: {productConfig.domainPlaceholder}</p>
            <p>Shared scanner base ready for products 2 through 5.</p>
          </div>
        </footer>
      </main>
    </NoiseBackdrop>
  );
}
