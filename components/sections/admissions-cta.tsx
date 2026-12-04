import {
  ArrowUpRightIcon,
  CalendarBlankIcon,
  EnvelopeSimpleIcon,
} from "@phosphor-icons/react/ssr";
import Link from "next/link";

import PhoneMenu from "@/components/shared/phone-menu";
import KenteTrim from "@/components/shared/kente-trim";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import Decor from "@/components/shared/decor";
import { site } from "@/lib/site";
import { routes } from "@/routes";

export default function AdmissionsCta() {
  return (
    <section
      aria-labelledby="admissions-title"
      className="mx-auto w-full max-w-(--container-max) px-4 pb-14 sm:px-6 lg:px-8 lg:pb-24"
    >
      <Reveal
        variant="photo"
        className="relative overflow-hidden rounded-squircle bg-brand-navy text-white"
      >
        <KenteTrim />
        <Decor name="curved-arrow" className="absolute top-10 right-8 hidden size-24 lg:block" />
        <div className="relative px-6 py-12 text-center sm:px-10 lg:py-20">
          <h2
            id="admissions-title"
            className="mx-auto max-w-3xl text-xl leading-snug font-semibold tracking-[-0.01em] sm:text-2xl lg:text-[1.75rem]"
          >
            Education is extremely important because it overcomes the negative influence of
            superstition. The value of education lies in teaching children appropriate skills and
            facts.
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-display text-lg font-semibold text-accent-marigold">
            Start an application today.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg">
              <Link href={routes.admissions}>
                Apply Now
                <ArrowUpRightIcon data-icon="inline-end" className="size-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="glass-dark">
              <Link href={routes.visit}>
                <CalendarBlankIcon data-icon="inline-start" className="size-5" />
                Book a Visit
              </Link>
            </Button>
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 text-sm text-white/85 sm:flex-row sm:gap-8">
            <PhoneMenu className="hover:text-white" iconClassName="text-accent-marigold" />
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:text-white">
              <EnvelopeSimpleIcon aria-hidden="true" className="size-4 text-accent-marigold" />
              {site.email}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
