import { governance } from "@/data/aslc";
import {
  AslcHero,
  Blocks,
  CardGrid,
  Heading,
  Split,
} from "@/components/aslc/Blocks";
import { Section } from "@/components/shared/Section";

export const metadata = {
  title: "Governance, Ethics & Accountability",
  description: governance.blocks[0].text,
};

export default function AslcGovernancePage() {
  const [lead, ...introduction] = governance.blocks;

  return (
    <>
      <AslcHero
        eyebrow="Governance, Ethics & Institutional Accountability"
        title={governance.title}
        lead={lead.text}
        imageId="1589829545856-d10d557cf95f"
        imageAlt="Statue of Justice holding scales"
      />

      <Section>
        <div className="max-w-3xl">
          <Blocks blocks={introduction} />
        </div>
        <div className="mt-16">
          <Heading title="Our governance commitments" />
          <CardGrid items={governance.commitments} />
        </div>
      </Section>

      <Split
        id="ethics"
        alt
        title={governance.ethics.title}
        blocks={governance.ethics.blocks}
      />
    </>
  );
}
