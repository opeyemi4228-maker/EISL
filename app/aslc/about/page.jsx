import { about, home } from "@/data/aslc";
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
  title: "About",
  description: about.intro.blocks[0].text,
};

export default function AslcAboutPage() {
  const [lead, ...introduction] = about.intro.blocks;

  return (
    <>
      <AslcHero
        eyebrow="About ASLC"
        title={about.intro.title}
        lead={lead.text}
        imageId="1541339907198-e08756dedf3f"
        imageAlt="University building"
      />

      <Section>
        <div className="max-w-3xl">
          <Blocks blocks={introduction} />
        </div>
      </Section>

      <Split
        id="philosophy"
        alt
        eyebrow="Our institutional philosophy: The emancipation of the mind"
        title={about.philosophy.title}
        blocks={about.philosophy.blocks}
      />

      <Section id="values">
        <Heading title="Our institutional values" />
        <CardGrid items={about.values} columns={2} />
      </Section>

      <Split
        id="independence"
        alt
        title={about.independence.title}
        blocks={about.independence.blocks}
      />

      <CallToAction
        title={home.vision.title}
        blocks={home.vision.blocks}
        actions={[
          { label: "Our architecture", href: "/aslc/architecture" },
          { label: "Governance & ethics", href: "/aslc/governance" },
        ]}
      />
    </>
  );
}
