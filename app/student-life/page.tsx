import {
  CalendarBlankIcon,
  CheckCircleIcon,
  ClockIcon,
  HeartIcon,
  MusicNotesIcon,
  SunIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";

import AdmissionsCta from "@/components/sections/admissions-cta";
import KenteSlideText from "@/components/shared/kente-slide-text";
import { Reveal, RevealItem } from "@/components/shared/reveal";
import PageIntro from "@/components/shared/page-intro";
import Kicker from "@/components/shared/kicker";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Student Life",
  description:
    "School hours, weekly assemblies and devotions, after-school clubs, extended care, and vacation programmes at Happy Heart School.",
  path: "/student-life",
});

const notableEvents = [
  "Weekly assembly",
  "Schoolwide devotions once a week",
  "Annual KG 2 and Primary 6 Graduation ceremonies",
  "Careers' Day held every other year",
  "Sports week once a year",
  "Educational excursions once or twice a year",
  "Weekly club activities",
];

const paidClubs = ["Music", "Robotics", "French", "Chinese"];
const freeClubs = ["Gospel Crusaders", "Happy Heart Football Club", "Reading Club"];

export default function StudentLifePage() {
  return (
    <>
      <PageIntro
        kicker="Student life"
        title={
          <>
            Life beyond the <KenteSlideText text="classroom" />
          </>
        }
        lead="At Happy Heart, holistic education balances structured lessons with devotions, clubs, sports, excursions, and supportive after-school care."
      />

      {/* School Day Hours & Notable Events */}
      <section
        aria-labelledby="schedule-title"
        className="mx-auto w-full max-w-(--container-max) px-4 pb-14 sm:px-6 lg:px-8 lg:pb-24"
      >
        <Reveal className="mb-8 max-w-2xl lg:mb-10">
          <Kicker>Daily rhythm &amp; events</Kicker>
          <h2
            id="schedule-title"
            className="mt-3 text-h2 leading-[1.2] font-semibold tracking-[-0.02em] lg:leading-[1.15]"
          >
            School hours &amp; notable events
          </h2>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* School Hours cards */}
          <Reveal stagger className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <RevealItem
              variant="card"
              lift
              className="flex flex-col justify-between gap-5 rounded-card bg-accent-tangerine p-6 text-ink-primary sm:p-7"
            >
              <ClockIcon aria-hidden="true" weight="duotone" className="size-9 shrink-0" />
              <div>
                <p className="font-label text-xs font-semibold tracking-[0.04em] uppercase opacity-80">
                  Pre-School
                </p>
                <p className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                  8:00 am – 2:30 pm
                </p>
                <p className="mt-2 text-sm opacity-90">Crèche, Nursery 1 &amp; Nursery 2</p>
              </div>
            </RevealItem>

            <RevealItem
              variant="card"
              lift
              className="flex flex-col justify-between gap-5 rounded-card bg-accent-marigold p-6 text-ink-primary sm:p-7"
            >
              <ClockIcon aria-hidden="true" weight="duotone" className="size-9 shrink-0" />
              <div>
                <p className="font-label text-xs font-semibold tracking-[0.04em] uppercase opacity-80">
                  Basic School
                </p>
                <p className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                  7:30 am – 3:00 pm
                </p>
                <p className="mt-2 text-sm opacity-90">
                  Kindergarten, Primary (Basic 1–6) &amp; JHS
                </p>
              </div>
            </RevealItem>
          </Reveal>

          {/* Notable Events card */}
          <Reveal variant="card" className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-squircle border border-border-subtle bg-surface-elevated p-6 sm:p-8">
              <div>
                <div className="flex size-12 items-center justify-center rounded-card bg-brand-navy text-accent-marigold">
                  <CalendarBlankIcon aria-hidden="true" weight="duotone" className="size-6" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.01em] text-ink-primary">
                  Notable Events
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Throughout the academic year, pupils take part in shared traditions that build
                  confidence, community, and teamwork:
                </p>
              </div>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {notableEvents.map((event) => (
                  <li
                    key={event}
                    className="flex items-start gap-2.5 rounded-card bg-surface-canvas px-4 py-3 text-sm font-medium text-ink-primary"
                  >
                    <CheckCircleIcon
                      aria-hidden="true"
                      weight="fill"
                      className="mt-0.5 size-4 shrink-0 text-accent-emerald"
                    />
                    <span>{event}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* After-School Programs (Clubs) */}
      <section aria-labelledby="clubs-title" className="bg-surface-sand">
        <div className="mx-auto w-full max-w-(--container-max) px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
          <Reveal className="max-w-2xl">
            <Kicker>After-school programs</Kicker>
            <h2
              id="clubs-title"
              className="mt-3 text-h2 leading-[1.2] font-semibold tracking-[-0.02em] lg:leading-[1.15]"
            >
              Clubs for every interest
            </h2>
            <p className="mt-3 text-[1.0625rem] leading-normal text-ink-muted">
              Pupils can explore new talents after school through termly subscription clubs or join
              our free school clubs open to everyone.
            </p>
          </Reveal>

          <Reveal stagger className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-2">
            <RevealItem
              variant="card"
              lift
              className="rounded-squircle bg-brand-navy p-6 text-white sm:p-8"
            >
              <div className="flex size-12 items-center justify-center rounded-card bg-white/10 text-accent-marigold">
                <MusicNotesIcon aria-hidden="true" weight="duotone" className="size-6" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.01em]">
                Termly Subscription Clubs
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Enrol your child per term in focused skill-building clubs led by specialist
                instructors:
              </p>
              <ul className="mt-6 grid grid-cols-2 gap-3">
                {paidClubs.map((club) => (
                  <li
                    key={club}
                    className="flex items-center gap-2.5 rounded-card bg-white/10 px-4 py-3 text-sm font-semibold text-white"
                  >
                    <CheckCircleIcon
                      aria-hidden="true"
                      weight="fill"
                      className="size-4 shrink-0 text-accent-marigold"
                    />
                    <span>{club}</span>
                  </li>
                ))}
              </ul>
            </RevealItem>

            <RevealItem
              variant="card"
              lift
              className="rounded-squircle bg-accent-emerald p-6 text-white sm:p-8"
            >
              <div className="flex size-12 items-center justify-center rounded-card bg-white/15 text-white">
                <UsersThreeIcon aria-hidden="true" weight="duotone" className="size-6" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.01em]">
                Free &amp; Open to All
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/90">
                Community clubs open to every Happy Heart pupil at no additional cost:
              </p>
              <ul className="mt-6 space-y-3">
                {freeClubs.map((club) => (
                  <li
                    key={club}
                    className="flex items-center gap-2.5 rounded-card bg-white/15 px-4 py-3 text-sm font-semibold text-white"
                  >
                    <CheckCircleIcon
                      aria-hidden="true"
                      weight="fill"
                      className="size-4 shrink-0 text-white"
                    />
                    <span>{club}</span>
                  </li>
                ))}
              </ul>
            </RevealItem>
          </Reveal>
        </div>
      </section>

      {/* After-School Care & Vacation Programs */}
      <section
        aria-labelledby="care-vacation-title"
        className="mx-auto w-full max-w-(--container-max) px-4 py-14 sm:px-6 lg:px-8 lg:py-24"
      >
        <Reveal className="mb-8 max-w-2xl lg:mb-10">
          <Kicker>Supportive care &amp; holidays</Kicker>
          <h2
            id="care-vacation-title"
            className="mt-3 text-h2 leading-[1.2] font-semibold tracking-[-0.02em] lg:leading-[1.15]"
          >
            After-school care &amp; vacation programs
          </h2>
        </Reveal>

        <Reveal stagger className="grid gap-6 lg:grid-cols-2">
          <RevealItem
            variant="card"
            className="rounded-squircle border border-border-subtle bg-surface-elevated p-6 sm:p-8"
          >
            <div className="flex size-12 items-center justify-center rounded-card bg-brand-coral text-white">
              <HeartIcon aria-hidden="true" weight="duotone" className="size-6" />
            </div>
            <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.01em] text-ink-primary">
              After-School Care
            </h3>
            <p className="mt-3 leading-relaxed text-ink-muted">
              We recognize that heavy work schedules or unforeseen circumstances can occasionally
              delay collection after school closes. Parents can arrange extended caretaking with the
              school&apos;s Administration (this arrangement normally incurs a late pick-up charge).
            </p>
          </RevealItem>

          <RevealItem
            variant="card"
            className="rounded-squircle border border-border-subtle bg-surface-elevated p-6 sm:p-8"
          >
            <div className="flex size-12 items-center justify-center rounded-card bg-accent-marigold text-ink-primary">
              <SunIcon aria-hidden="true" weight="duotone" className="size-6" />
            </div>
            <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.01em] text-ink-primary">
              Vacation Programs
            </h3>
            <p className="mt-3 leading-relaxed text-ink-muted">
              During the long vacation, we support both our pupils and the wider community with
              enriching holiday training in the performance arts, creative arts, and core subjects
              that go beyond the regular school term.
            </p>
          </RevealItem>
        </Reveal>
      </section>

      <AdmissionsCta />
    </>
  );
}
