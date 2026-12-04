import {
  BookOpenTextIcon,
  ClipboardTextIcon,
  CrossIcon,
  ExamIcon,
  TranslateIcon,
} from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";

import CurriculumStages from "@/components/academics/curriculum-stages";
import AdmissionsCta from "@/components/sections/admissions-cta";
import KenteSlideText from "@/components/shared/kente-slide-text";
import { Reveal, RevealItem } from "@/components/shared/reveal";
import PageIntro from "@/components/shared/page-intro";
import Kicker from "@/components/shared/kicker";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Academics",
  description:
    "Explore the Ghana Education Service (GES) curriculum at Happy Heart School from Crèche to Junior High School, including French, Chinese, homework policy, and faith life.",
  path: "/academics",
});

const overviewHighlights = [
  {
    title: "GES Curriculum",
    description:
      "From Crèche up to Junior High School, our pupils follow the Ghana Education Service (GES) curriculum in small, supportive classes.",
    icon: BookOpenTextIcon,
    surface: "bg-accent-marigold text-ink-primary",
  },
  {
    title: "French & Chinese",
    description:
      "Happy Heart stands out as one of the few schools where your child learns both French and Chinese alongside core subjects.",
    icon: TranslateIcon,
    surface: "bg-accent-emerald text-white",
  },
  {
    title: "NaCCA Standardized Testing",
    description:
      "As part of our continuous assessment system, NaCCA conducts National Standardized Testing (NST) annually for Grades 2, 4, 6, and 8 (JHS 2).",
    icon: ExamIcon,
    surface: "bg-brand-navy text-white",
  },
];

export default function AcademicsPage() {
  return (
    <>
      <PageIntro
        kicker="Academics"
        title={
          <>
            A curriculum built for <KenteSlideText text="curious minds" />
          </>
        }
        lead="From Crèche to Junior High School, we combine the Ghana Education Service (GES) curriculum with small class sizes, French and Chinese, and Christ-centred values."
      />

      {/* Curriculum Overview */}
      <section
        aria-labelledby="curriculum-overview-title"
        className="mx-auto w-full max-w-(--container-max) px-4 pb-14 sm:px-6 lg:px-8 lg:pb-24"
      >
        <Reveal>
          <Kicker>Curriculum overview</Kicker>
          <h2
            id="curriculum-overview-title"
            className="mt-3 text-h2 leading-[1.2] font-semibold tracking-[-0.02em] lg:leading-[1.15]"
          >
            Strong foundations, global outlook
          </h2>
        </Reveal>

        <Reveal stagger className="mt-8 grid gap-5 md:grid-cols-3 lg:mt-10 lg:gap-6">
          {overviewHighlights.map((item) => (
            <RevealItem
              key={item.title}
              variant="card"
              lift
              className={`flex flex-col justify-between gap-6 rounded-card p-6 sm:p-7 ${item.surface}`}
            >
              <item.icon aria-hidden="true" weight="duotone" className="size-10 shrink-0" />
              <div>
                <h3 className="font-display text-xl font-semibold tracking-[-0.01em]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed opacity-90">{item.description}</p>
              </div>
            </RevealItem>
          ))}
        </Reveal>
      </section>

      {/* Pre-School & Basic School Stage Explorer */}
      <section
        aria-labelledby="stages-title"
        className="bg-surface-sand"
      >
        <div className="mx-auto w-full max-w-(--container-max) px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
          <Reveal className="mb-8 max-w-2xl lg:mb-10">
            <Kicker>Pre-School &amp; Basic School</Kicker>
            <h2
              id="stages-title"
              className="mt-3 text-h2 leading-[1.2] font-semibold tracking-[-0.02em] lg:leading-[1.15]"
            >
              What your child learns at every stage
            </h2>
            <p className="mt-3 text-[1.0625rem] leading-normal text-ink-muted">
              Select a stage below or step through from Pre-School to Junior High School.
            </p>
          </Reveal>

          <CurriculumStages />
        </div>
      </section>

      {/* Homework Policy & Faith Life */}
      <section
        aria-labelledby="policies-title"
        className="mx-auto w-full max-w-(--container-max) px-4 py-14 sm:px-6 lg:px-8 lg:py-24"
      >
        <Reveal className="mb-8 max-w-2xl lg:mb-10">
          <Kicker>School culture</Kicker>
          <h2
            id="policies-title"
            className="mt-3 text-h2 leading-[1.2] font-semibold tracking-[-0.02em] lg:leading-[1.15]"
          >
            Homework &amp; faith life
          </h2>
        </Reveal>

        <Reveal stagger className="grid gap-6 lg:grid-cols-2">
          <RevealItem
            variant="card"
            className="rounded-squircle border border-border-subtle bg-surface-elevated p-6 shadow-sm sm:p-8"
          >
            <div className="flex size-12 items-center justify-center rounded-card bg-accent-tangerine text-ink-primary">
              <ClipboardTextIcon aria-hidden="true" weight="duotone" className="size-6" />
            </div>
            <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.01em] text-ink-primary">
              Homework Policy
            </h3>
            <p className="mt-3 leading-relaxed text-ink-muted">
              Homework assigned by teachers is an essential part of learning at Happy Heart and is
              compulsory. Parents and guardians are expected to ensure pupils submit fully completed
              homework by the appointed date.
            </p>
          </RevealItem>

          <RevealItem
            variant="card"
            className="rounded-squircle border border-border-subtle bg-surface-elevated p-6 shadow-sm sm:p-8"
          >
            <div className="flex size-12 items-center justify-center rounded-card bg-brand-navy text-accent-marigold">
              <CrossIcon aria-hidden="true" weight="duotone" className="size-6" />
            </div>
            <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.01em] text-ink-primary">
              Faith Life
            </h3>
            <p className="mt-3 leading-relaxed text-ink-muted">
              We support the spiritual wellbeing of both pupils and staff in line with the teachings
              of Jesus Christ. Class teachers lead a short morning devotion daily, and every
              Wednesday the whole school gathers for a collective devotion, with guest speakers
              occasionally invited.
            </p>
          </RevealItem>
        </Reveal>
      </section>

      <AdmissionsCta />
    </>
  );
}
