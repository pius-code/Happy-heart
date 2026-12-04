"use client";

import { ArrowLeftIcon, ArrowRightIcon, CheckCircleIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import { easeSmooth } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface CurriculumStage {
  id: string;
  group: "Pre-School" | "Basic School";
  title: string;
  ages: string;
  summary: string;
  note?: string;
  focusLabel: string;
  items: string[];
  badgeClass: string;
}

const curriculumStages: CurriculumStage[] = [
  {
    id: "creche",
    group: "Pre-School",
    title: "Crèche",
    ages: "Walking – 2 years",
    summary:
      "A gentle, nurturing introduction to school life for toddlers who have started walking.",
    note: "Children must have started walking to be admitted; we are currently unable to cater for the crawling stage.",
    focusLabel: "Developmental areas",
    items: [
      "Physical Health Development",
      "Emotional and Social Development",
      "Cognitive and Language Development",
      "Music, Art and Creativity",
    ],
    badgeClass: "bg-accent-tangerine text-ink-primary",
  },
  {
    id: "nursery",
    group: "Pre-School",
    title: "Nursery",
    ages: "2 – 4 years · Nursery 1 & 2",
    summary:
      "A two-year programme building early curiosity, language, social confidence, and foundational literacy and numeracy.",
    focusLabel: "Developmental areas",
    items: [
      "Emotional and Social Development",
      "Cognitive and Language Development",
      "Music, Art, and Creativity",
      "Letters and Numbers",
      "The Natural Environment",
    ],
    badgeClass: "bg-accent-tangerine text-ink-primary",
  },
  {
    id: "kindergarten",
    group: "Basic School",
    title: "Kindergarten",
    ages: "4 – 5 years · KG 1 & KG 2",
    summary:
      "Part of our basic level education, preparing KG 2 pupils to transition smoothly into Primary 1 as they approach age 6.",
    focusLabel: "Developmental areas",
    items: [
      "Reading and Numbers",
      "General Science",
      "Sensorial",
      "Personal Development",
    ],
    badgeClass: "bg-accent-marigold text-ink-primary",
  },
  {
    id: "primary",
    group: "Basic School",
    title: "Primary",
    ages: "6 – 11 years · Basic 1 – 6",
    summary:
      "Builds on Kindergarten foundations while introducing ICT, French, Chinese, and Twi alongside core subjects.",
    focusLabel: "Subjects studied",
    items: [
      "Mathematics",
      "English Language",
      "Science",
      "ICT & Creative Art",
      "French",
      "Ghanaian Language (Twi)",
      "Chinese",
    ],
    badgeClass: "bg-accent-emerald text-white",
  },
  {
    id: "jhs",
    group: "Basic School",
    title: "Junior High School",
    ages: "12 – 14 years · JHS 1 – 3",
    summary:
      "Three years of focused academic preparation for the BECE and Senior High School placement across ten core subjects.",
    focusLabel: "10 academic subjects",
    items: [
      "Mathematics",
      "English Language",
      "Science",
      "Social Studies",
      "Religious & Moral Education (RME)",
      "Career Tech (BDT, Home Economics)",
      "Computing",
      "Twi",
      "French",
      "Physical Education (P.E.)",
    ],
    badgeClass: "bg-brand-navy text-white",
  },
];

const kenteChipBg = {
  backgroundColor: "#141c2b",
  backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="24" viewBox="0 0 48 24">
      <rect width="48" height="24" fill="#141821"/>
      <rect x="0" y="0" width="12" height="12" fill="#7f1d1d"/>
      <rect x="12" y="0" width="12" height="12" fill="#14532d"/>
      <rect x="24" y="0" width="12" height="12" fill="#92400e"/>
      <rect x="36" y="0" width="12" height="12" fill="#172554"/>
      <rect x="0" y="12" width="12" height="12" fill="#172554"/>
      <rect x="12" y="12" width="12" height="12" fill="#92400e"/>
      <rect x="24" y="12" width="12" height="12" fill="#141821"/>
      <rect x="36" y="12" width="12" height="12" fill="#7f1d1d"/>
      <path d="M0 12h48M12 0v24M24 0v24M36 0v24" stroke="#f5b301" stroke-opacity="0.35" stroke-width="1"/>
      <path d="M0 6h48M0 18h48M6 0v24M18 0v24M30 0v24M42 0v24" stroke="#000000" stroke-opacity="0.3" stroke-width="1"/>
    </svg>`,
  )}")`,
  backgroundSize: "48px 24px",
};

export default function CurriculumStages() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = curriculumStages[activeIndex];

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + curriculumStages.length) % curriculumStages.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % curriculumStages.length);

  return (
    <div>
      {/* Stage selector pills */}
      <div
        role="tablist"
        aria-label="School stages"
        className="flex flex-wrap gap-2.5 sm:gap-3"
      >
        {curriculumStages.map((stage, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(index)}
              style={isActive ? kenteChipBg : undefined}
              className={cn(
                "rounded-pill px-4 py-2 text-sm transition-all focus-visible:ring-2 focus-visible:ring-brand-coral focus-visible:outline-none active:scale-[0.98] sm:px-5 sm:py-2.5",
                isActive
                  ? "font-bold text-white shadow-md ring-1 ring-black/20"
                  : "border border-border-subtle bg-surface-elevated font-semibold text-ink-primary hover:bg-surface-sand",
              )}
            >
              <span className={isActive ? "drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]" : undefined}>
                {stage.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active stage card */}
      <div className="mt-6">
        <AnimatePresence mode="wait">
          <motion.article
            key={activeStage.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: easeSmooth }}
            className="overflow-hidden rounded-squircle border border-border-subtle bg-surface-elevated shadow-md"
          >
            {/* Animated Kente colour bar */}
            <motion.div
              aria-hidden="true"
              animate={{ backgroundPosition: ["0% 0%", "200% 0%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #E84A27 0%, #F5B301 20%, #1E8E5A 40%, #182638 60%, #FF7A1A 80%, #E84A27 100%)",
                backgroundSize: "200% 100%",
              }}
              className="h-2 w-full"
            />

            <div className="p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={cn(
                    "rounded-pill px-3.5 py-1 font-label text-xs font-semibold",
                    activeStage.badgeClass,
                  )}
                >
                  {activeStage.group}
                </span>
                <span className="font-label text-sm font-medium text-ink-muted">
                  {activeStage.ages}
                </span>
              </div>
              <span className="font-label text-xs font-medium text-ink-muted">
                {activeIndex + 1} of {curriculumStages.length}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em] text-ink-primary sm:text-3xl">
              {activeStage.title}
            </h3>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {activeStage.summary}
            </p>

            {activeStage.note && (
              <p className="mt-4 rounded-card border border-border-subtle bg-surface-sand px-4 py-3 text-sm text-ink-primary">
                <strong className="font-semibold">Admission note:</strong> {activeStage.note}
              </p>
            )}

            <div className="mt-7 border-t border-border-subtle pt-6">
              <p className="font-label text-xs font-semibold tracking-[0.06em] text-brand-coral-dark uppercase">
                {activeStage.focusLabel}
              </p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {activeStage.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-card bg-surface-canvas px-4 py-3 text-sm font-medium text-ink-primary"
                  >
                    <CheckCircleIcon
                      aria-hidden="true"
                      weight="fill"
                      className="mt-0.5 size-4 shrink-0 text-accent-emerald"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Step-by-step Prev / Next navigation */}
            <div className="mt-8 flex items-center justify-between border-t border-border-subtle pt-5">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex items-center gap-2 rounded-pill border border-border-subtle bg-surface-canvas px-4 py-2 text-sm font-semibold text-ink-primary transition-colors hover:bg-surface-sand"
              >
                <ArrowLeftIcon aria-hidden="true" className="size-4" />
                Previous
              </button>
              <button
                type="button"
                onClick={goNext}
                style={kenteChipBg}
                className="inline-flex items-center gap-2 rounded-pill px-5 py-2 text-sm font-bold text-white shadow-md ring-1 ring-black/20 transition-transform hover:opacity-95 active:scale-[0.98]"
              >
                <span className="drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">Next stage</span>
                <ArrowRightIcon
                  aria-hidden="true"
                  className="size-4 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
                />
              </button>
            </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}
