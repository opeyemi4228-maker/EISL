import { academy, home, platforms } from "@/data/aslc";
import {
  AslcHero,
  Blocks,
  CallToAction,
  CardGrid,
  Heading,
  Split,
} from "@/components/aslc/Blocks";
import { Section } from "@/components/shared/Section";

export const metadata = {
  title: "The Academy",
  description: academy.blocks[0].text,
};

const profile = platforms.find((platform) => platform.slug === "academy");
const levels = profile.blocks.findIndex((block) => block.type === "table");

export default function AslcAcademyPage() {
  const [lead, ...introduction] = academy.blocks;

  return (
    <>
      <AslcHero
        eyebrow="African Student Leadership Academy"
        title={academy.title}
        lead={lead.text}
        imageId="1524178232363-1fb2b075b655"
        imageAlt="Lecture in progress"
      />

      <Section>
        <div className="max-w-3xl">
          <Blocks blocks={introduction} />
        </div>
      </Section>

      <Section alt id="curriculum">
        <Heading title="What members learn" lead={academy.learn} />
        <CardGrid items={home.competencies.items} />
      </Section>

      <Split
        id="levels"
        title={profile.tagline}
        blocks={profile.blocks.slice(levels - 1)}
      />

      <Split
        id="method"
        alt
        title={academy.method.title}
        blocks={academy.method.blocks}
      />

      <Split
        id="specialization"
        title={academy.specialisms.title}
        blocks={[
          { type: "p", text: academy.specialisms.lead },
          { type: "steps", items: academy.specialisms.items },
          { type: "p", text: academy.specialisms.closing },
        ]}
      />

      <Split
        id="participants"
        alt
        title={academy.audience.title}
        blocks={academy.audience.blocks}
      />

      <CallToAction
        title="Explore Academy programmes."
        actions={[
          { label: "Explore programmes", href: "/aslc/programmes" },
          { label: "Academy enquiries", href: "/aslc/contact#enquiries" },
        ]}
      />
    </>
  );
}
