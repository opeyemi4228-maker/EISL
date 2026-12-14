import { faqs } from "@/data/aslc";
import { CallToAction } from "@/components/aslc/Blocks";
import Faqs from "@/components/shared/Faqs";
import { Section } from "@/components/shared/Section";

export const metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers for prospective members and partners of the African Student Leadership Council.",
};

export default function AslcFaqPage() {
  return (
    <>
      <Section>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-20">
          <h1 className="text-3xl leading-tight font-extrabold tracking-tight text-balance uppercase sm:text-4xl">
            Frequently asked questions
          </h1>
          <Faqs items={faqs} />
        </div>
      </Section>

      <CallToAction
        title="Still have a question?"
        actions={[
          { label: "Contact ASLC", href: "/aslc/contact" },
          { label: "Explore membership", href: "/aslc/membership" },
        ]}
      />
    </>
  );
}
