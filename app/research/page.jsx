import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import {
  researchAgenda,
  publicationTypes,
  journals,
  researchCentres,
  outputs,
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
  title: "Research",
  description:
    "The EISL think tank — publications, peer-reviewed journals, policy briefs, working papers, and dedicated research centres.",
};

const jumpLinks = [
  { label: "Think Tank", href: "#think-tank" },
  { label: "Publications", href: "#publications" },
  { label: "Journals", href: "#journals" },
  { label: "Policy Briefs", href: "#policy-briefs" },
  { label: "Working Papers", href: "#working-papers" },
  { label: "Centres", href: "#centres" },
];

export default function ResearchPage() {
  return (
    <>
      <PageHero
        eyebrow="Research"
        title="Strategic insight for a complex world."
        lead="Research written to be used. The institute publishes for the people who actually hold the decision — and states plainly what each option costs."
        image="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2560&auto=format&fit=crop"
        imageAlt="Research and analysis in progress"
        jumpLinks={jumpLinks}
      />

      {/* Think Tank */}
      <Section id="think-tank">
        <SectionHeading
          eyebrow="Think Tank"
          title="Four questions we keep returning to."
          lead="The institute's research agenda is deliberately narrow. These are the problems where better judgment changes outcomes most."
        />
        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {researchAgenda.map((theme, index) => (
            <Reveal key={theme.title} delay={index * 0.08} className="h-full">
              <NumberedCard
                index={index + 1}
                title={theme.title}
                description={theme.description}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Publications */}
      <Section id="publications" alt>
        <SectionHeading
          eyebrow="Publications"
          title="Books, reports, and research output."
          lead="Long-form scholarship where the argument needs the room, and structured case work where practitioners need the pattern."
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {publicationTypes.map((type, index) => (
            <Reveal key={type.name} delay={index * 0.08} className="h-full">
              <div className="bg-background border-border flex h-full flex-col border p-8 md:p-10">
                <h3 className="text-lg font-bold tracking-tight text-balance uppercase">
                  {type.name}
                </h3>
                <p className="text-muted-foreground mt-4 leading-relaxed">
                  {type.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Journals */}
      <Section id="journals">
        <SectionHeading
          eyebrow="Journals"
          title="Peer-reviewed scholarship."
          lead="The institute's journals hold the standard: blind review, declared methodology, and findings that survive scrutiny before they carry the institute's name."
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {journals.map((journal, index) => (
            <Reveal key={journal.name} delay={index * 0.08} className="h-full">
              <div className="border-border hover:border-primary flex h-full flex-col border-t-2 pt-6 transition-colors">
                <span className="text-muted-foreground font-mono text-[11px] tracking-wider uppercase">
                  {journal.cadence}
                </span>
                <h3 className="mt-4 text-xl font-bold tracking-tight text-balance uppercase sm:text-2xl">
                  {journal.name}
                </h3>
                <p className="text-muted-foreground mt-4 leading-relaxed">
                  {journal.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Policy Briefs + Working Papers */}
      <Section alt className="py-0 md:py-0">
        <div className="grid gap-px lg:grid-cols-2">
          {outputs.map((output, index) => (
            <Reveal
              key={output.kind}
              delay={index * 0.1}
              className="h-full"
            >
              <div
                id={output.href.replace("#", "")}
                className="scroll-mt-28 flex h-full flex-col py-16 md:py-24 lg:pr-12"
              >
                <p className="text-primary text-xs font-bold tracking-[0.28em] uppercase">
                  {output.lead}
                </p>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-balance uppercase sm:text-4xl">
                  {output.kind}
                </h2>
                <p className="text-muted-foreground mt-6 text-lg leading-relaxed">
                  {output.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Research Centres */}
      <Section id="centres">
        <SectionHeading
          eyebrow="Research Centres"
          title="Dedicated centres of inquiry."
          lead="Each centre holds a standing programme of work, its own affiliates, and a remit that outlasts any single project."
        />
        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2">
          {researchCentres.map((centre, index) => (
            <Reveal key={centre.name} delay={index * 0.08} className="h-full">
              <NumberedCard
                index={index + 1}
                title={centre.name}
                description={centre.description}
              />
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <Link
            href="/innovation-lab"
            className="group text-primary mt-12 inline-flex items-center gap-2 text-xs font-bold tracking-[0.28em] uppercase"
          >
            See the Innovation Lab
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>
      </Section>

      <CTABand
        title="Work with our researchers."
        lead="The institute collaborates with governments, universities, and organisations on commissioned research, joint centres, and long-term partnerships."
        primary={{ label: "Partner with EISL", href: "/partnerships" }}
        secondary={{ label: "Contact the Institute", href: "/contact" }}
      />
    </>
  );
}
