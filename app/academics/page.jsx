import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

import {
  schools,
  courses,
  diplomas,
  executive,
  certificates,
  pathways,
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
  title: "Academics",
  description:
    "Schools, courses, diplomas, executive education, professional certificates, and lifelong learning pathways at EISL.",
};

const jumpLinks = [
  { label: "Schools", href: "#schools" },
  { label: "Courses", href: "#courses" },
  { label: "Diplomas", href: "#diplomas" },
  { label: "Executive Education", href: "#executive-education" },
  { label: "Certificates", href: "#certificates" },
  { label: "Pathways", href: "#pathways" },
];

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="Formation, not just instruction."
        lead="Six schools, one discipline. Every programme is built backwards from a single question: what will this leader need to judge well when the evidence is incomplete and the decision cannot wait?"
        image="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2560&auto=format&fit=crop"
        imageAlt="Lecture in progress at the institute"
        jumpLinks={jumpLinks}
      />

      {/* Schools */}
      <Section id="schools">
        <SectionHeading
          eyebrow="Schools"
          title="Specialised schools of strategic leadership."
          lead="Each school owns a domain of practice. Together they form the institute's academic architecture — taught in conversation with one another rather than in isolation."
        />
        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {schools.map((school, index) => (
            <Reveal key={school.name} delay={index * 0.07} className="h-full">
              <NumberedCard
                index={index + 1}
                title={school.name}
                description={school.description}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Courses */}
      <Section id="courses" alt>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-20">
          <SectionHeading
            eyebrow="Courses"
            title="Structured courses across disciplines."
            lead="Short, focused, and open to anyone with a serious interest — the least expensive way to find out whether this discipline is yours."
          />
          <div>
            {courses.map((course, index) => (
              <Reveal key={course.name} delay={index * 0.05}>
                <div className="border-border group flex items-baseline justify-between gap-6 border-t py-6 first:border-t-0">
                  <h3 className="text-base font-medium">{course.name}</h3>
                  <span className="text-muted-foreground shrink-0 font-mono text-[11px] tracking-wider uppercase">
                    {course.mode}
                  </span>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <Link
                href="/admissions"
                className="group text-primary mt-10 inline-flex items-center gap-2 text-xs font-bold tracking-[0.28em] uppercase"
              >
                Enrol in a Course
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Diplomas */}
      <Section id="diplomas">
        <SectionHeading
          eyebrow="Diplomas"
          title="Accredited diploma programmes."
          lead="The institute's substantial qualifications — a full arc from foresight and analysis through judgment, decision, and institutional execution."
        />
        <div className="mt-14 grid gap-x-8 gap-y-12 lg:grid-cols-3">
          {diplomas.map((diploma, index) => (
            <Reveal key={diploma.name} delay={index * 0.08} className="h-full">
              <NumberedCard
                index={index + 1}
                title={diploma.name}
                description={diploma.description}
                meta={diploma.duration}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Executive Education */}
      <Section id="executive-education" alt>
        <SectionHeading
          eyebrow="Executive Education"
          title="Programmes for senior executives."
          lead="Concentrated, residential, and built for people who cannot leave their post for a year — formation delivered in the time a senior leader can actually give."
        />
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {executive.map((programme, index) => (
            <Reveal key={programme.name} delay={index * 0.08} className="h-full">
              <div className="bg-background border-border flex h-full flex-col border p-8 md:p-10">
                <span className="text-muted-foreground font-mono text-[11px] tracking-wider uppercase">
                  {programme.format}
                </span>
                <h3 className="mt-4 text-xl font-bold tracking-tight text-balance uppercase sm:text-2xl">
                  {programme.name}
                </h3>
                <p className="text-muted-foreground mt-4 leading-relaxed">
                  {programme.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Certificates */}
      <Section id="certificates">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-20">
          <SectionHeading
            eyebrow="Professional Certificates"
            title="Certification tracks."
            lead="Credentialled, transferable capability — assessed against practice rather than recall."
            link={{ label: "How to Apply", href: "/admissions" }}
          />
          <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {certificates.map((certificate, index) => (
              <Reveal key={certificate} delay={index * 0.05}>
                <div className="flex items-start gap-3.5">
                  <Check className="text-primary mt-0.5 size-4 shrink-0" strokeWidth={3} />
                  <span className="text-[15px] leading-relaxed">{certificate}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Pathways */}
      <Section id="pathways" alt>
        <SectionHeading
          eyebrow="Learning Pathways"
          title="Lifelong learning journeys."
          lead="Most people arrive at one stage and stay for the next three. The pathway is designed so each stage earns the one that follows."
          align="center"
        />
        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {pathways.map((pathway, index) => (
            <Reveal key={pathway.stage} delay={index * 0.08} className="h-full">
              <NumberedCard
                index={index + 1}
                title={pathway.stage}
                description={pathway.description}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      <CTABand
        title="Find your programme."
        lead="Whether you are starting with a single course or commissioning a programme for your institution, admissions will point you to the right entry."
        primary={{ label: "Apply Now", href: "/admissions" }}
        secondary={{ label: "Talk to Us", href: "/contact" }}
      />
    </>
  );
}
