import { home, identity } from "@/data/aslc";
import {
  AslcHero,
  Blocks,
  CallToAction,
  CardGrid,
  Heading,
  Split,
  TextLink,
} from "@/components/aslc/Blocks";
import Reveal from "@/components/shared/Reveal";
import { Section } from "@/components/shared/Section";

export const metadata = {
  title: { absolute: `${identity.name} (${identity.shortName}) | EISL` },
  description: home.hero.paragraphs[1],
};

const platformHrefs = [
  "/aslc/architecture#council",
  "/aslc/academy",
  "/aslc/architecture#ambassador-program",
  "/aslc/architecture#mentoring-program",
  "/aslc/architecture#award",
  "/aslc/architecture#magazine",
  "/aslc/summit",
];

export default function AslcHomePage() {
  const [lead, ...introduction] = home.hero.paragraphs;

  return (
    <>
      <AslcHero
        eyebrow={identity.name}
        title={home.hero.title}
        lead={lead}
        imageId="1573164574572-cb89e39749b4"
        imageAlt="Young professionals in discussion around a long meeting table"
        actions={[
          { label: "Explore the Council", href: "/aslc/about" },
          { label: "Become Part of ASLC", href: "/aslc/membership" },
        ]}
      />

      <Split
        title={identity.doctrine}
        blocks={introduction.map((text) => ({ type: "p", text }))}
      />

      <Split
        alt
        eyebrow="The problem we exist to address"
        title={home.problem.title}
        blocks={home.problem.blocks}
      />

      <Split
        eyebrow="Who we are"
        title={home.who.title}
        blocks={home.who.blocks}
      >
        <TextLink label="Learn more about ASLC" href="/aslc/about" />
      </Split>

      <Section alt id="vision-mission">
        <div className="grid gap-8 lg:grid-cols-2">
          {[
            { label: "Our vision", ...home.vision },
            { label: "Our mission", ...home.mission },
          ].map((item, index) => (
            <Reveal key={item.label} delay={index * 0.1}>
              <div className="bg-background h-full border p-8 md:p-12">
                <h2 className="text-primary text-xs font-bold tracking-[0.28em] uppercase">
                  {item.label}
                </h2>
                <p className="mt-6 mb-6 text-xl leading-snug font-bold text-balance sm:text-2xl">
                  {item.title}
                </p>
                <Blocks blocks={item.blocks} />
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="doctrine">
        <Heading
          eyebrow="Our doctrine"
          title={home.doctrine.title}
          lead={home.doctrine.lead}
        />
        <CardGrid items={home.doctrine.items} />
      </Section>

      <Split
        alt
        eyebrow="What makes ASLC different?"
        title={home.difference.title}
        blocks={home.difference.blocks}
      />

      <Section id="competencies">
        <Heading
          eyebrow="The six competencies"
          title={home.competencies.title}
          lead={home.competencies.lead}
        />
        <CardGrid items={home.competencies.items} />
        <p className="text-muted-foreground mt-14 max-w-3xl text-lg leading-relaxed">
          {home.competencies.closing}
        </p>
      </Section>

      <Section alt id="ecosystem">
        <Heading
          eyebrow="The ASLC ecosystem"
          title={home.ecosystem.title}
          lead={home.ecosystem.lead}
        />
        <CardGrid items={home.ecosystem.items} hrefs={platformHrefs} />
      </Section>

      <Section id="ambition">
        <Heading
          eyebrow="Our continental ambition"
          title={home.ambition.title}
          lead={home.ambition.lead}
        />
        <CardGrid items={home.ambition.items} columns={2} />
        <div className="mt-14 max-w-3xl">
          <Blocks
            blocks={home.ambition.closing.map((text) => ({ type: "p", text }))}
          />
          <TextLink label="Our continental structure" href="/aslc/structure" />
        </div>
      </Section>

      <CallToAction
        {...home.cta}
        actions={[
          { label: "Explore membership", href: "/aslc/membership" },
          { label: "Partner with ASLC", href: "/aslc/partnerships" },
          { label: "Engage the Academy", href: "/aslc/academy" },
        ]}
      />
    </>
  );
}
