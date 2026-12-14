import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { site } from "@/data/site";
import {
  admissionSteps,
  requirements,
  intakes,
  funding,
  faqs,
} from "@/data/pages";
import PageHero from "@/components/shared/PageHero";
import Reveal from "@/components/shared/Reveal";
import {
  Section,
  SectionHeading,
  NumberedCard,
  CTABand,
} from "@/components/shared/Section";
import Faqs from "@/components/shared/Faqs";

export const metadata = {
  title: "Admissions",
  description:
    "How to apply to EISL — programme entry requirements, the application process, intake cycles, scholarships, and frequently asked questions.",
};

const jumpLinks = [
  { label: "How to Apply", href: "#how-to-apply" },
  { label: "Requirements", href: "#requirements" },
  { label: "Intakes", href: "#intakes" },
  { label: "Fees & Funding", href: "#funding" },
  { label: "FAQ", href: "#faq" },
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Admissions"
        title="Begin your journey with EISL."
        lead="Admission is assessed on evidence of capability and seriousness of intent — not credentials alone. Tell us what you carry now and what you intend to change."
        image="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2560&auto=format&fit=crop"
        imageAlt="Prospective students in conversation"
        jumpLinks={jumpLinks}
      />

      {/* How to Apply */}
      <Section id="how-to-apply">
        <SectionHeading
          eyebrow="How to Apply"
          title="Four steps."
          lead="The process is deliberately short. What takes time is the conversation, not the paperwork."
        />
        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {admissionSteps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.08} className="h-full">
              <NumberedCard
                index={index + 1}
                title={step.title}
                description={step.description}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Requirements */}
      <Section id="requirements" alt>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-20">
          <SectionHeading
            eyebrow="Entry Requirements"
            title="What each track asks of you."
            lead="Substantial leadership responsibility can stand in place of a formal qualification. If you are unsure which track fits, ask us."
          />
          <div>
            {requirements.map((requirement, index) => (
              <Reveal key={requirement.track} delay={index * 0.07}>
                <div className="border-border grid gap-3 border-t py-7 first:border-t-0 first:pt-0 sm:grid-cols-[minmax(0,14rem)_1fr] sm:gap-8">
                  <h3 className="text-sm font-bold tracking-[0.2em] uppercase">
                    {requirement.track}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {requirement.criteria}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Intakes */}
      <Section id="intakes">
        <SectionHeading
          eyebrow="Intake Cycles"
          title="When cohorts begin."
          lead="Applications are reviewed on a rolling basis. Early applications are assessed first, and popular cohorts close once full."
          align="center"
        />
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {intakes.map((intake, index) => (
            <Reveal key={intake.term} delay={index * 0.1} className="h-full">
              <div className="border-border flex h-full flex-col items-center border p-8 text-center md:p-10">
                <span className="text-muted-foreground font-mono text-xs">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-xl font-bold tracking-tight uppercase">
                  {intake.term}
                </h3>
                <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                  {intake.window}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Fees & Funding */}
      <Section id="funding" alt>
        <SectionHeading
          eyebrow="Fees & Funding"
          title="Support that protects the cohort."
          lead="Every cohort is deliberately global and deliberately mixed. Funding exists so that composition is never decided by ability to pay alone."
        />
        <div className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-3">
          {funding.map((option, index) => (
            <Reveal key={option.name} delay={index * 0.08} className="h-full">
              <NumberedCard
                index={index + 1}
                title={option.name}
                description={option.description}
              />
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <p className="text-muted-foreground mt-12 max-w-2xl text-sm leading-relaxed">
            Programme fees vary by track and delivery format. For a current fee
            schedule and eligibility details,{" "}
            <Link
              href="/contact"
              className="text-primary font-medium underline-offset-4 hover:underline"
            >
              contact the admissions office
            </Link>
            .
          </p>
        </Reveal>
      </Section>

      {/* FAQ */}
      <Section id="faq">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-20">
          <SectionHeading
            eyebrow="Questions"
            title="Frequently asked."
            link={{ label: "Ask the Institute", href: "/contact" }}
          />
          <Faqs items={faqs} />
        </div>
      </Section>

      <CTABand
        title="Apply to EISL."
        lead={site.signature}
        primary={{ label: "Start an Application", href: "/contact" }}
        secondary={{ label: "Browse Programmes", href: "/academics" }}
      />
    </>
  );
}
