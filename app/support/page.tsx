import {
  ArrowRightIcon,
  DesktopIcon,
  EnvelopeSimpleIcon,
  GiftIcon,
  HandHeartIcon,
  PhoneIcon,
  StudentIcon,
  TrophyIcon,
  UsersThreeIcon,
  WhatsappLogoIcon,
} from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Link from "next/link";

import GivingChannels from "@/components/support/giving-channels";
import KenteSlideText from "@/components/shared/kente-slide-text";
import { Reveal, RevealItem } from "@/components/shared/reveal";
import PageIntro from "@/components/shared/page-intro";
import { Button } from "@/components/ui/button";
import Kicker from "@/components/shared/kicker";
import { buildPageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { routes } from "@/routes";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildPageMetadata({
  title: "Support Happy Heart",
  description:
    "Support Happy Heart School through our Sponsor-a-Child Scheme (SaCS), Staffing Fund, ICT Equipment Fund, C-SAS Awards, or Gifts-in-Kind.",
  path: "/support",
});

const waysToGive = [
  {
    title: "Sponsor-a-Child Scheme (SaCS)",
    description:
      "Individual or corporate sponsors cover full tuition, textbooks, and school supplies for a needy child across any block—Crèche (1 yr), Nursery (2 yrs), KG (2 yrs), Primary (6 yrs), or JHS (3 yrs)—with regular academic and financial reports.",
    icon: StudentIcon,
    surface: "bg-accent-tangerine text-ink-primary",
    span: "lg:col-span-6",
  },
  {
    title: "The HHS Staffing Fund",
    description:
      "A general pool that helps us recruit and retain qualified, dedicated professional teachers and caregiving staff.",
    icon: UsersThreeIcon,
    surface: "bg-accent-marigold text-ink-primary",
    span: "lg:col-span-6",
  },
  {
    title: "ICT Equipment & Training",
    description:
      "Supports acquiring, maintaining, and updating computers, e-learning equipment, and software in our ICT lab.",
    icon: DesktopIcon,
    surface: "bg-accent-emerald text-white",
    span: "lg:col-span-4",
  },
  {
    title: "The CEO's Student Awards Support (C-SAS)",
    description:
      "Recognises and encourages high academic performance by underwriting prizes for our Speech Day and prize-giving events.",
    icon: TrophyIcon,
    surface: "bg-brand-navy text-white",
    span: "lg:col-span-4",
  },
  {
    title: "Gifts-in-Kind",
    description:
      "Provide non-cash support such as stocking the library with books, upgrading playground equipment, or supporting school development projects.",
    icon: GiftIcon,
    surface: "bg-brand-coral text-white",
    span: "lg:col-span-4",
  },
];

const whatsappSupportMessage =
  "Hello Happy Heart School, I would like to enquire about supporting or partnering with the school.";
const whatsappSupportHref = `${site.phone.whatsappHref}?text=${encodeURIComponent(whatsappSupportMessage)}`;

export default function SupportPage() {
  return (
    <>
      <PageIntro
        kicker="Giving & partnerships"
        title={
          <>
            Support <KenteSlideText text="Happy Heart" />
          </>
        }
        lead="Your gift has a lasting impact on our children, staff, and learning environment—supporting needy pupils, textbooks, computers, and e-learning."
      />

      {/* Giving Opportunities & Partnerships */}
      <section
        aria-labelledby="opportunities-title"
        className="mx-auto w-full max-w-(--container-max) px-4 pb-14 sm:px-6 lg:px-8 lg:pb-20"
      >
        <Reveal>
          <div className="rounded-squircle border border-accent-tangerine/30 bg-linear-to-br from-surface-canvas via-surface-sand to-accent-tangerine/20 p-6 sm:p-8 lg:p-12">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="flex size-12 items-center justify-center rounded-card bg-brand-coral text-white">
                  <HandHeartIcon aria-hidden="true" weight="duotone" className="size-6" />
                </div>
                <h2
                  id="opportunities-title"
                  className="mt-5 text-h2 leading-[1.2] font-semibold tracking-[-0.02em] lg:leading-[1.15]"
                >
                  Giving opportunities &amp; partnerships
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
                  Every contribution helps extend state-of-the-art learning, cover costs for needy
                  students in our Sponsor-a-Child Scheme (SaCS), and provide textbooks, computers,
                  and classroom supplies. We warmly welcome partnerships with both Ghanaian and
                  international stakeholders.
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                <Button asChild size="lg">
                  <Link href={routes.partner}>
                    Partner with us
                    <ArrowRightIcon data-icon="inline-end" className="size-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="navy">
                  <a href={whatsappSupportHref} target="_blank" rel="noopener noreferrer">
                    <WhatsappLogoIcon data-icon="inline-start" className="size-5" />
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Ways to Give */}
      <section aria-labelledby="ways-title" className="bg-surface-sand">
        <div className="mx-auto w-full max-w-(--container-max) px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
          <Reveal className="max-w-2xl">
            <Kicker>Ways to give</Kicker>
            <h2
              id="ways-title"
              className="mt-3 text-h2 leading-[1.2] font-semibold tracking-[-0.02em] lg:leading-[1.15]"
            >
              Five meaningful ways to make a difference
            </h2>
          </Reveal>

          <Reveal stagger className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-12 lg:gap-6">
            {waysToGive.map((way) => (
              <RevealItem
                key={way.title}
                variant="card"
                lift
                className={cn(
                  "flex flex-col justify-between gap-6 rounded-card p-6 sm:p-8",
                  way.surface,
                  way.span,
                )}
              >
                <way.icon aria-hidden="true" weight="duotone" className="size-10 shrink-0" />
                <div>
                  <h3 className="font-display text-xl leading-tight font-semibold tracking-[-0.01em] sm:text-2xl">
                    {way.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed opacity-90 sm:text-[0.9375rem]">
                    {way.description}
                  </p>
                </div>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Contact / How to Give */}
      <section
        aria-labelledby="give-contact-title"
        className="mx-auto w-full max-w-(--container-max) px-4 py-14 sm:px-6 lg:px-8 lg:py-24"
      >
        <Reveal className="rounded-squircle border border-border-subtle bg-surface-elevated p-6 shadow-md sm:p-10 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <Kicker>Get in touch</Kicker>
              <h2
                id="give-contact-title"
                className="mt-3 text-h2 leading-[1.2] font-semibold tracking-[-0.02em] lg:leading-[1.15]"
              >
                Ready to support a child or partner with us?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                Use the bank or Mobile Money details below to send your gift directly, or reach out
                to our school administration to arrange a sponsorship, request reports, or discuss a
                gift-in-kind.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <Button asChild size="lg" className="w-full">
                <a href={whatsappSupportHref} target="_blank" rel="noopener noreferrer">
                  <WhatsappLogoIcon data-icon="inline-start" className="size-5" />
                  WhatsApp: {site.phone.display}
                </a>
              </Button>
              <Button asChild size="lg" variant="navy" className="w-full">
                <a href={site.phone.href}>
                  <PhoneIcon data-icon="inline-start" className="size-5" />
                  Call {site.phone.display}
                </a>
              </Button>
              <Button asChild size="lg" variant="glass" className="w-full">
                <a
                  href={`mailto:${site.email}?subject=${encodeURIComponent("Supporting Happy Heart School")}`}
                >
                  <EnvelopeSimpleIcon data-icon="inline-start" className="size-5" />
                  {site.email}
                </a>
              </Button>
            </div>
          </div>

          <GivingChannels />
        </Reveal>
      </section>
    </>
  );
}
