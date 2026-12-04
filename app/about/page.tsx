import {
  BusIcon,
  ChalkboardTeacherIcon,
  CheckCircleIcon,
  ClockCounterClockwiseIcon,
  CompassIcon,
  DesktopIcon,
  EyeIcon,
  ForkKnifeIcon,
  HandHeartIcon,
  MusicNotesIcon,
  ShieldCheckIcon,
  SmileyIcon,
  TargetIcon,
  TranslateIcon,
  TreeIcon,
} from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Image from "next/image";

import pupilsWriting from "@/public/images/IMG_20240126_084507.jpg";
import AdmissionsCta from "@/components/sections/admissions-cta";
import KenteSlideText from "@/components/shared/kente-slide-text";
import YouTubeEmbed from "@/components/shared/youtube-embed";
import { Reveal, RevealItem } from "@/components/shared/reveal";
import PageIntro from "@/components/shared/page-intro";
import Kicker from "@/components/shared/kicker";
import Decor from "@/components/shared/decor";
import { buildPageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

import Team from "./_components/team";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description:
    "Happy Heart School in Dome Pillar 2, Accra: our mission, vision, 4Cs, Montessori & GES approach, history, facilities, and leadership team.",
  path: "/about",
});

const coreValues = [
  "Christian — rooted in Christ-centred values",
  "Children — nurtured as a gift of God",
  "Continuous improvement — always growing our service",
  "Companions — partners in each child's global development",
];

const storyHighlights = [
  {
    title: "Our Approach",
    description:
      "We combine the Montessori approach with the GES curriculum in a structured, supportive environment that builds critical thinking, teamwork, and Christian values.",
    icon: CompassIcon,
    surface: "bg-accent-tangerine text-ink-primary",
  },
  {
    title: "Our History",
    description:
      "Incorporated on 31st July 2014, Happy Heart collaborates with the Confucius Institute at the University of Ghana (CIUG) to introduce Mandarin from Basic 1 alongside French.",
    icon: ClockCounterClockwiseIcon,
    surface: "bg-accent-marigold text-ink-primary",
  },
  {
    title: "Campus & Faculty",
    description:
      "Set on a walled, security-monitored 1,951 sq. m (21,000 sq. ft) site with a Wi-Fi ICT, robotics & STEAM lab. Our 25 staff include degree-qualified Basic teachers and Montessori-trained pre-school educators.",
    icon: ChalkboardTeacherIcon,
    surface: "bg-brand-navy text-white",
  },
];

// Facilities listed on the school's website.
const facilities = [
  { label: "School bus", icon: BusIcon, color: "bg-accent-marigold text-ink-primary" },
  { label: "Playground", icon: TreeIcon, color: "bg-accent-emerald text-white" },
  { label: "Healthy canteen", icon: ForkKnifeIcon, color: "bg-accent-tangerine text-ink-primary" },
  { label: "Positive learning", icon: SmileyIcon, color: "bg-brand-navy text-white" },
  { label: "Music room", icon: MusicNotesIcon, color: "bg-brand-coral text-white" },
  { label: "ICT department", icon: DesktopIcon, color: "bg-brand-navy text-white" },
  { label: "Chinese & French lessons", icon: TranslateIcon, color: "bg-accent-marigold text-ink-primary" },
  { label: "24/7 CCTV & security", icon: ShieldCheckIcon, color: "bg-accent-emerald text-white" },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        kicker="About us"
        title={
          <>
            Making every <KenteSlideText text="heart happy" />
          </>
        }
        lead="Our aim is to bring satisfaction to everyone in our community and make each heart happy: child, parent and school alike."
      />

      <section
        aria-label="School video"
        className="mx-auto w-full max-w-(--container-max) px-4 pb-10 sm:px-6 lg:px-8 lg:pb-14"
      >
        <YouTubeEmbed videoId="56tZLhGHZOY" title="Happy Heart School video" />
      </section>

      {/* Head of School's Welcome — floating, rounded, shadow-free banner */}
      <section
        aria-labelledby="welcome-title"
        className="mx-auto w-full max-w-(--container-max) px-4 pb-14 sm:px-6 lg:px-8 lg:pb-20"
      >
        <Reveal>
          <div className="rounded-squircle border border-accent-tangerine/30 bg-linear-to-br from-surface-canvas via-surface-sand to-accent-tangerine/20 p-6 sm:p-8 lg:p-12">
            <Kicker>Head of School&apos;s welcome</Kicker>
            <h2
              id="welcome-title"
              className="mt-3 text-h2 leading-[1.2] font-semibold tracking-[-0.02em] lg:leading-[1.15]"
            >
              A warm welcome to Happy Heart
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
              <p>
                Dear Prospective Parent/Guardian, it gives me the greatest pleasure to welcome you
                and your ward(s) to Happy Heart School. Located in Dome Pillar 2, we provide a safe,
                friendly, and pleasant Pre-school and Basic Level education that our pupils and
                parents are justly proud of.
              </p>
              <p>
                Our management and staff pride themselves on getting to know each child personally
                and keeping class sizes small. Because a happy child makes a good learner—and happy
                parents provide excellent support—we aim to make every heart happy: child, parent,
                and staff alike. Please call us on{" "}
                <a
                  href={site.phone.href}
                  className="font-semibold text-brand-coral-dark underline-offset-4 hover:underline"
                >
                  {site.phone.display}
                </a>{" "}
                or visit us today!
              </p>
            </div>
            <p className="mt-6 text-right font-display text-sm font-semibold tracking-wide text-ink-primary">
              ~ Signed, Director, School Operations
            </p>
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="belief-title" className="bg-surface-sand">
        <div className="mx-auto grid max-w-(--container-max) items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8 lg:py-24">
          <Reveal variant="photo" className="relative mx-auto w-full max-w-md lg:max-w-none">
            <Decor name="heart" className="absolute -top-8 -right-2 size-14" />
            <div className="relative aspect-[3/4] overflow-hidden rounded-arch shadow-lg lg:mr-12">
              <Image
                src={pupilsWriting}
                alt="Pupils in yellow school polos writing in their exercise books at a row of computers"
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, (min-width: 448px) 448px, 92vw"
                className="size-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal>
            <Kicker>What we believe</Kicker>
            <h2
              id="belief-title"
              className="mt-4 text-h2 leading-[1.2] font-semibold tracking-[-0.02em] lg:leading-[1.15]"
            >
              A happy child makes a good learner
            </h2>
            <p className="mt-5 text-[1.0625rem] leading-normal text-ink-muted lg:text-xl">
              And a happy parent makes a good supporter. That is why we care just as much about
              how children feel at school as about what they learn.
            </p>
            <p className="mt-4 text-[1.0625rem] leading-normal text-ink-muted">
              Our class sizes are small, so our staff make it a point to know each child
              personally.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission, Vision & Core Values (4Cs) */}
      <section
        aria-labelledby="values-title"
        className="mx-auto w-full max-w-(--container-max) px-4 py-14 sm:px-6 lg:px-8 lg:py-24"
      >
        <Reveal className="mx-auto max-w-2xl text-center">
          <Kicker>Purpose &amp; values</Kicker>
          <h2
            id="values-title"
            className="mt-3 text-h2 leading-[1.2] font-semibold tracking-[-0.02em] lg:leading-[1.15]"
          >
            Guided by faith and excellence
          </h2>
        </Reveal>

        <Reveal stagger className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-3">
          <RevealItem
            variant="card"
            className="rounded-squircle border border-border-subtle bg-surface-elevated p-6 sm:p-8"
          >
            <div className="flex size-12 items-center justify-center rounded-card bg-brand-coral text-white">
              <TargetIcon aria-hidden="true" weight="duotone" className="size-6" />
            </div>
            <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.01em] text-ink-primary">
              Our Mission
            </h3>
            <p className="mt-3 leading-relaxed text-ink-muted">
              To provide quality care and an educational environment to pre-schoolers and young
              people that will influence them positively for an entire lifetime.
            </p>
          </RevealItem>

          <RevealItem
            variant="card"
            className="rounded-squircle border border-border-subtle bg-surface-elevated p-6 sm:p-8"
          >
            <div className="flex size-12 items-center justify-center rounded-card bg-accent-marigold text-ink-primary">
              <EyeIcon aria-hidden="true" weight="duotone" className="size-6" />
            </div>
            <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.01em] text-ink-primary">
              Our Vision
            </h3>
            <p className="mt-3 leading-relaxed text-ink-muted">
              That every child will experience total development through early childhood and basic
              level education in line with Christ-centred values and current best industry practice.
            </p>
          </RevealItem>

          <RevealItem
            variant="card"
            className="rounded-squircle border border-border-subtle bg-surface-elevated p-6 sm:p-8"
          >
            <div className="flex size-12 items-center justify-center rounded-card bg-accent-emerald text-white">
              <HandHeartIcon aria-hidden="true" weight="duotone" className="size-6" />
            </div>
            <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.01em] text-ink-primary">
              Our Core Values (4Cs)
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-muted">
              {coreValues.map((value) => (
                <li key={value} className="flex items-start gap-2.5">
                  <CheckCircleIcon
                    aria-hidden="true"
                    weight="fill"
                    className="mt-0.5 size-4 shrink-0 text-accent-emerald"
                  />
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </RevealItem>
        </Reveal>
      </section>

      {/* Approach, History & Campus/Faculty */}
      <section aria-labelledby="story-title" className="bg-surface-sand">
        <div className="mx-auto w-full max-w-(--container-max) px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
          <Reveal className="max-w-2xl">
            <Kicker>Our story</Kicker>
            <h2
              id="story-title"
              className="mt-3 text-h2 leading-[1.2] font-semibold tracking-[-0.02em] lg:leading-[1.15]"
            >
              How we teach and grow together
            </h2>
          </Reveal>

          <Reveal stagger className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-3">
            {storyHighlights.map((item) => (
              <RevealItem
                key={item.title}
                variant="card"
                lift
                className={cn(
                  "flex flex-col justify-between gap-6 rounded-card p-6 sm:p-7",
                  item.surface,
                )}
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
        </div>
      </section>

      <section
        aria-labelledby="facilities-title"
        className="mx-auto w-full max-w-(--container-max) px-4 pt-14 sm:px-6 lg:px-8 lg:pt-24"
      >
        <Reveal className="mx-auto max-w-2xl text-center">
          <Kicker>Facilities</Kicker>
          <h2
            id="facilities-title"
            className="mt-3 text-h2 leading-[1.2] font-semibold tracking-[-0.02em] lg:leading-[1.15]"
          >
            Everything a school day needs
          </h2>
        </Reveal>

        <Reveal stagger className="mt-10 grid grid-cols-2 gap-4 lg:mt-14 lg:grid-cols-4 lg:gap-6">
          {facilities.map((facility) => (
            <RevealItem
              key={facility.label}
              variant="card"
              lift
              className={cn("flex flex-col items-start gap-6 rounded-card p-5 sm:p-6", facility.color)}
            >
              <facility.icon aria-hidden="true" weight="duotone" className="size-10" />
              <p className="font-display text-xl leading-tight font-semibold">
                {facility.label}
              </p>
            </RevealItem>
          ))}
        </Reveal>
      </section>

      <Team />
      <AdmissionsCta />
    </>
  );
}
