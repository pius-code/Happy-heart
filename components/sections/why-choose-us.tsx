import {
  ChalkboardTeacherIcon,
  HeartIcon,
  TreeIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/ssr";

import { Reveal, RevealItem } from "@/components/shared/reveal";
import Kicker from "@/components/shared/kicker";
import { cn } from "@/lib/utils";

const pillars = [
  {
    title: "Qualified Teachers",
    description:
      "Dedicated teachers and care assistants who nurture each child's curiosity and confidence every day.",
    icon: ChalkboardTeacherIcon,
    surface: "bg-accent-tangerine text-ink-primary",
    iconColor: "text-ink-primary",
  },
  {
    title: "A Conducive Atmosphere",
    description:
      "Small class sizes ensure that each child's learning is fully supported by teachers and care assistants.",
    icon: UsersThreeIcon,
    surface: "bg-accent-marigold text-ink-primary",
    iconColor: "text-ink-primary",
  },
  {
    title: "Moral Education",
    description: "Our pupils receive consistent guidance to support their good behaviour.",
    icon: HeartIcon,
    surface: "bg-accent-emerald text-white",
    iconColor: "text-white",
  },
  {
    title: "A Cheerful Playground",
    description:
      "All work and no play makes Jack a dull boy — our well-equipped playground supports recreation and physical fitness for every child.",
    icon: TreeIcon,
    surface: "bg-brand-navy text-white",
    iconColor: "text-accent-marigold",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-choose-us-title"
      className="mx-auto w-full max-w-(--container-max) px-4 pb-14 sm:px-6 lg:px-8 lg:pb-24"
    >
      <Reveal className="mx-auto max-w-2xl text-center">
        <Kicker>Why choose us</Kicker>
        <h2
          id="why-choose-us-title"
          className="mt-3 text-h2 leading-[1.2] font-semibold tracking-[-0.02em] lg:leading-[1.15]"
        >
          A place where every child thrives
        </h2>
      </Reveal>

      <Reveal stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-6">
        {pillars.map((pillar) => (
          <RevealItem
            key={pillar.title}
            variant="card"
            lift
            className={cn(
              "flex h-full flex-col justify-between gap-6 rounded-card p-6 sm:p-7",
              pillar.surface,
            )}
          >
            <pillar.icon
              aria-hidden="true"
              weight="duotone"
              className={cn("size-10 shrink-0", pillar.iconColor)}
            />
            <div>
              <h3 className="font-display text-xl leading-tight font-semibold tracking-[-0.01em]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed opacity-90">{pillar.description}</p>
            </div>
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}
