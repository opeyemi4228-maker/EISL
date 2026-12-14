import { partnerships } from "@/data/aslc";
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
  title: "Partnerships",
  description: partnerships.blocks[2].text,
};

export default function AslcPartnershipsPage() {
  const [lead, ...introduction] = partnerships.blocks;

  return (
    <>
      <AslcHero
        eyebrow="Partnerships"
        title={partnerships.title}
        lead={lead.text}
        imageId="1517048676732-d65bc937f952"
        imageAlt="People in conversation across a wooden table"
      />

      <Section>
        <div className="max-w-3xl">
          <Blocks blocks={introduction} />
        </div>
      </Section>

      <Section alt id="partners">
        <Heading title="Our prospective institutional partners" />
        <CardGrid items={partnerships.partners} />
      </Section>

      <Split
        id="areas"
        title={partnerships.areas.title}
        blocks={partnerships.areas.blocks}
      />

      <Split
        id="principles"
        alt
        title={partnerships.principles.title}
        blocks={partnerships.principles.blocks}
      />

      <CallToAction
        title="Become an institutional partner."
        actions={[
          { label: "Start a conversation", href: "/aslc/contact#enquiries" },
          { label: "Governance & ethics", href: "/aslc/governance" },
        ]}
      />
    </>
  );
}
