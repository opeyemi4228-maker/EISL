import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { site } from "@/data/site";
import {
  identity,
  story,
  philosophy,
  governance,
  offices,
  facultyModel,
  regions,
} from "@/data/pages";
import PageHero from "@/components/shared/PageHero";
import Reveal from "@/components/shared/Reveal";
import {
  Section,
  SectionHeading,
  NumberedCard,
  CTABand,
} from "@/components/shared/Section";

export const metadata = {
  title: "About",
  description:
    "The Ekkolaptikos Institute of Strategic Leadership — our identity, philosophy, governance, faculty, and global network.",
};

const jumpLinks = [
  { label: "Identity", href: "#identity" },
  { label: "Our Story", href: "#our-story" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Vision & Mission", href: "#vision-mission" },
  { label: "Governance", href: "#governance" },
  { label: "Leadership", href: "#leadership" },
  { label: "Faculty", href: "#faculty" },
  { label: "Global Network", href: "#global-network" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the Institute"
        title="Leaders hatched, not born."
        lead={site.vision}
        image="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2560&auto=format&fit=crop"
        imageAlt="Institutional architecture at dusk"
        jumpLinks={jumpLinks}
      />

      {/* Identity */}
      <Section id="identity">
        <SectionHeading
          eyebrow="Identity"
          title="What EISL is."
          lead="Four institutions operating as one ecosystem, built around a single discipline: the formation of leaders who can act well before the future arrives."
        />
        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {identity.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08} className="h-full">
              <NumberedCard
                index={index + 1}
                title={item.title}
                description={item.description}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Our Story */}
      <Section id="our-story" alt>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-20">
          <SectionHeading
            eyebrow="Our Story"
            title="The journey behind the institute."
          />
          <div>
            {story.map((chapter, index) => (
              <Reveal key={chapter.phase} delay={index * 0.08}>
                <div className="border-border flex gap-6 border-t py-8 first:border-t-0 first:pt-0 sm:gap-10">
                  <span className="text-muted-foreground shrink-0 font-mono text-xs">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold tracking-[0.2em] uppercase">
                      {chapter.phase}
                    </h3>
                    <p className="text-muted-foreground mt-3 leading-relaxed">
                      {chapter.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Philosophy */}
      <Section id="philosophy">
        <Reveal>
          <p className="text-primary text-xs font-bold tracking-[0.28em] uppercase">
            Philosophy
          </p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight uppercase sm:text-5xl md:text-6xl">
            {philosophy.term}
          </h2>
          <p className="text-muted-foreground mt-4 font-mono text-sm">
            {philosophy.gloss}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2">
          {philosophy.principles.map((principle, index) => (
            <Reveal key={principle.title} delay={index * 0.08} className="h-full">
              <NumberedCard
                index={index + 1}
                title={principle.title}
                description={principle.description}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Vision & Mission */}
      <Section id="vision-mission" alt>
        <SectionHeading
          eyebrow="Vision & Mission"
          title="Where we are headed, and why."
          align="center"
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {[
            { label: "Vision", body: site.vision },
            { label: "Mission", body: site.mission },
          ].map((item, index) => (
            <Reveal key={item.label} delay={index * 0.1}>
              <div className="bg-background border-border h-full border p-8 md:p-12">
                <p className="text-primary text-xs font-bold tracking-[0.28em] uppercase">
                  {item.label}
                </p>
                <p className="mt-6 text-xl leading-relaxed font-medium text-balance sm:text-2xl">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Governance */}
      <Section id="governance">
        <SectionHeading
          eyebrow="Governance"
          title="How the institute is stewarded."
          lead="Independent bodies hold the institute's mission, academic standards, and research integrity — deliberately separated so no single office can quietly redefine the others."
        />
        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2">
          {governance.map((body, index) => (
            <Reveal key={body.body} delay={index * 0.08} className="h-full">
              <NumberedCard
                index={index + 1}
                title={body.body}
                description={body.remit}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Leadership */}
      <Section id="leadership" alt>
        <SectionHeading
          eyebrow="Leadership"
          title="The offices guiding EISL."
          lead="Executive responsibility is distributed across four offices, each accountable to the governing bodies above."
        />
        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {offices.map((office, index) => (
            <Reveal key={office.role} delay={index * 0.08} className="h-full">
              <NumberedCard
                index={index + 1}
                title={office.role}
                description={office.remit}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Faculty */}
      <Section id="faculty">
        <SectionHeading
          eyebrow="Faculty"
          title="Scholars and practitioners who teach here."
          lead="Appointments are made at the meeting point of rigour and consequence — the institute does not separate those who study leadership from those who have exercised it."
          link={{ label: "Academic Programmes", href: "/academics" }}
        />
        <div className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-3">
          {facultyModel.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08} className="h-full">
              <NumberedCard
                index={index + 1}
                title={item.title}
                description={item.description}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Global Network */}
      <Section id="global-network" alt>
        <SectionHeading
          eyebrow="Global Network"
          title="Our partners and presence worldwide."
          lead="Leadership is never taught as though one context were universal. The institute's work is distributed across regions, each with its own emphasis."
        />
        <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {regions.map((region, index) => (
            <Reveal key={region.name} delay={index * 0.06} className="h-full">
              <div className="border-border flex h-full flex-col border-t-2 pt-6">
                <h3 className="text-sm font-bold tracking-[0.2em] uppercase">
                  {region.name}
                </h3>
                <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                  {region.focus}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <Link
            href="/partnerships"
            className="group text-primary mt-12 inline-flex items-center gap-2 text-xs font-bold tracking-[0.28em] uppercase"
          >
            Partner with EISL
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>
      </Section>

      <CTABand
        title="Begin your formation."
        lead={site.signature}
        primary={{ label: "Apply Now", href: "/admissions" }}
        secondary={{ label: "Explore Academics", href: "/academics" }}
      />
    </>
  );
}
