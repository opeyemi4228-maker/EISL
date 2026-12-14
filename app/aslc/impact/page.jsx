import { impact } from "@/data/aslc";
import { AslcHero, Blocks, CardGrid } from "@/components/aslc/Blocks";
import { Section } from "@/components/shared/Section";

export const metadata = {
  title: "Our Impact",
  description: impact.blocks[1].text,
};

export default function AslcImpactPage() {
  const [lead, ...introduction] = impact.blocks;

  return (
    <>
      <AslcHero
        eyebrow="What success means to us"
        title={impact.title}
        lead={lead.text}
        imageId="1454165804606-c3d57bc86b40"
        imageAlt="Review of written work and figures at a desk"
      />

      <Section>
        <div className="max-w-3xl">
          <Blocks blocks={introduction} />
        </div>
        <CardGrid items={impact.dimensions} />
      </Section>

      <Section alt>
        <div className="max-w-3xl">
          <Blocks blocks={impact.closing} />
        </div>
      </Section>
    </>
  );
}
