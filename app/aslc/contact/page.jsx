import { ArrowUpRight } from "lucide-react";

import { contact, identity } from "@/data/aslc";
import { AslcHero, CallToAction, Heading } from "@/components/aslc/Blocks";
import { Section } from "@/components/shared/Section";

export const metadata = {
  title: "Contact & Engagement",
  description: contact.blocks[0].text,
};

export default function AslcContactPage() {
  const [lead, invitation] = contact.blocks;

  return (
    <>
      <AslcHero
        eyebrow="Contact & Engagement"
        title={contact.title}
        lead={lead.text}
        imageId="1531482615713-2afd69097998"
        imageAlt="Two colleagues in conversation at a laptop"
      />

      <Section>
        <Heading title={invitation.text} />
        <dl className="mt-12 grid gap-8 md:grid-cols-3">
          <div className="border-t-2 pt-6">
            <dt className="text-muted-foreground text-sm">Email</dt>
            <dd className="mt-2 text-lg font-bold break-words">
              <a href={`mailto:${contact.email}`} className="hover:text-primary">
                {contact.email}
              </a>
            </dd>
          </div>
          <div className="border-t-2 pt-6">
            <dt className="text-muted-foreground text-sm">Telephone</dt>
            <dd className="mt-2 text-lg font-bold">
              <a
                href={`tel:${contact.phone.replace(/\s/g, "")}`}
                className="hover:text-primary"
              >
                {contact.phone}
              </a>
            </dd>
          </div>
          <div className="border-t-2 pt-6">
            <dt className="text-muted-foreground text-sm">
              Geographical orientation
            </dt>
            <dd className="mt-2 text-lg font-bold">{contact.orientation}</dd>
          </div>
        </dl>
      </Section>

      <Section alt id="enquiries">
        <Heading
          title="What is your enquiry about?"
          lead="Choose a subject to start an email to the Council."
        />
        <ul className="mt-12 grid gap-x-8 sm:grid-cols-2">
          {contact.enquiries.map((enquiry) => (
            <li key={enquiry}>
              <a
                href={`mailto:${contact.email}?subject=${encodeURIComponent(`${identity.shortName}: ${enquiry}`)}`}
                className="group hover:text-primary hover:border-primary flex items-center justify-between gap-4 border-t py-5 text-lg font-semibold transition-colors"
              >
                {enquiry}
                <ArrowUpRight className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <CallToAction
        title={`${identity.name}. ${identity.motto}`}
        blocks={contact.closing}
        actions={[
          { label: "Explore membership", href: "/aslc/membership" },
          { label: "Read the FAQs", href: "/aslc/faq" },
        ]}
      />
    </>
  );
}
