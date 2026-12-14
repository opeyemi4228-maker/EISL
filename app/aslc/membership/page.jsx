import { membership } from "@/data/aslc";
import {
  AslcHero,
  Blocks,
  CallToAction,
  Split,
} from "@/components/aslc/Blocks";
import { Section } from "@/components/shared/Section";

export const metadata = {
  title: "Membership",
  description: membership.blocks[0].text,
};

export default function AslcMembershipPage() {
  const [lead, ...introduction] = membership.blocks;

  return (
    <>
      <AslcHero
        eyebrow="Join the Council"
        title={membership.title}
        lead={lead.text}
        imageId="1523240795612-9a054b0db644"
        imageAlt="Students working together beside library shelves"
        actions={[
          { label: "Apply for Membership", href: "#apply" },
          { label: "The member journey", href: "#journey" },
        ]}
      />

      <Section>
        <div className="max-w-3xl">
          <Blocks blocks={introduction} />
        </div>
      </Section>

      <Split
        id="who"
        alt
        title={membership.who.title}
        blocks={membership.who.blocks}
      />

      <Split
        id="journey"
        title="The ASLC member journey"
        blocks={[{ type: "steps", items: membership.journey }]}
      />

      <Split
        id="authority"
        alt
        title={membership.authority.title}
        blocks={membership.authority.blocks}
      />

      <Split
        id="fair-opportunity"
        title={membership.fairness.title}
        blocks={membership.fairness.blocks}
      />

      {/* PLACEHOLDER: the application form, eligibility rules, age
          requirements, admission periods and any fees await formal approval.
          Until then, applications route to the enquiry list. */}
      <div id="apply" className="scroll-mt-36">
        <CallToAction
          {...membership.cta}
          actions={[
            { label: "Apply for Membership", href: "/aslc/contact#enquiries" },
            { label: "Explore the Academy", href: "/aslc/academy" },
            {
              label: "Become an ASLC Ambassador",
              href: "/aslc/architecture#ambassador-program",
            },
          ]}
        />
      </div>
    </>
  );
}
