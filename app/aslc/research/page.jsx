import { research } from "@/data/aslc";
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
  title: "Research & Publications",
  description: research.blocks[0].text,
};

export default function AslcResearchPage() {
  const [lead, ...introduction] = research.blocks;

  return (
    <>
      <AslcHero
        eyebrow="Research & Publications"
        title={research.title}
        lead={lead.text}
        imageId="1481627834876-b7833e8f5570"
        imageAlt="Library shelves under hanging lights"
      />

      <Section>
        <div className="max-w-3xl">
          <Blocks blocks={introduction} />
        </div>
      </Section>

      <Split
        id="interests"
        alt
        title={research.interests.title}
        blocks={research.interests.blocks}
      />

      <Section id="products">
        <Heading title="Our knowledge products" />
        <CardGrid items={research.products} />
      </Section>

      <Split
        id="standards"
        alt
        title={research.standards.title}
        blocks={research.standards.blocks}
      />

      <CallToAction
        title="Contribute to ASLC's intellectual work."
        actions={[
          { label: "Research enquiries", href: "/aslc/contact#enquiries" },
          { label: "About the Magazine", href: "/aslc/architecture#magazine" },
        ]}
      />
    </>
  );
}
