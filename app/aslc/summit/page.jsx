import { summit } from "@/data/aslc";
import {
  AslcHero,
  Blocks,
  CallToAction,
  Split,
} from "@/components/aslc/Blocks";
import { Section } from "@/components/shared/Section";

export const metadata = {
  title: "African Student Leadership Summit",
  description: summit.blocks[0].text,
};

export default function AslcSummitPage() {
  const [lead, ...introduction] = summit.blocks;

  return (
    <>
      <AslcHero
        eyebrow="African Student Leadership Summit"
        title={summit.title}
        lead={lead.text}
        imageId="1540575467063-178a50c2df87"
        imageAlt="Audience seated in a darkened conference hall"
      />

      <Section>
        <div className="max-w-3xl">
          <Blocks blocks={introduction} />
        </div>
      </Section>

      <Split
        id="components"
        alt
        title={summit.different.title}
        blocks={[
          ...summit.different.blocks,
          { type: "steps", items: summit.components },
        ]}
      />

      <Split id="participants" title={summit.who.title} blocks={summit.who.blocks} />

      <Split
        id="contribution"
        alt
        title={summit.contribution.title}
        blocks={summit.contribution.blocks}
      />

      {/* PLACEHOLDER: add the edition, host, venue, dates and registration
          here once approved. Do not publish proposed details as confirmed. */}
      <CallToAction
        title="Participate in the next African Student Leadership Summit."
        actions={[
          { label: "Summit enquiries", href: "/aslc/contact#enquiries" },
          { label: "Partner with ASLC", href: "/aslc/partnerships" },
        ]}
      />
    </>
  );
}
